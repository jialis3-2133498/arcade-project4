<script lang="ts">
	import { mockState } from '#lib/mock/mindState.ts';
	import Hand from '#lib/components/mind/Hand.svelte';
	import PlayerList from '#lib/components/mind/PlayerList.svelte';
	import GameStatus from '#lib/components/mind/GameStatus.svelte';
	import { gameStats } from '#lib/state/gameStats.svelte.ts';
	let game = $state(mockState);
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
