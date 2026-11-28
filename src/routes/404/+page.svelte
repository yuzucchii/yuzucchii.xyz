<script lang="ts">
	import NotFound from '$lib/components/NotFound.svelte';
</script>

<!-- Prerendered to build/404.html, which Cloudflare serves, with a 404 status, for any unknown path. -->
<NotFound />
