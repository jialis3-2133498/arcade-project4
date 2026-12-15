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

	let game = $state<ClientGameState | null>(null);
	let socket: WebSocket | null = null;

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
		const response = await fetch('/socket-ticket', { method: 'POST' });
		if (!response.ok) {
			console.log('Could not get a ticket:', response.status);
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
				console.log(message.code, message.message);
			}
		};

		socket.onclose = (event) => {
			console.log('Socket closed:', event.code, event.reason);
		};
	}
	onMount(() => {
		connect();
		return () => socket?.close();
	});
	let { data } = $props();
</script>

{#if game !== null}
	<h1>The Mind: Level {game.level}</h1>
	{#if game.status !== 'finished'}
		<button onclick={sendLeave}>Leave Game</button>
	{/if}
	<a href={resolve('/games/the-mind')}>Back to Lobby</a>
{/if}
{#if game === null}
	<p>Connecting...</p>
{:else if game.status === 'waiting'}
	<PlayerList players={game.players} />
	{#if game.creatorId === data.user?.userId}
		<button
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
