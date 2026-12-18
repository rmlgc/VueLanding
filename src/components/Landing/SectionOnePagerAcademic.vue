<script setup lang="ts">
import jsondata from '@/assets/json-data.json'
import { useI18n } from '@/i18n'
import { useResumeData } from '@/composables/useResumeData'

const { t } = useI18n()
const jsonData = jsondata
const { getAcademicName, formatDisplayDate } = useResumeData()
</script>

<template>
	<section class="onepager-academic-section" aria-labelledby="onepager-academic-title">
		<h3 id="onepager-academic-title" class="title-tag">{{ t('resume.academicTitle') }}</h3>
		<ul class="onepager-academic">
			<li v-for="({ name, date_start, date_end }) in jsonData.academic_trajectory" :key="name">
				<strong>{{ getAcademicName(name) }}</strong>
				<span class="onepager-job-dates">{{ formatDisplayDate(date_start) }} — {{ formatDisplayDate(date_end) }}</span>
			</li>
		</ul>
	</section>
</template>

<style scoped lang="scss">
.onepager-academic-section {
	display: flex;
	flex-direction: column;
	gap: 0.75rem;
}

.onepager-academic {
	list-style: none;
	margin: 0;
	padding: 0;
	display: flex;
	flex-direction: column;
	gap: 0.5rem;

	li {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		justify-content: space-between;
		gap: 0.25rem 1rem;
		padding: 0.5rem 0;
		border-bottom: 1px solid var(--text-color-opacity);
		color: var(--text-color);

		&:last-of-type {
			border-bottom: none;
		}
	}
}

.onepager-job-dates {
	flex-shrink: 0;
	font-size: 0.75rem;
	font-weight: 600;
	color: var(--text-color-opacity);
	white-space: nowrap;
}
</style>
