<script lang="ts">
	type Props = {
		cards: number[];
		onPlay: () => void;
		disabled?: boolean;
	};

	let { cards, onPlay, disabled = false }: Props = $props();
</script>

<section aria-label="Your hand">
	<ul>
		{#each cards as card, i}
			<li class:next={i === 0}> {card}</li>
		{/each}
	</ul>
	<button class="play-button" onclick={onPlay} disabled={disabled || cards.length === 0}>
		Play {cards[0]}
	</button>
</section>

<style>
	ul {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: var(--space-medium);
		list-style: none;
		padding: 0;
	}

	li {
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
	}
    .next{
        background-color: bisque;
        transform: translatey(-0.5rem);
    }
    .play-button {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		min-height: var(--tap-target-min);
		padding: var(--space-small) var(--space-medium);
		background-color: var(--color-accent-dark);
		color: #ffffff;
		border: 1px solid var(--color-accent-dark);
		border-radius: var(--radius-medium);
		font-weight: bold;
		text-decoration: none;
	}
    .play-button:hover:not(:disabled) {
	background-color: var(--color-accent);
	color: var(--color-text);
}
</style>