<script setup lang="ts">
import jsondata from '@/assets/json-data.json'
import { useI18n } from '@/i18n'

const { t } = useI18n()
const jsonData = jsondata

const jobKeyMap: Record<string, string> = {
	'Tech Lead & FullStack Developer': 'all4uLead',
	'fullstack/Chief Technology Officer (CTO)': 'all4uLead',
	'FullStack / Chief Technology Officer (CTO)': 'all4uLead',
	'FullStack Web Developer': 'hoteligyDev',
	'FrontEnd Web Developer': 'gfticDev',
	'FrontEnd & Web Developer': 'gfticDev',
	'FullStack Web Developer (practice)': 'boomeralingDev',
	'FullStack Web Developer (Internship)': 'boomeralingDev'
}

const academicKeyMap: Record<string, string> = {
	'Always learning, never unlearning 💪': 'alwaysLearning',
	'FP grado superior de Desarrollo de Aplicaciones Web (DAW)': 'daw',
	'FP Grado Superior en Desarrollo de Aplicaciones Web (DAW)': 'daw',
	'FP grado medio de Sistemas Microinformaticos y Redes (SMR)': 'smr',
	'FP Grado Medio en Sistemas Microinformáticos y Redes (SMR)': 'smr'
}

const getJobTitle = (job: string, company: string) => {
	if (company === 'All4U (Hoteligy)' || company === 'All4U') return t('resume.jobs.all4uLead.job')
	if (company === 'RefineriaWeb') return t('resume.jobs.refineriaDev.job')
	if (company === 'Boomeraling') return t('resume.jobs.boomeralingDev.job')
	if (company === 'GF-tic') return t('resume.jobs.gfticDev.job')
	if (company === 'Hoteligy') return t('resume.jobs.hoteligyDev.job')
	if (jobKeyMap[job]) return t(`resume.jobs.${jobKeyMap[job]}.job`)
	return job
}

const getJobDescription = (job: string, company: string, fallback: string) => {
	if (company === 'All4U (Hoteligy)' || company === 'All4U') return t('resume.jobs.all4uLead.description')
	if (company === 'RefineriaWeb') return t('resume.jobs.refineriaDev.description')
	if (company === 'Boomeraling') return t('resume.jobs.boomeralingDev.description')
	if (company === 'GF-tic') return t('resume.jobs.gfticDev.description')
	if (company === 'Hoteligy') return t('resume.jobs.hoteligyDev.description')
	if (jobKeyMap[job]) return t(`resume.jobs.${jobKeyMap[job]}.description`)
	return fallback
}

const getAcademicName = (name: string) => {
	if (academicKeyMap[name]) return t(`resume.academic.${academicKeyMap[name]}.name`)
	return name
}

const getAcademicDesc = (name: string, fallback: string) => {
	if (academicKeyMap[name]) return t(`resume.academic.${academicKeyMap[name]}.description`)
	return fallback
}

const isPresent = (dateStr: string) => {
	return !dateStr || dateStr === 'Actually' || dateStr === 'Present'
}

const formatDisplayDate = (dateStr: string) => {
	if (isPresent(dateStr)) {
		return t('resume.present')
	}
	const clean = dateStr.toLowerCase().replace(/\s+/g, '')
	if (clean === 'february2024' || clean === 'febrero2024') return t('resume.dates.feb2024')
	if (clean === 'march2023' || clean === 'marzo2023') return t('resume.dates.mar2023')
	if (clean === 'may2023' || clean === 'mayo2023') return t('resume.dates.may2023')
	if (clean === 'july2022' || clean === 'julio2022') return t('resume.dates.jul2022')
	if (clean === 'january2023' || clean === 'enero2023') return t('resume.dates.jan2023')
	if (clean === 'june2018' || clean === 'junio2018') return t('resume.dates.jun2018')
	if (clean === 'november2019' || clean === 'noviembre2019') return t('resume.dates.nov2019')
	if (clean === 'october2013' || clean === 'octubre2013') return t('resume.dates.oct2013')
	if (clean === 'november2013' || clean === 'noviembre2013') return t('resume.dates.nov2013')
	if (clean === 'september2018' || clean === 'septiembre2018') return t('resume.dates.sep2018')
	if (clean === 'july2021' || clean === 'julio2021') return t('resume.dates.jul2021')
	if (clean === 'september2010' || clean === 'septiembre2010') return t('resume.dates.sep2010')
	if (clean === 'july2012' || clean === 'julio2012') return t('resume.dates.jul2012')
	return dateStr
}
</script>

<template>
	<section class="resume-section" aria-labelledby="resume-title">
		<div class="trajectory-timeline">
			<h2 id="resume-title" class="title-tag">{{ t('resume.workTitle') }}</h2>
			<div
				v-for="trajectory in jsonData.jobs_trajectory"
				:key="trajectory.company + trajectory.job"
				class="trajectory-timeline-job"
			>
				<div class="trajectory-timeline-date">
					<span class="date-text date-start">{{ formatDisplayDate(trajectory.date_start) }}</span>
					<span class="date-arrow" aria-hidden="true">←</span>
					<span class="date-text date-end" :class="{ 'date-present': isPresent(trajectory.date_end) }">
						<span v-if="isPresent(trajectory.date_end)" class="present-dot">● </span>
						{{ formatDisplayDate(trajectory.date_end) }}
					</span>
				</div>
				<div class="trajectory-timeline-content">
					<h4>
						{{ getJobTitle(trajectory.job, trajectory.company) }} - <small>{{ trajectory.company }}</small>
					</h4>
					<p>
						{{ getJobDescription(trajectory.job, trajectory.company, trajectory.description) }}
					</p>
					<div v-if="trajectory.tech_stack && trajectory.tech_stack.length" class="tech-stack-pills">
						<span v-for="tech in trajectory.tech_stack" :key="tech.code" class="tech-pill">
							{{ tech.name }}
						</span>
					</div>
				</div>
			</div>
		</div>

		<div class="academic-timeline">
			<h3 class="title-tag">{{ t('resume.academicTitle') }}</h3>
			<ul class="academic-timeline-content">
				<li
					v-for="({ name, description, date_start, date_end }, index) in jsonData.academic_trajectory"
					:key="name"
					:data-number="index + 1"
				>
					<strong>{{ getAcademicName(name) }}</strong>
					<p v-if="getAcademicDesc(name, description)" class="academic-desc">
						{{ getAcademicDesc(name, description) }}
					</p>
					<br v-if="!getAcademicDesc(name, description)">
					<small>{{ formatDisplayDate(date_start) }} — {{ formatDisplayDate(date_end) }}</small>
				</li>
			</ul>
		</div>
	</section>
</template>

<style scoped lang="scss">
.trajectory-timeline {
	margin-bottom: 1.5rem;
	
	&-job {
		display: flex;
		min-height: 280px;
		border-bottom: 1px solid var(--text-color-opacity);
	}

	&-date {
		writing-mode: vertical-lr;
		text-orientation: mixed;
		transform: rotate(180deg);
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 1.25rem;
		border-right: 1px solid var(--text-color-opacity);
		border-left: 1px solid var(--text-color-opacity);
		padding: 20px 14px;
		background: var(--text-color);
		color: var(--background-color);
		font-size: 0.75rem;
		min-width: 44px;
		text-align: center;
		font-weight: 600;
		letter-spacing: 0.05em;
		white-space: nowrap;

		.date-text {
			color: var(--background-color) !important;
		}

		.date-arrow {
			color: var(--background-color) !important;
			opacity: 0.85;
			font-weight: 700;
			font-size: 0.85rem;
			display: inline-block;
			transform: rotate(180deg);
		}

		.date-present {
			font-weight: 800;
		}

		.present-dot {
			color: var(--link-color) !important;
			font-size: 0.65rem;
			margin-right: 2px;
		}
	}

	&-content {
		padding-left: 1.25rem;
		padding-top: 1rem;
		padding-bottom: 1rem;
		flex: 1;

		h4 {
			margin-top: 0.25rem;
			color: var(--text-color);

			small {
				color: var(--link-color);
				font-weight: 600;
			}
		}

		p {
			color: var(--text-color);
			line-height: 1.5;
		}
	}
}

.tech-stack-pills {
	display: flex;
	flex-wrap: wrap;
	gap: 0.25rem;
	margin-top: 0.75rem;
}

.academic-timeline {
	padding: 0;

	&-content {
		width: 100%;
		display: flex;
		flex-wrap: wrap;
		flex-direction: row;
		gap: 2rem;
		list-style: none;
		padding: 0;

		& > * {
			flex: 1 0 0%;
			min-width: 280px;
			border: 1px solid var(--text-color-opacity);
			box-shadow: 1px 1px 1px 1px var(--text-color-opacity);
			background-color: var(--background-color-opacity);
			padding: 1.25rem;
			color: var(--text-color);
		}

		.academic-desc {
			color: var(--text-color);
			font-size: 0.9rem;
			margin: 0.35rem 0 0;
			opacity: 0.9;
		}

		small {
			color: var(--link-color);
			font-weight: 600;
		}
		li {
			margin-top: 0.5rem;
			margin-bottom: 0;
		}
		li::before {
			content: attr(data-number);
			position: absolute;
			bottom: 65%;
			right: 2%;
			transform: translateX(-50%);
			font-size: 5rem;
			color: var(--link-background-color);
			opacity: 0.25;
			z-index: 1;
			line-height: 1;
		}
	}
}
</style>