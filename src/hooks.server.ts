import { API_BASE_URL } from '$app/env/private';
import type { Handle, HandleFetch} from '@sveltejs/kit/hooks';

export const handleFetch: HandleFetch = async ({ event, request, fetch }) => {
	const sessionId = event.cookies.get('sid');
	const requestUrl = new URL(request.url);
	const backendUrl = new URL(API_BASE_URL);
	if (requestUrl.origin === backendUrl.origin && sessionId) {
		request.headers.set('Cookie', `sid=${sessionId}`);
	}
	return fetch(request);
};

export const handle: Handle = async ({ event, resolve }) => {
	event.locals.user = null;
	const sessionId = event.cookies.get('sid');

	if (sessionId) {
		try {
			const response = await event.fetch(`${API_BASE_URL}/api/auth/me`);
			if (response.ok) {
				event.locals.user = await response.json();
			} else if (response.status === 401) {
				event.cookies.delete('sid', {
					path: '/'
				});
			}
		} catch {
			event.locals.user = null;
		}
	}
	return resolve(event);
};
