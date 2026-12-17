import { fail, redirect } from '@sveltejs/kit';
import { API_BASE_URL } from '$app/env/private';
import type { Actions } from './$types';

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
		redirect(303, '/login/');
	}
} satisfies Actions;
