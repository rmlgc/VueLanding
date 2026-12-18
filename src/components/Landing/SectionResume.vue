<script setup lang="ts">
import jsondata from '@/assets/json-data.json'
import { reactive } from 'vue'
import { useI18n } from '@/i18n'
import { useResumeData } from '@/composables/useResumeData'

const { t } = useI18n()
const jsonData = jsondata
const { getJobTitle, getJobDescription, getJobBullets, getAcademicName, getAcademicDesc, isPresent, formatDisplayDate } = useResumeData()

// Per-job expanded state: the two most recent roles (index 0 and 1) always start expanded
// since they're the most relevant/current ones; the visitor can manually expand/collapse any
// other job, recent ones included.
const manualOpenState: Record<number, boolean> = reactive({})

const isJobOpen = (index: number): boolean => {
	if (manualOpenState[index] !== undefined) return manualOpenState[index]
	return index === 0 || index === 1
}

const toggleJob = (index: number) => {
	manualOpenState[index] = !isJobOpen(index)
}
</script>

<template>
	<section class="resume-section" aria-labelledby="resume-title">
		<div class="trajectory-timeline">
			<h2 id="resume-title" class="title-tag">{{ t('resume.workTitle') }}</h2>
			<div
				v-for="(trajectory, index) in jsonData.jobs_trajectory"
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
					<button
						type="button"
						class="job-header"
						:aria-expanded="isJobOpen(index)"
						:aria-controls="`job-details-${index}`"
						@click="toggleJob(index)"
					>
						<h4>
							{{ getJobTitle(trajectory.job, trajectory.company) }} - <small>{{ trajectory.company }}</small>
						</h4>
						<span class="job-toggle-icon" aria-hidden="true">{{ isJobOpen(index) ? '▲' : '▼' }}</span>
					</button>

					<div v-if="trajectory.tech_stack && trajectory.tech_stack.length" class="tech-stack-pills">
						<span v-for="tech in trajectory.tech_stack" :key="tech.code" class="tech-pill">
							{{ tech.name }}
						</span>
					</div>

					<div
						:id="`job-details-${index}`"
						class="job-details"
						:class="{ 'is-expanded': isJobOpen(index) }"
					>
						<div class="job-details-inner">
							<p>
								{{ getJobDescription(trajectory.job, trajectory.company, trajectory.description) }}
							</p>
							<ul v-if="getJobBullets(trajectory.job, trajectory.company).length" class="job-bullets">
								<li v-for="(bullet, i) in getJobBullets(trajectory.job, trajectory.company)" :key="i">
									{{ bullet }}
								</li>
							</ul>
						</div>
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
		border-bottom: 1px solid var(--text-color-opacity);
	}

	&-date {
		writing-mode: vertical-lr;
		text-orientation: mixed;
		transform: rotate(180deg);
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 0.75rem;
		border-right: 1px solid var(--text-color-opacity);
		border-left: 1px solid var(--text-color-opacity);
		padding: 14px 10px;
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
		display: flex;
		flex-direction: column;
		justify-content: center;
		gap: 0.5rem;
		padding-left: 1.25rem;
		padding-top: 1rem;
		padding-bottom: 1rem;
		flex: 1;

		h4 {
			margin: 0;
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

.job-bullets {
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

.job-header {
	display: flex;
	align-items: center;
	// flex-start (not space-between): the title is short relative to the row's full width, so
	// space-between pushed the toggle icon all the way to the right edge, far from the text it
	// belongs to and easy to miss. Keeping it right after the title reads more clearly.
	justify-content: flex-start;
	gap: 0.5rem;
	width: 100%;
	padding: 0.25rem 0;
	background: transparent;
	border: none;
	cursor: pointer;
	text-align: left;
	font-family: inherit;

	&:hover,
	&:focus-visible {
		.job-toggle-icon {
			color: var(--link-color);
		}
	}
}

.job-toggle-icon {
	flex-shrink: 0;
	font-size: 0.75rem;
	color: var(--text-color-opacity);
	transition: color 0.2s ease;
}

.job-details {
	display: grid;
	grid-template-rows: 0fr;
	transition: grid-template-rows 0.35s ease-in-out;

	&.is-expanded {
		grid-template-rows: 1fr;
	}
}

.job-details-inner {
	overflow: hidden;
}

.tech-stack-pills {
	display: flex;
	flex-wrap: wrap;
	gap: 0.25rem;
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