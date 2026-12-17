import { API_BASE_URL } from '$app/env/private';
import { error, fail, redirect } from '@sveltejs/kit';
import type { PageServerLoad, Actions } from './$types';
/**
 * @typedef {Object} Game
 * @property {string} _id
 * @property {string} player1Id
 * @property {string | null} player2Id
 * @property {'waiting' | 'active' | 'completed'} status
 * @property {string | null} currentTurn
 * @property {string} createdAt
 * @property {string} updatedAt
 */
export const load: PageServerLoad = async (event) => {
	if (!event.locals.user) {
		return {
			games: []
		};
	}

	let response;
	try {
		response = await event.fetch(`${API_BASE_URL}/api/games`);
	} catch {
		return error(503, 'Unable to connect to the server');
	}

	if (!response.ok) {
		return error(response.status, 'Unable to load games');
	}

	/** @type {{games: Game[]}} */
	const gameData = await response.json();
	const gameList = gameData.games;

	return {
		games: gameList
	};
};

export const actions = {
	create: async (event) => {
		if (!event.locals.user) {
			return fail(401, {
				error: 'Log in required'
			});
		}
		let response;
		let data;
		try {
			response = await event.fetch(`${API_BASE_URL}/api/games`, {
				method: 'POST'
			});
			data = await response.json();
		} catch {
			return fail(503, {
				error: 'Unable to connect to the server'
			});
		}
		if (!response.ok) {
			return fail(response.status, {
				error: data?.error || 'Unable to create game'
			});
		}

		if (typeof data?.gameId !== 'string' || !data.gameId) {
			return fail(502, {
				error: 'Invalid game ID returned by the server'
			});
		}
		redirect(303, `/games/battleship/${data.gameId}/`);
	},

	join: async (event) => {
		if (!event.locals.user) {
			return fail(401, {
				error: 'Log in required'
			});
		}
		const formData = await event.request.formData();
		const gameId = formData.get('gameId');
		if (typeof gameId !== 'string' || !gameId.trim()) {
			return fail(400, {
				error: 'Invalid game ID'
			});
		}
		let response;
		let data;
		try {
			response = await event.fetch(
				`${API_BASE_URL}/api/games/${encodeURIComponent(gameId)}/players`,
				{
					method: 'POST'
				}
			);
			data = await response.json();
		} catch {
			return fail(503, {
				error: 'Unable to connect to the server'
			});
		}
		if (!response.ok) {
			return fail(response.status, {
				error: data?.error || 'Unable to join game'
			});
		}
		if (typeof data?.gameId !== 'string' || !data.gameId) {
			return fail(502, {
				error: 'Invalid game ID returned by the server'
			});
		}
		redirect(303, `/games/battleship/${data.gameId}/`);
	}
} satisfies Actions;
