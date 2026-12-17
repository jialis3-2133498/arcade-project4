<script lang="ts">
	import { resolve } from '$app/paths';
</script>

<svelte:head>
	<title>Home | Arcade</title>
	<meta
		name="description"
		content="Explore and play Crossword, 2048, Battleship, and The Mind arcade games."
	/>
</svelte:head>

<h1>Welcome to Arcade</h1>

<p>
<<<<<<< HEAD
	Explore my collection of arcade games, challenge yourself, and have fun playing Crossword, 2048,
	Battleship and The Mind.
=======
	Explore our collection of arcade games, challenge yourself, and have fun playing Crossword, 2048,
	and Battleship.
>>>>>>> 0a12de216247fb20341785a29305ce884b28ce00
</p>

<div class="game-container">
	<article class="game-card">
		<h2>Crossword</h2>
		<p>Use the clues, think creatively, and solve the crossword puzzle.</p>
		<a href={resolve('/crossword')}>Play Crossword</a>
	</article>

	<article class="game-card">
		<h2>2048</h2>
		<p>Combine matching tiles and challenge yourself to reach 2048.</p>
		<a href={resolve('/2048')}>Play 2048</a>
	</article>

	<article class="game-card">
		<h2>Battleship</h2>
		<p>Challenge another player, locate enemy ships, and sink their entire fleet to win!</p>
		<a href={resolve('/games/battleship')}>Play Battleship</a>
	</article>

	<article class="game-card">
		<h2>The Mind</h2>
<<<<<<< HEAD
		<p>You and your friends team up to try and place the lowest cards in order. No sharing secrets!</p>
		<a href={resolve('/games/the-mind')}>Play The Mind</a>
	</article>
	</div>
=======
		<p>Work together to play cards in ascending order
        without communicating with your teammates.</p>
		<a href={resolve('/games/the-mind')}>Play The Minde</a>
	</article>
</div>
>>>>>>> 0a12de216247fb20341785a29305ce884b28ce00

<style>
	.game-container {
		display: grid;
		grid-template-columns: 1fr;
		gap: var(--space-medium);
		margin: var(--space-large) 0;
	}

	.game-card {
		display: flex;
		flex-direction: column;
		background-color: var(--color-surface);
		padding: var(--space-large);
		border: 1px solid var(--color-muted);
		border-radius: var(--radius-medium);
	}

	.game-card h2 {
		margin-top: 0;
	}

	.game-card a {
		margin-top: auto;
		font-weight: bold;
		display: inline-flex;
		align-items: center;
		min-height: var(--tap-target-min);
	}
	@media (min-width: 48rem) {
		.game-container {
			grid-template-columns: repeat(2, 1fr);
		}
	}

	@media (min-width: 75rem) {
		.game-container {
			grid-template-columns: repeat(4, 1fr);
		}
	}
</style>
