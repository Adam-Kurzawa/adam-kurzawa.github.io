<script setup>
import CodexEntryLink from '../codex/CodexEntryLink.vue';
import Header2 from '../system/Header2.vue';

const props = defineProps([ 'heading', 'links', 'universum', 'hideKind' ])
</script>

<template>
	<article class="flex flex-col gap-4">
		<Header2 :value="props.heading" />
		<div class="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
			<CodexEntryLink v-for="value in props.links" :key="value.documentId" :title="value.title" :kind="props.hideKind ? undefined : value.description" :href="value.href" />
		</div>
	</article>
</template>
