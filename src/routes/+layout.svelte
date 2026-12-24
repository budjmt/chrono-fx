<script lang="ts">
	import { version } from '$app/env';
	import '../app.css';

	let { children } = $props();
</script>

<svelte:head>
	<!-- Which build a page is of: the service worker stores only its own (src/service-worker). -->
	<meta name="app-version" content={version} />
</svelte:head>

{@render children()}
