<script setup lang="ts">
import simplebar from 'simplebar-vue'
import jsondata from '@/assets/json-data.json'
import AccordionItem from '@/components/elements/AccordionItem.vue'
import { onMounted, ref } from 'vue'
import { useI18n } from '@/i18n'

const { t, tm } = useI18n()
const jsonData = jsondata

const totalYears = ref(0)
const totalMonths = ref(0)
const totalYearsAcademic = ref(0)
const totalMonthsAcademic = ref(0)

onMounted(() => {
	let calculateMonths = 0
	jsonData.jobs_trajectory.forEach((job: any) => {
		const start = parseDate(job.date_start)
		const end = parseDate(job.date_end)
		calculateMonths += monthDiff(start, end) + 1
	})

	totalYears.value = Math.floor(calculateMonths / 12)
	totalMonths.value = calculateMonths % 12

	let academicCalculateMonths = 0
	jsonData.academic_trajectory.forEach((job: any) => {
		const start = parseDate(job.date_start)
		const end = parseDate(job.date_end)
		academicCalculateMonths += monthDiff(start, end) + 1
	})

	totalYearsAcademic.value = Math.floor(academicCalculateMonths / 12)
	totalMonthsAcademic.value = academicCalculateMonths % 12
})

function parseDate(dateStr: string): Date {
	if (!dateStr || dateStr === 'Actually' || dateStr === 'Present') return new Date()
	return new Date(`${dateStr} 1`)
}

function monthDiff(start: Date, end: Date): number {
	let months = (end.getFullYear() - start.getFullYear()) * 12
	months += end.getMonth() - start.getMonth()
	return Math.max(months, 0)
}
</script>

<template>
	<section class="aboutMe" aria-labelledby="about-me-title">
		<div class="hero">
			<div class="title-tag">
				<h1 id="about-me-title" class="text-h1 title-tag-text">{{ t('aboutMe.name') }}</h1>
				<h2 class="text-h4 title-tag-text">{{ t('aboutMe.role') }}</h2>
			</div>

			<blockquote>
				<p>
					<span class="inline-block">
						Kanban, Scrum, KISS...
					</span>
					<span class="inline-block">
						{{ t('aboutMe.quote') }}
					</span>
				</p>
				<cite>{{ t('aboutMe.author') }}</cite>
			</blockquote>
		</div>

		<div class="quick-facts" aria-label="Resumen rápido / Quick summary">
			<div class="quick-facts-skills">
				<span v-for="skill in (tm<string[]>('aboutMe.topSkills') || [])" :key="skill" class="skill-chip">
					{{ skill }}
				</span>
			</div>
			<a href="#elResume" class="quick-facts-cta">{{ t('aboutMe.viewFullResume') }} →</a>
		</div>

		<p class="text-body2">
			{{ t('aboutMe.experienceSummary', {
				academicYears: totalYearsAcademic,
				professionalYears: totalYears,
				learningYears: totalYearsAcademic - totalYears > 0 ? totalYearsAcademic - totalYears : 1
			}) }}
		</p>

		<hr>

		<simplebar :autoHide="false" class="simplebar-height">
			<p class="text-body1">{{ t('aboutMe.educationTitle') }}</p>

			<div class="accordions-list">
				<AccordionItem
					id="fullstack-dev"
					:title="t('aboutMe.fullstackTitle')"
					:default-open="false"
					prefix=""
				>
					<p>
						<small>{{ t('aboutMe.fullstackDesc') }}</small>
					</p>
				</AccordionItem>

				<AccordionItem
					id="frontend-dev"
					:title="t('aboutMe.frontendTitle')"
					:default-open="true"
					prefix=""
				>
					<p>
						<small>{{ t('aboutMe.frontendDesc') }}</small>
					</p>
				</AccordionItem>

				<AccordionItem
					id="backend-dev"
					:title="t('aboutMe.backendTitle')"
					:default-open="false"
					prefix=""
				>
					<p>
						<small>{{ t('aboutMe.backendDesc') }}</small>
					</p>
				</AccordionItem>

				<AccordionItem
					id="helpdesk-support"
					:title="t('aboutMe.helpdeskTitle')"
					:default-open="false"
					prefix=""
				>
					<p>
						<small>{{ t('aboutMe.helpdeskDesc') }}</small>
					</p>
				</AccordionItem>
			</div>

			<div class="accordions-list">
				<AccordionItem
					id="entrepreneurship-projects"
					:title="t('aboutMe.entrepreneurshipTitle')"
					:default-open="false"
					prefix=""
				>
					<p>
						<small>{{ t('aboutMe.entrepreneurshipDesc') }}</small>
					</p>
				</AccordionItem>
			</div>

			<hr>

			<p class="text-body2">{{ t('aboutMe.freeTimeTitle') }}</p>
			<p class="text-body2">{{ t('aboutMe.videogames') }}</p>
			<p class="text-body2">{{ t('aboutMe.contentCreator') }}</p>
		</simplebar>
	</section>
</template>

<style scoped lang="scss">
.quick-facts {
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	gap: 0.75rem;
	margin: 0.5rem 0 1rem;
}

.quick-facts-skills {
	display: flex;
	flex-wrap: wrap;
	gap: 0.4rem;
}

.skill-chip {
	font-size: 0.8rem;
	font-weight: 600;
	padding: 3px 10px;
	border: 1px solid var(--text-color-opacity);
	border-radius: 2px;
	background: var(--text-color-opacity);
	color: var(--text-color);
}

.quick-facts-cta {
	font-size: 0.85rem;
	font-weight: 700;
	color: var(--link-color);
	text-decoration: none;
	white-space: nowrap;

	&:hover {
		text-decoration: underline;
	}
}

.simplebar-height {
	max-height: 60vh;
}

.accordions-list {
	margin-bottom: 1rem;
}
</style>