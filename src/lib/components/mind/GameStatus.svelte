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
	<div class="stats">
		<p>Level {level} of 5</p>
		<p>Lives: {lives}</p>
	</div>

	{#if pile.length > 0}
		<div class="pile-card">{pile.at(-1)}</div>
	{:else}
		<div class="pile-card empty">No cards played yet</div>
	{/if}
</section>

<style>
    .pile-card {
	width: 7rem;
	height: 10rem;
	margin: var(--space-medium) auto;
    width: 4.5rem;
    height: 6.5rem;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: #ffffff;
    border: 2px solid var(--color-accent-dark);
    border-radius: var(--radius-medium);
    font-size: var(--text-xlarge);
    font-weight: bold;
	/* the rest: same idea as your hand cards
	   (flex centering, white background, border, radius, big bold number) */
}
    .empty {
        border-style: dashed;
        text-align: center;
        font-size: var(--text-small);
        font-weight: normal;
        border-style: dashed;
        background-color: transparent;

    }
    .stats {
	display: flex;
	justify-content: center;
	gap: var(--space-large);
}


</style>