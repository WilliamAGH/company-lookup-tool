<script lang="ts">
	import '../app.css';
	import ThemeToggle from '#lib/components/ThemeToggle.svelte';
	import { page } from '$app/state';
	import { restoreDefaultFavicon } from '#lib/utils/favicon.client.ts';

	let { children } = $props();

	$effect(() => {
		if (!page.url.pathname.startsWith('/companies/')) {
			restoreDefaultFavicon();
		}
	});
</script>

<svelte:head>
	<!-- Default favicons for the site, will be preserved/restored when not on company pages -->
	<link rel="icon" href="/favicon.ico" />
</svelte:head>

<div class="fixed top-4 right-4 z-50">
	<ThemeToggle />
</div>

{@render children()}
