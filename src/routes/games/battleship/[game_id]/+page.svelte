<script lang="ts">
	import BattleshipBoard from '#lib/components/BattleshipBoard.svelte';
	import { isGameComplete } from '@jialisheng/arcade-core';
	import { invalidateAll } from '$app/navigation';
	import { onMount } from 'svelte';
	import Button from '#lib/components/Button.svelte';
	import { resolve } from '$app/paths';

	let { data, form } = $props();
	let isRefreshing = $state(false);
	let isFiring = $state(false);

	let game = $derived(data.game);
	let user = $derived(data.user);

	let isPlayer1 = $derived(user !== null && user.userId === game.player1Id);

	let isPlayer2 = $derived(user !== null && user.userId === game.player2Id);

	let isParticipant = $derived(isPlayer1 || isPlayer2);
	let isMyTurn = $derived(
		user !== null && isParticipant && game.status === 'active' && game.currentTurn === user.userId
	);

	let myBoard = $derived(isPlayer1 ? game.player1Board : game.player2Board);

	let opponentBoard = $derived(isPlayer1 ? game.player2Board : game.player1Board);
	let mySunkShips = $derived(isPlayer1 ? game.player1SunkShips : game.player2SunkShips);
	let opponentSunkShips = $derived(isPlayer2 ? game.player1SunkShips : game.player2SunkShips);

	let myFleetDestroyed = $derived(isParticipant && isGameComplete(myBoard));
	let isWinner = $derived(
		user !== null && isParticipant && game.status === 'completed' && game.winnerId === user.userId
	);
	async function refreshGame() {
		if (isRefreshing || isFiring) {
			return;
		}

		isRefreshing = true;

		try {
			await invalidateAll();
		} finally {
			isRefreshing = false;
		}
	}
	onMount(() => {
		const timerId = setInterval(() => {
			if (game.status !== 'completed' && !isRefreshing && !isFiring) {
				refreshGame();
			}
		}, 15000);
		return () => {
			clearInterval(timerId);
		};
	});
</script>

<svelte:head>
	<title>Battleship Game | Arcade</title>
	<meta name="description" content="Play Battleship against another player." />
</svelte:head>

<div>
	<h1>Battleship Game</h1>
	<div class="game-info">
		<p class="game-id">
			<strong>Game ID:</strong>
			{game.gameId}
		</p>

		<p class="game-status">
			<strong>Game Status:</strong>
			{game.status}
		</p>

		{#if isPlayer1}
			<p class="player-identity">You are Player 1.</p>
		{:else if isPlayer2}
			<p class="player-identity">You are Player 2.</p>
		{:else}
			<p class="player-identity">You are viewing this game.</p>
		{/if}
	</div>

	{#if game.status === 'waiting'}
		<p class="turn-indicator" role="status">Waiting for an opponent...</p>
	{:else if game.status === 'active'}
		{#if isMyTurn}
			<p class="turn-indicator my-turn" role="status">Your turn!</p>
		{:else if isParticipant}
			<p class="turn-indicator opponent-turn" role="status">Opponent's turn</p>
		{/if}
	{:else if game.status === 'completed'}
		{#if isWinner}
			<p class="turn-indicator my-turn" role="status">You win!</p>
		{:else if myFleetDestroyed}
			<p class="turn-indicator lose" role="status">You lose! All your ships have been sunk</p>
		{:else if isParticipant}
			<p class="turn-indicator" role="status">Game over!</p>
		{:else if game.winnerId === game.player1Id}
			<p class="turn-indicator" role="status">Game over! Player 1 wins</p>
		{:else if game.winnerId === game.player2Id}
			<p class="turn-indicator" role="status">Game over! Player 2 wins</p>
		{:else}
			<p class="turn-indicator" role="status">Game over!</p>
		{/if}
	{/if}

	{#if form?.error}
		<p class="error-message" role="alert">{form.error}</p>
	{:else if form?.success}
		{#if form.shot.sunkShipName}
			<p role="status">You sank the {form.shot.sunkShipName}!</p>
		{:else if form.shot.hit}
			<p role="status">Hit!</p>
		{:else}
			<p role="status">Miss!</p>
		{/if}
	{/if}

	<div class="game-actions">
		<Button
			label={isRefreshing ? 'Refreshing...' : 'Refresh Game'}
			onclick={refreshGame}
			disabled={isRefreshing || isFiring}
		/>
		<a class="back-lobby-link" href={resolve('/games/battleship')}> ← Back to Lobby </a>
	</div>

	<div class="board-legend">
		<span><span class="legend-cell water"></span>Unfired</span>
		<span><span class="legend-cell ship">S</span>Ship</span>
		<span><span class="legend-cell hit">×</span>Hit</span>
		<span><span class="legend-cell miss">○</span>Miss</span>
		<span><span class="legend-cell sunk">■</span>Sunk</span>
	</div>

	<div class="boards-container">
		{#if isParticipant}
			<BattleshipBoard board={myBoard} title="My Board" sunkShips={mySunkShips} />
			<BattleshipBoard
				board={opponentBoard}
				title="Opponent Board"
				canFire={isMyTurn && !isRefreshing}
				sunkShips={opponentSunkShips}
				bind:isFiring
			/>
		{:else}
			<BattleshipBoard
				board={game.player1Board}
				title="Player 1 Board"
				sunkShips={game.player1SunkShips}
			/>
			<BattleshipBoard
				board={game.player2Board}
				title="Player 2 Board"
				sunkShips={game.player2SunkShips}
			/>
		{/if}
	</div>
</div>

<style>
	.boards-container {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: var(--space-large);
		margin: var(--space-large) 0;
		align-items: start;
	}

	.board-legend {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-medium);
		padding: var(--space-small);
		justify-content: center;
		margin-top: var(--space-medium);
	}

	.board-legend > span {
		display: inline-flex;
		align-items: center;
		gap: var(--space-small);
	}

	.legend-cell {
		width: 1.75rem;
		height: 1.75rem;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		border: 1px solid #888;
		font-weight: bold;
		color: #ffffff;
	}

	.legend-cell.water {
		background-color: var(--color-board-water);
	}

	.legend-cell.ship {
		background-color: var(--color-board-ship);
	}

	.legend-cell.hit {
		background-color: var(--color-board-hit);
	}

	.legend-cell.miss {
		background-color: var(--color-board-miss);
		color: #243447;
	}

	.legend-cell.sunk {
		background-color: var(--color-board-sunk);
	}

	@media (min-width: 48rem) {
		.boards-container {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}

	.game-info {
		background-color: var(--color-surface);
		padding: var(--space-medium);
		border-radius: var(--radius-medium);
	}

	.game-info p {
		margin: var(--space-small) 0;
	}

	.game-id {
		overflow-wrap: anywhere;
	}

	.game-status {
		text-transform: capitalize;
	}

	.player-identity {
		font-size: var(--text-medium);
		font-weight: bold;
	}

	.turn-indicator {
		padding: var(--space-medium);
		border-radius: var(--radius-medium);
		background-color: var(--color-accent-dark);
		color: #ffffff;
		font-size: var(--text-medium);
		font-weight: bold;
		text-align: center;
	}

	.turn-indicator.my-turn {
		background-color: var(--color-success);
	}

	.game-actions {
		display: flex;
		justify-content: space-between;
		align-items: center;
		flex-wrap: wrap;
		gap: var(--space-small);
	}

	.back-lobby-link {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		min-height: var(--tap-target-min);
		padding: var(--space-small) var(--space-medium);
		border: 1px solid var(--color-accent-dark);
		border-radius: var(--radius-medium);
		color: var(--color-accent-dark);
		font-weight: bold;
		text-decoration: none;
	}

	@media (hover: hover) {
		.back-lobby-link:hover {
			background-color: var(--color-accent-dark);
			color: #ffffff;
		}
	}
	.turn-indicator.lose {
		background-color: var(--color-error);
	}
</style>
