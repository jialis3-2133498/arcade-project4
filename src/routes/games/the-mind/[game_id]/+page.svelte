<script lang="ts">
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import { SOCKET_URL } from '$app/env/public';
	import type { ClientMessage, ServerMessage, ClientGameState } from '@jialisheng/arcade-core';
	import Hand from '#lib/components/mind/Hand.svelte';
	import PlayerList from '#lib/components/mind/PlayerList.svelte';
	import GameStatus from '#lib/components/mind/GameStatus.svelte';
	import { gameStats } from '#lib/state/gameStats.svelte.ts';
    import { playCard  } from '@jialisheng/arcade-core';


	let game = $state<ClientGameState | null>(null);
	let socket: WebSocket | null = null;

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
let { data } =$props()

</script>

{#if game!== null}
<h1>The Mind: Level {game.level}</h1>
{/if}
{#if game === null}
<p> waiting </p>
{:else if game.status === 'waiting'}
    {#if game.creatorId === data.user?.userId}
    <button onclick={startGame} disabled={game.players.length < 2 ||
    game.players.some((player) => !player.connected) }>
        Start Game
    </button>
    {:else}
    <p>waiting for the host to start</p>
        
    {/if}

{:else if game.status === 'playing'}
<h1>The Mind: Level {game.level}</h1>
	<GameStatus level={game.level} lives={game.lives} pile={game.pile} />
	<PlayerList players={game.players} />
	<Hand cards={game.hand} onPlay={playCard} disabled={/* the "anyone disconnected" check */} />
{:else}
<p>you've made it to the end of the check</p>
{/if}
<!-- <PlayerList players={game.players} />
<Hand cards={game.hand} onPlay={fakeServerPlay} /> -->

<pre>{JSON.stringify(game, null, 2)}</pre>
