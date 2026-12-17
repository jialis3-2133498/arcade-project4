import { error } from '@sveltejs/kit';
import { API_BASE_URL } from '$app/env/private';
import type { RequestHandler } from './$types';

export const POST: RequestHandler = async (event) => {
	const sessionId = event.cookies.get('sid');
	if (!sessionId) {
		return error(401, 'Log in required');
	}
	let response;
	try {
		response = await event.fetch(`${API_BASE_URL}/api/auth/socket-ticket`, {
			method: 'POST'
		});
	} catch {
		return error(503, 'Unable to connect to the server');
	}

	if (!response.ok) {
		return error(response.status, 'Unable to get a socket ticket');
	}
	const data: { ticket: string } = await response.json();
	return Response.json({ ticket: data.ticket });
};
