<script lang="ts">
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import Button from '#lib/components/Button.svelte';

	let user = $derived(page.data.user);
</script>

<header>
	<nav aria-label="Main navigation">
		<p class="site-title">Jiali and Jeremy's Arcade</p>
		<ul>
			<li>
				<a href={resolve('/')} aria-current={page.route.id === '/' ? 'page' : undefined}> Home </a>
			</li>
			<li>
				<a
					href={resolve('/crossword')}
					aria-current={page.route.id === '/crossword' ? 'page' : undefined}
				>
					Crossword
				</a>
			</li>
			<li>
				<a href={resolve('/about')} aria-current={page.route.id === '/about' ? 'page' : undefined}>
					About
				</a>
			</li>
			<li>
				<a
					href={resolve('/contact')}
					aria-current={page.route.id === '/contact' ? 'page' : undefined}
				>
					Contact
				</a>
			</li>
			<li>
				<a href={resolve('/2048')} aria-current={page.route.id === '/2048' ? 'page' : undefined}>
					2048
				</a>
			</li>

			<li>
				<a
					href={resolve('/games/battleship')}
					aria-current={page.url.pathname.startsWith('/games/battleship') ? 'page' : undefined}
				>
					Battleship
				</a>
			</li>

			<li>
				<a
					href={resolve('/games/the-mind')}
					aria-current={page.url.pathname.startsWith('/games/the-mind') ? 'page' : undefined}
				>
					The Mind
				</a>
			</li>

			{#if user}
				<li>{user.email}</li>
				<li>
					<form method="POST" action="/logout/">
						<Button label="Log Out" type="submit" />
					</form>
				</li>
			{:else}
				<li>
					<a href={resolve('/login')}>Log In</a>
				</li>

				<li>
					<a href={resolve('/register')}>Register</a>
				</li>
			{/if}
		</ul>
	</nav>
</header>
