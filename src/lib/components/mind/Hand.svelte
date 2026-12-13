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
		{#each cards as card (card)}
			<li>{card}</li>
		{/each}
	</ul>
	<button onclick={onPlay} disabled={disabled || cards.length === 0}>
		Play {cards[0]}
	</button>
</section>
