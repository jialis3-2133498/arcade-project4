<script lang="ts">
	type Props = {
		label: string;
		onclick?: (event: MouseEvent) => void;
		class?: string;
		'aria-label'?: string;
		type?: 'button' | 'reset' | 'submit';
		disabled?: boolean;
	};

	let {
		label,
		onclick = undefined,
		class: className = '',
		'aria-label': ariaLabel = undefined,
		type = 'button',
		disabled = false
	}: Props = $props();
</script>

<button {type} {onclick} {disabled} class={`shared-button ${className}`} aria-label={ariaLabel}>
	{label}
</button>

<style>
	.shared-button {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		min-height: var(--tap-target-min);
		padding: var(--space-small) var(--space-medium);
		background-color: var(--color-accent-dark);
		color: #ffffff;
		border: 1px solid var(--color-accent-dark);
		border-radius: var(--radius-medium);
		font: inherit;
		font-weight: bold;
		cursor: pointer;
	}

	@media (hover: hover) {
		.shared-button:not(:disabled):hover {
			background-color: var(--color-accent);
			color: var(--color-text);
		}
	}

	.shared-button:focus-visible {
		outline: 2px dashed var(--color-text);
		outline-offset: 3px;
	}

	.shared-button:disabled {
		opacity: 0.6;
		cursor: not-allowed;
	}
</style>
