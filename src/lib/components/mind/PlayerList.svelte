<script lang="ts">
	import type { ClientPlayer } from '@jialisheng/arcade-core';
	type Props = {
		players: ClientPlayer[];
	};
	let { players }: Props = $props();
</script>

<ul>
	{#each players as player (player.playerId)}
		<li>
			{player.username}: {player.cardCount} cards, {player.connected ? 'connected' : 'disconnected'}
		</li>
	{/each}
</ul>
