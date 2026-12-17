<script lang="ts">
	import Tile from './Tile.svelte';
	let { board } = $props();
</script>

<div class="board">
	{#each board as row, rowIndex (rowIndex)}
		{#each row as value, colIndex (`${rowIndex}-${colIndex}`)}
			<Tile {value} />
		{/each}
	{/each}
</div>

<style>
	.board {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 8px;
		width: 100%;
		padding: 8px;
		background-color: #c4b7a6;
		border-radius: 8px;
		box-sizing: border-box;
	}
</style>
