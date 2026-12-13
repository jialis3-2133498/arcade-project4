<script lang="ts">
	import { MAX_LEVEL } from '@jialisheng/arcade-core';
	type Props = {
		level: number;
		lives: number;
		pile: number[];
	};
	let { level, lives, pile }: Props = $props();
</script>

<section aria-label="Game status" aria-live="polite">
	<p>Level {level} of {MAX_LEVEL}</p>
	<p>Lives: {lives}</p>
	{#if pile.length > 0}
		<p>Top card: {pile.at(-1)}</p>
	{:else}
		<p>No cards played yet</p>
	{/if}
</section>
