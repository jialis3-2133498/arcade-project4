<script lang="ts">
	import Button from '#lib/components/Button.svelte';
	import { resolve } from '$app/paths';
	let { form } = $props();
</script>

<svelte:head>
	<title>Log In | Arcade</title>
	<meta name="description" content="Log in to your arcade account." />
</svelte:head>

<div class="auth-page">
	<h1>Log In</h1>

	<form method="POST" class="auth-form">
		<label for="email">Email</label>
		<input type="email" id="email" name="email" autocomplete="email" required />
		<label for="password">Password</label>
		<input type="password" id="password" name="password" autocomplete="current-password" required />
		{#if form?.error}
			<p class="error-message" role="alert">{form.error}</p>
		{/if}
		<Button label="Log In" type="submit" />
	</form>

	<p>
		Don't have an account?
		<a href={resolve('/register')}>Register</a>
	</p>
</div>
