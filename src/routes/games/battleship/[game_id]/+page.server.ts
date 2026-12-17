import { API_BASE_URL } from '$app/env/private';
import { error, fail } from '@sveltejs/kit';
import type { PageServerLoad, Actions } from './$types';

export const load: PageServerLoad = async (event) => {
	const gameId = event.params.game_id;
	let response;
	let data;
	try {
		response = await event.fetch(`${API_BASE_URL}/api/games/${encodeURIComponent(gameId)}`);
		data = await response.json();
	} catch {
		return error(503, 'Unable to connect to the server');
	}

	if (!response.ok) {
		return error(response.status, data?.error || 'Unable to get the game');
	}

	return {
		game: data
	};
};

export const actions = {
	fire: async (event) => {
		if (!event.locals.user) {
			return fail(401, {
				error: 'Log in required'
			});
		}

		const gameId = event.params.game_id;
		const formData = await event.request.formData();

		const xValue = formData.get('x');
		const yValue = formData.get('y');

		if (
			typeof xValue !== 'string' ||
			typeof yValue !== 'string' ||
			!xValue.trim() ||
			!yValue.trim()
		) {
			return fail(400, {
				error: 'Valid x and y coordinates are required'
			});
		}

		const x = Number(xValue);
		const y = Number(yValue);

		if (!Number.isInteger(x) || !Number.isInteger(y)) {
			return fail(400, {
				error: 'x and y must be integers'
			});
		}

		if (x < 0 || x >= 10 || y < 0 || y >= 10) {
			return fail(400, {
				error: 'x and y must be in the range of 0-9'
			});
		}
		let response;
		let data;
		try {
			response = await event.fetch(
				`${API_BASE_URL}/api/games/${encodeURIComponent(gameId)}/shots`,
				{
					method: 'POST',
					headers: {
						'Content-Type': 'application/json'
					},
					body: JSON.stringify({
						x: x,
						y: y
					})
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
				error: data?.error || 'Unable to fire shot'
			});
		}

		return {
			success: true,
			shot: data
		};
	}
} satisfies Actions;
