<script lang="ts">
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import { SOCKET_URL } from '$app/env/public';
	import type { ClientMessage, ServerMessage, ClientGameState } from '@jialisheng/arcade-core';
	import Hand from '#lib/components/mind/Hand.svelte';
	import PlayerList from '#lib/components/mind/PlayerList.svelte';
	import GameStatus from '#lib/components/mind/GameStatus.svelte';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';

	type CompletedGame = {
		roomId: string;
		creatorId: string;
		players: {
			playerId: string;
			username: string;
		}[];
		status: 'finished';
		result: 'won' | 'lost' | 'abandoned';
		level: number;
		lives: number;
		finishedAt: string;
	};

	let game = $state<ClientGameState | null>(null); //game is a ClientGameState type/object
	let socket: WebSocket | null = null; //socket starts as null
	let connectionError = $state('');
	let completedGame = $state<CompletedGame | null>(null);

	function sendPlay() {
		if (game === null) {
			return;
		} else {
			send({ type: 'play_card', roomId: game.roomId, level: game.level, card: game.hand[0] });
		}
	}
	function sendLeave() {
		if (game === null) {
			return;
		} else {
			send({ type: 'leave_room', roomId: game.roomId });
			goto(resolve('/games/the-mind'));
		}
	}
	function send(message: ClientMessage) {
		socket?.send(JSON.stringify(message));
	}
	function startGame() {
		if (game === null) return;
		send({ type: 'start_game', roomId: game.roomId });
	}


	async function connect() {
		const roomId = page.params.game_id;
		if (!roomId) {
			connectionError = 'Invalid room ID';
			return;
		}
		try {
			const joinResponse = await fetch(
				resolve('/games/the-mind/[game_id]/join', {
					game_id: roomId
				}),
				{ method: 'POST' }
			);

			if (!joinResponse.ok) {
				const data = await joinResponse.json();
				connectionError = `${joinResponse.status}: ${data.error}`;
				return;
			}
			const joinData = await joinResponse.json();
			if (joinData.completedGame) {
				completedGame = joinData.completedGame;
				return;
			}

			const response = await fetch('/socket-ticket', { method: 'POST' });

			if (!response.ok) {
				connectionError = 'Could not get a socket ticket';
				return;
			}
			const { ticket }: { ticket: string } = await response.json();
			socket = new WebSocket(SOCKET_URL);
			socket.onopen = () => {
				send({ type: 'authenticate', ticket });
			};
			socket.onmessage = (event) => {
				const message: ServerMessage = JSON.parse(event.data);
				if (message.type === 'authenticated') {
					send({ type: 'join_room', roomId: page.params.game_id ?? '' });
				} else if (message.type === 'room_state') {
					game = message.state;
				} else if (message.type === 'error') {
					connectionError = message.message;
					console.log(message.code, message.message);
				}
			};

			socket.onclose = (event) => {
				if (game === null && !connectionError) {
					connectionError = event.reason || 'Connection closed';
				}
				console.log('Socket closed:', event.code, event.reason);
			};
	
		} catch {
			connectionError = 'Unable to connect to the server';
		}

	}
	//
	onMount(() => {
		connect();
		return () => socket?.close();
	});
	let { data } = $props();
</script>

<svelte:head>
	<title>The Mind Game Room | Arcade</title>
</svelte:head>

{#if completedGame !== null} 
	<h1>The Mind: Completed Game</h1>
	{#if completedGame.result === 'won'}
		<p>Congratulations! You win!</p>
	{:else if completedGame.result === 'lost'}
		<p>Game over. Out of lives on level {completedGame.level}.</p>
	{:else}
		<p>The game was abandoned.</p>
	{/if}
	<h2>Game Summary</h2>
	<p>Final Level: {completedGame.level}</p>
	<p>Remaining Lives: {completedGame.lives}</p>
	<p>Completed At: {new Date(completedGame.finishedAt).toLocaleString()}</p>

	<h2>Players</h2>
	<ul>
		{#each completedGame.players as player (player.playerId)}
			<li>{player.username}</li>
		{/each}
	</ul>
	<a class='game-button' href={resolve('/games/the-mind')}>
		Back to Lobby
	</a>

{:else}
	{#if game !== null}
		<h1>The Mind: Level {game.level}</h1>
		{#if game.status !== 'finished'}
			<button class="game-button" onclick={sendLeave}>Leave Game</button>
		{/if}
		<a class="game-button" href={resolve('/games/the-mind')}>Back to Lobby</a>
	{/if}
	{#if connectionError && game === null}
		<p role="alert">{connectionError}</p>
		<a class="game-button" href={resolve('/games/the-mind')}>
			Back to Lobby
		</a>
	{:else if game === null}
		<p>Connecting...</p>
	{:else if game.status === 'waiting'}
		<PlayerList players={game.players} />
		{#if game.creatorId === data.user?.userId}
			<button
				class="game-button"
				onclick={startGame}
				disabled={game.players.length < 2 || game.players.some((player) => !player.connected)}
			>
				Start Game
			</button>
		{:else}
			<p>waiting for the host to start</p>
		{/if}
	{:else if game.status === 'playing'}
		<GameStatus level={game.level} lives={game.lives} pile={game.pile} />
		<PlayerList players={game.players} />
		<Hand
			cards={game.hand}
			onPlay={sendPlay}
			disabled={game.players.some((player) => !player.connected)}
			/>
	{:else}
		{#if game.result === 'won'}
			<p>Congratulations! You win!</p>
		{:else if game.result === 'lost'}
			<p>Game over. Out of lives on level {game.level}.</p>
		{:else}
			<p>A player left the game so it has ended. Please start a new game and try again.</p>
		{/if}
	{/if}
{/if}


<style>
	.game-button {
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
	button:disabled {
		opacity: 0.5;
		cursor: not-allowed;
	}
	.game-button:hover:not(:disabled) {
		background-color: var(--color-accent);
		color: var(--color-text);
	}
</style>
