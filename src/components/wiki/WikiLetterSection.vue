<script setup>
import PersonIcon from '../icons/PersonIcon.vue';
import Header2 from '../system/Header2.vue';
import LargeButton from '../system/LargeButton.vue';

const props = defineProps([ 'letter', 'links', 'universum' ])
</script>

<template>
	<article class="flex flex-col gap-4">
		<Header2 :value="props.letter" />
		<div class="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
			<LargeButton v-for="value in props.links" :key="value.documentId" :title="value.title" :description="value.description" :href="value.href">
				<PersonIcon class="!m-3 group-hover/btn:scale-120 transition-transform" />
			</LargeButton>
		</div>
	</article>
</template>
