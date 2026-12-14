<script lang="ts">
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import { SOCKET_URL } from '$app/env/public';
	import type { ClientMessage, ServerMessage } from '@jialisheng/arcade-core';
	import { mockState } from '#lib/mock/mindState.ts';
	import Hand from '#lib/components/mind/Hand.svelte';
	import PlayerList from '#lib/components/mind/PlayerList.svelte';
	import GameStatus from '#lib/components/mind/GameStatus.svelte';
	import { gameStats } from '#lib/state/gameStats.svelte.ts';

	let game = $state(mockState);
	let socket: WebSocket | null = null;

	function send(message: ClientMessage) {
		socket?.send(JSON.stringify(message));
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

	function fakeServerPlay() {
		const card = game.hand[0];
		game.pile = [...game.pile, card];
		game.hand = game.hand.slice(1);
	}
</script>

<h1>The Mind: Level {game.level}</h1>
<GameStatus level={game.level} lives={game.level} pile={game.pile} />
<PlayerList players={game.players} />
<Hand cards={game.hand} onPlay={fakeServerPlay} />

<pre>{JSON.stringify(game, null, 2)}</pre>
