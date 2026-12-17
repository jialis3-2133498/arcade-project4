import { fail, redirect } from '@sveltejs/kit';
import { API_BASE_URL } from '$app/env/private';
import type { Actions } from './$types';
import { dev } from '$app/env';

export const actions = {
	default: async (event) => {
		const formData = await event.request.formData();
		const email = formData.get('email');
		const password = formData.get('password');

		if (typeof email !== 'string' || typeof password !== 'string') {
			return fail(400, {
				error: 'Invalid email or password'
			});
		}

		if (!email.trim() || !password) {
			return fail(400, {
				error: 'Invalid Email or Password'
			});
		}

		let response;
		let data;
		try {
			response = await event.fetch(`${API_BASE_URL}/api/auth/signup`, {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json'
				},
				body: JSON.stringify({
					email: email,
					password: password
				})
			});
			data = await response.json();
		} catch {
			return fail(503, {
				error: 'Unable to connect to the server'
			});
		}
		if (!response.ok) {
			return fail(response.status, {
				error: data?.error || 'Registration failed'
			});
		}
		let loginResponse;
		let loginData;

		try{
			loginResponse = await event.fetch(`${API_BASE_URL}/api/auth/login`, {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json'
				},
				body: JSON.stringify({
					email: email,
					password: password
				})
			});
			loginData = await loginResponse.json();
		} catch {
			return fail(503, {
				error: 'Registration succeceded. Please log in manually'
			});
		}
		if (!loginResponse.ok) {
			return fail(loginResponse.status, {
				error: 'Registration succeceded. Please log in manually'
			}) ;
		}
		if (typeof loginData?.sessionId !== 'string' || !loginData.sessionId) {
			return fail(502, {
				error: 'Registration succeeded, but automatic login failed. Please log in manually'
			});
		}

		event.cookies.set('sid', loginData.sessionId, {
			path: '/',
			httpOnly: true,
			secure: !dev,
			sameSite: 'lax',
			maxAge: 7 * 24 * 60 * 60
		});
		redirect(303, '/');
	}
} satisfies Actions;
