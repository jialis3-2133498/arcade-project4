import { API_BASE_URL } from '$app/env/private';
import { error, fail, redirect } from '@sveltejs/kit';
import type { ClientGameState } from '@jialisheng/arcade-core';
import type { PageServerLoad, Actions } from './$types';

export const load: PageServerLoad = async (event) => {
	if (!event.locals.user) {
		return {
			rooms: []
		};
	}

	let response;
	try {
		response = await event.fetch(`${API_BASE_URL}/api/rooms`);
	} catch {
		return error(503, 'Unable to connect to the server');
	}

	if (!response.ok) {
		return error(response.status, 'Unable to load rooms');
	}

	const roomData: { rooms: ClientGameState[] } = await response.json();
	return { rooms: roomData.rooms };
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
			response = await event.fetch(`${API_BASE_URL}/api/rooms`, {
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

		if (typeof data?.roomId !== 'string' || !data.roomId) {
			return fail(502, {
				error: 'Invalid room ID returned by the server'
			});
		}
		redirect(303, `/games/the-mind/${data.roomId}/`);
	},

	join: async (event) => {
		if (!event.locals.user) {
			return fail(401, {
				error: 'Log in required'
			});
		}
		const formData = await event.request.formData();
		const roomId = formData.get('roomId');
		if (typeof roomId !== 'string' || !roomId.trim()) {
			return fail(400, {
				error: 'Invalid room ID'
			});
		}
		let response;
		let data;
		try {
			response = await event.fetch(
				`${API_BASE_URL}/api/rooms/${encodeURIComponent(roomId)}/players`,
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
		redirect(303, `/games/the-mind/${roomId}/`);
	}
} satisfies Actions;
