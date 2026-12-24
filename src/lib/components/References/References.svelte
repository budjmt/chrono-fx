<script lang="ts">
	import type { ComponentProps } from 'svelte';
	import Glossary from './Glossary.svelte';
	import Methodology from './Methodology.svelte';
	import ReliabilityGuide from './ReliabilityGuide.svelte';
	import SourcesPanel from './SourcesPanel.svelte';

	/** The panels at the foot of the page. `opened`: one opened before they had loaded. */
	let { opened, ...panel }: ComponentProps<typeof SourcesPanel> & { opened?: string } = $props();
</script>

<Methodology open={opened === 'methodology'} />
<ReliabilityGuide open={opened === 'reliability'} />
<Glossary open={opened === 'glossary'} />
<SourcesPanel {...panel} start={opened === 'sources'} />
