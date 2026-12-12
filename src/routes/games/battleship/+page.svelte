<script lang="ts">
	import { resolve } from '$app/paths';
	import Button from '#lib/components/Button.svelte';

	let { data, form } = $props();
	let waitingGames = $derived(
		data.games.filter((game: { status: string }) => game.status === 'waiting')
	);
	let activeGames = $derived(
		data.games.filter((game: { status: string }) => game.status === 'active')
	);
</script>

<svelte:head>
	<title>Battleship Lobby | Arcade</title>
	<meta name="description" content="Create, join, or resume a Battleship game." />
</svelte:head>

<div class="battleship-lobby">
	<h1>Battleship</h1>
	{#if data.user}
		<form method="POST" action="?/create">
			<Button label="Create Game" type="submit" />
		</form>

		{#if form?.error}
			<p class="error-message" role="alert">{form.error}</p>
		{/if}

		<h2>Waiting Games</h2>
		{#if waitingGames.length === 0}
			<p class="empty-state">No waiting games available.</p>
		{:else}
			<div class="game-list">
				{#each waitingGames as game (game._id)}
					<article class="lobby-card">
						<p class="game-id">Game ID: {game._id}</p>
						<p class="game-status">Status: {game.status}</p>

						{#if game.player1Id === data.user.userId}
							<a
								class="game-link"
								href={resolve('/games/battleship/[game_id]', { game_id: game._id })}
							>
								View Game
							</a>
						{:else}
							<form method="POST" action="?/join">
								<input type="hidden" name="gameId" value={game._id} />
								<Button label="Join Game" type="submit" />
							</form>
						{/if}
					</article>
				{/each}
			</div>
		{/if}

		<h2>My Active Games</h2>
		{#if activeGames.length === 0}
			<p class="empty-state">No active games available.</p>
		{:else}
			<div class="game-list">
				{#each activeGames as game (game._id)}
					<article class="lobby-card">
						<p class="game-id">Game ID: {game._id}</p>
						<p class="game-status">Status: {game.status}</p>

						<a
							class="game-link"
							href={resolve('/games/battleship/[game_id]', { game_id: game._id })}
						>
							Resume Game
						</a>
					</article>
				{/each}
			</div>
		{/if}
	{:else}
		<div class="welcome-card">
			<h2>Welcome to Battleship</h2>

			<p>Challenge another player, locate enemy ships, and sink their entire fleet to win!</p>

			<p class="welcome-message">Log in or create an account to start playing.</p>

			<div class="welcome-actions">
				<a class="game-link" href={resolve('/login')}>Log In</a>
				<a class="game-link" href={resolve('/register')}>Register</a>
			</div>
		</div>
	{/if}
</div>

<style>
	.game-list {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: var(--space-medium);
		margin-bottom: var(--space-large);
	}

	.lobby-card {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: var(--space-small);
		background-color: var(--color-surface);
		padding: var(--space-medium);
		border: 1px solid var(--color-muted);
		border-radius: var(--radius-medium);
		min-width: 0;
		width: 100%;
		max-width: 20rem;
		text-align: left;
	}

	.lobby-card p {
		margin: 0;
	}

	.game-id {
		font-size: var(--text-small);
		overflow-wrap: anywhere;
	}

	.game-status {
		font-weight: bold;
		text-transform: capitalize;
	}

	.game-link {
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

	@media (hover: hover) {
		.game-link:hover {
			background-color: var(--color-accent);
			color: var(--color-text);
		}
		.welcome-actions a:last-child:hover {
			background-color: var(--color-accent-dark);
			color: #ffffff;
		}
	}

	.empty-state {
		font-style: italic;
	}

	.welcome-card {
		max-width: 36rem;
		width: 100%;
		margin: var(--space-large) auto;
		padding: var(--space-large);
		background-color: var(--color-surface);
		border: 1px solid var(--color-muted);
		border-radius: var(--radius-medium);
		text-align: center;
	}

	.welcome-card h2 {
		margin-top: 0;
	}

	.welcome-message {
		font-weight: bold;
	}

	.welcome-actions {
		display: flex;
		justify-content: center;
		flex-wrap: wrap;
		gap: var(--space-medium);
		margin-top: var(--space-medium);
	}

	.welcome-actions a:last-child {
		background-color: transparent;
		color: var(--color-accent-dark);
	}

	.battleship-lobby {
		text-align: center;
	}
</style>
