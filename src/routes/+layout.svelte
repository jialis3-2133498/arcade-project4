<script lang="ts">
	import '../app.css';
	import favicon from '#lib/assets/favicon.svg';
	import Navbar from '../lib/components/Navbar.svelte';
	import { page } from '$app/state';

	/** @type {{ children: import('svelte').Snippet }} */
	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<Navbar />

<main
	class:crossword-layout={page.route.id === '/crossword'}
	class:wide-layout={page.route.id === '/' || page.route.id?.startsWith('/games/battleship')}
>
	{@render children()}
</main>

<footer class="site-footer">
	<p>© 2026 Jiali Sheng and Jeremy Spicehandler. Built with HTML, CSS, JavaScript, and SvelteKit.</p>
</footer>
