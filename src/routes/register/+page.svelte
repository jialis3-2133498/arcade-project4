<script lang="ts">
	import Button from '#lib/components/Button.svelte';
	import { resolve } from '$app/paths';
	let { form } = $props();
</script>

<svelte:head>
	<title>Register | Arcade</title>
	<meta name="description" content="Create an arcade account to play Battleship." />
</svelte:head>

<div class="auth-page">
	<h1>Create an Account</h1>

	<form method="POST" class="auth-form">
		<label for="email">Email</label>
		<input type="email" id="email" name="email" autocomplete="email" required />
		<label for="password">Password</label>
		<input
			type="password"
			id="password"
			name="password"
			minlength="8"
			autocomplete="new-password"
			required
		/>
		{#if form?.error}
			<p class="error-message" role="alert">{form.error}</p>
		{/if}
		<Button label="Register" type="submit" />
	</form>

	<p>
		Already have an account?
		<a href={resolve('/login')}>Log in</a>
	</p>
</div>
