import { error, redirect } from '@sveltejs/kit';
import { API_BASE_URL } from '$app/env/private';
import type { RequestHandler } from './$types';

export const POST: RequestHandler = async (event) => {
	const sessionId = event.cookies.get('sid');
	if (!sessionId) {
		redirect(303, '/');
	}
	let response;
	try {
		response = await event.fetch(`${API_BASE_URL}/api/auth/logout`, {
			method: 'POST'
		});
	} catch {
		return error(503, 'Unable to connect to the server');
	}

	if (!response.ok && response.status !== 401) {
		return error(response.status, 'Log Out failed');
	}

	event.cookies.delete('sid', {
		path: '/'
	});

	redirect(303, '/games/battleship/');
};
