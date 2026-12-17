<script lang="ts">
	import { resolve } from '$app/paths';
	import Button from '#lib/components/Button.svelte';
	import type { ClientGameState } from '@jialisheng/arcade-core';
	import { refreshAll } from '$app/navigation';

	let { data, form } = $props();
	let waitingRooms = $derived(data.rooms.filter((room) => room.status === 'waiting'));
	let activeRooms = $derived(data.rooms.filter((room) => room.status === 'playing'));

	function isInRoom(room: ClientGameState): boolean {
		return room.players.some((player) => player.playerId === data.user?.userId);
	}
</script>

<svelte:head>
	<title>The Mind Lobby | Arcade</title>
	<meta name="description" content="Create, join, or resume a Mind game." />
</svelte:head>

<div class="mind-lobby">
	<h1>The Mind</h1>
	{#if data.user}
	<div class='lobby-actions'>

		<form method="POST" action="?/create">
			<Button label="Create Room" type="submit" />
		</form>

		<Button label='Refresh Rooms' type='button' onclick={() => refreshAll()} />
	</div>

		{#if form?.error}
			<p class="error-message" role="alert">{form.error}</p>
		{/if}

		<h2>Waiting Rooms</h2>
		{#if waitingRooms.length === 0}
			<p class="empty-state">No rooms available.</p>
		{:else}
			<div class="game-list">
				{#each waitingRooms as room (room.roomId)}
					<article class="lobby-card">
						<p class="game-id">Room ID: {room.roomId}</p>
						<p class="game-status">Status: {room.status}</p>

						{#if isInRoom(room)}
							<a
								class="game-link"
								href={resolve('/games/the-mind/[game_id]', { game_id: room.roomId })}
							>
								View Room
							</a>
						{:else}
							<form method="POST" action="?/join">
								<input type="hidden" name="roomId" value={room.roomId} />
								<Button label="Join Room" type="submit" />
							</form>
						{/if}
					</article>
				{/each}
			</div>
		{/if}

		<h2>Your Games in Progress</h2>
		{#if activeRooms.length === 0}
			<p class="empty-state">No active games available.</p>
		{:else}
			<div class="game-list">
				{#each activeRooms as room (room.roomId)}
					<article class="lobby-card">
						<p class="game-id">Game ID: {room.roomId}</p>
						<p class="game-status">Status: {room.status}</p>

						<a
							class="game-link"
							href={resolve('/games/the-mind/[game_id]', { game_id: room.roomId })}
						>
							Resume Game
						</a>
					</article>
				{/each}
			</div>
		{/if}
	{:else}
		<div class="welcome-card">
			<h2>Welcome to The Mind</h2>

			<p>
				A cooperative game of timing: play your cards from lowest to highest without saying a word,
				and clear all five levels together!
			</p>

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

	.mind-lobby {
		text-align: center;
	}
	.lobby-actions {
		display: flex;
		justify-content: center;
		flex-wrap: wrap;
		gap: var(--space-large);
		margin-bottom: var(--space-large);
	}
</style>
