<script setup lang="ts">
import jsondata from '@/assets/json-data.json'
import { useI18n } from '@/i18n'
import { useResumeData } from '@/composables/useResumeData'

const { t } = useI18n()
const jsonData = jsondata
const { getJobTitle, getJobBullets, isPresent, formatDisplayDate } = useResumeData()
</script>

<template>
	<section class="onepager-experience" aria-labelledby="onepager-work-title">
		<h2 id="onepager-work-title" class="title-tag">{{ t('resume.workTitle') }}</h2>
		<div
			v-for="trajectory in jsonData.jobs_trajectory"
			:key="trajectory.company + trajectory.job"
			class="onepager-job"
		>
			<div class="onepager-job-head">
				<h4>
					{{ getJobTitle(trajectory.job, trajectory.company) }} - <small>{{ trajectory.company }}</small>
				</h4>
				<span class="onepager-job-dates">
					{{ formatDisplayDate(trajectory.date_start) }} —
					<span :class="{ 'is-present': isPresent(trajectory.date_end) }">{{ formatDisplayDate(trajectory.date_end) }}</span>
				</span>
			</div>
			<ul v-if="getJobBullets(trajectory.job, trajectory.company).length" class="onepager-bullets">
				<li v-for="(bullet, i) in getJobBullets(trajectory.job, trajectory.company)" :key="i">
					{{ bullet }}
				</li>
			</ul>
		</div>
	</section>
</template>

<style scoped lang="scss">
.onepager-experience {
	display: flex;
	flex-direction: column;
	gap: 0.75rem;
}

.onepager-job {
	padding: 0.75rem 0;
	border-bottom: 1px solid var(--text-color-opacity);

	&:last-of-type {
		border-bottom: none;
	}
}

.onepager-job-head {
	display: flex;
	flex-wrap: wrap;
	align-items: baseline;
	justify-content: space-between;
	gap: 0.5rem 1rem;

	h4 {
		margin: 0;
		color: var(--text-color);

		small {
			color: var(--link-color);
			font-weight: 600;
		}
	}
}

.onepager-job-dates {
	flex-shrink: 0;
	font-size: 0.75rem;
	font-weight: 600;
	color: var(--text-color-opacity);
	white-space: nowrap;

	.is-present {
		color: var(--link-color);
	}
}

.onepager-bullets {
	margin: 0.5rem 0 0;
	padding-left: 1.25rem;
	display: flex;
	flex-direction: column;
	gap: 0.3rem;

	li {
		color: var(--text-color);
		line-height: 1.5;
		font-size: 0.92rem;
	}
}
</style>
