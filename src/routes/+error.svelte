<script lang="ts">
	import { page } from '$app/state';
	import NotFound from '#lib/components/NotFound.svelte';
</script>

<!-- Errors met while the app runs in the browser: the same page as build/404.html. -->
<NotFound status={page.status} />
