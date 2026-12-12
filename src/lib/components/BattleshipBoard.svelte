<script lang="ts">
	import { isValidShot, createRandomBoard } from '@jialisheng/arcade-core';
	import { enhance } from '$app/forms';
	type Board = ReturnType<typeof createRandomBoard>;
	type Cell = Board[number][number];

	let { board, title, canFire = false, sunkShips = [], isFiring = $bindable(false) } = $props();

	const columnLabels = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];

	function handleFire({ cancel }: { cancel: () => void }) {
		if (isFiring) {
			cancel();
			return;
		}
		isFiring = true;

		return async ({ update }: { update: () => Promise<void> }) => {
			try {
				await update();
			} finally {
				isFiring = false;
			}
		};
	}

	function getCellState(cell: Cell): string {
		if (cell.fired) {
			if (cell.shipName === null) {
				return 'Miss';
			}

			if (sunkShips.includes(cell.shipName)) {
				return 'Sunk';
			}
			return 'Hit';
		}
		if (cell.shipName !== null) {
			return 'Ship';
		}
		return 'Unfired';
	}
</script>

<div>
	<h2>{title}</h2>
	{#if isFiring}
		<p role="status">Firing...</p>
	{/if}

	<div class="battleship-board">
		<span aria-hidden="true"></span>

		{#each columnLabels as column (column)}
			<span class="coordinate-label">{column}</span>
		{/each}

		{#each board as row, y (y)}
			<span class="coordinate-label">{y + 1}</span>

			{#each row as cell, x (x)}
				<form method="POST" action="?/fire" use:enhance={handleFire}>
					<input type="hidden" name="x" value={x} />
					<input type="hidden" name="y" value={y} />
					<button
						type="submit"
						class="cell"
						class:ship={!cell.fired && cell.shipName !== null}
						class:hit={cell.fired && cell.shipName !== null}
						class:miss={cell.fired && cell.shipName === null}
						class:sunk={cell.fired && cell.shipName !== null && sunkShips.includes(cell.shipName)}
						disabled={!canFire || isFiring || !isValidShot(board, x, y)}
						aria-label={`${title}, ${columnLabels[x]}${y + 1}, ${getCellState(cell)}`}
					>
						{#if cell.fired && cell.shipName !== null && sunkShips.includes(cell.shipName)}
							■
						{:else if cell.fired && cell.shipName !== null}
							×
						{:else if cell.fired && cell.shipName === null}
							○
						{:else if !cell.fired && cell.shipName !== null}
							S
						{/if}
					</button>
				</form>
			{/each}
		{/each}
	</div>
</div>

<style>
	.battleship-board {
		display: grid;
		grid-template-columns: 1.5rem repeat(10, minmax(0, 1fr));
		gap: 2px;
	}

	.coordinate-label {
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: var(--text-small);
		font-weight: bold;
	}

	.cell {
		aspect-ratio: 1/1;
		border: 1px solid #888;
		background-color: var(--color-board-water);
		display: flex;
		justify-content: center;
		align-items: center;
		width: 100%;
		box-sizing: border-box;
		font: inherit;
		font-weight: bold;
		padding: 0;
		min-width: 0;
	}

	.cell:disabled {
		color: #243447;
		opacity: 1;
	}

	.cell:not(:disabled) {
		cursor: pointer;
	}

	.cell:focus-visible {
		outline: 3px solid #174e3e;
		outline-offset: -3px;
	}

	.battleship-board form {
		margin: 0;
		min-width: 0;
	}

	.cell.ship {
		background-color: var(--color-board-ship);
		color: #ffffff;
	}

	.cell.hit {
		background-color: var(--color-board-hit);
		color: #ffffff;
	}

	.cell.miss {
		background-color: var(--color-board-miss);
		color: #243447;
	}

	.cell.sunk {
		background-color: var(--color-board-sunk);
		color: #ffffff;
	}

	@media (hover: hover) {
		.cell:not(:disabled):hover {
			background-color: var(--color-accent);
		}
	}
</style>
