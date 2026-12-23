<script setup lang="ts">
// A dedicated, static "paper" rendering of the CV — never shown on screen (see App.vue / the
// .print-cv-root rules in base.css), only revealed by @media print, replacing the whole
// screen UI for that one moment. Reusing the same data/i18n sources as the screen sections
// (not duplicating content by hand) while keeping its own plain, always-expanded, theme-
// independent markup — the screen design (collapsible accordions, dark/light/high-contrast
// vars, clip-path banners, writing-mode date columns) is tailored for a lit display and
// doesn't translate reliably to a printed page; this sidesteps that entirely instead of
// patching it per component.
	import jsondata from '@/assets/json-data.json'
	import { useI18n } from '@/i18n'
	import { useResumeData } from '@/composables/useResumeData'
	import { useExperienceYears } from '@/composables/useExperienceYears'
	import { useContactMailto, CONTACT_EMAIL } from '@/composables/useContactMailto'
	import { KNOWLEDGE_DOMAIN_KEYS } from '@/composables/useKnowledgeDomains'
	import { PORTFOLIO_PROJECTS } from '@/composables/usePortfolioProjects'

	const { t, tm } = useI18n()
	const { getJobTitle, getJobDescription, getJobBullets, getAcademicName, getAcademicDesc, formatDisplayDate } =
		useResumeData()
	const { totalYears, totalYearsAcademic } = useExperienceYears()
	const mailtoUrl = useContactMailto()

	const learningYears = () => (totalYearsAcademic.value - totalYears.value > 0 ? totalYearsAcademic.value - totalYears.value : 1)

	// Plain helper (no generic call in the template — `tm<string[]>(...)` there risks being
	// mis-parsed as a comparison by the template compiler).
	const getDomainTechs = (code: string) => tm<string[]>(`knowledge.domains.${code}.techs`).join(' · ')
</script>

<template>
	<section id="printResume" class="print-cv-root" aria-hidden="true">
		<header class="print-cv-header">
			<!--
				footer.rights already holds the full legal name (used for the on-screen copyright
				line) — reused here as the CV's heading instead of aboutMe.name, which is just the
				stylized "Rommel:" fragment meant to pair with a big first line on the hero banner,
				not to stand alone as a document title a recruiter scans first.
			-->
			<h1>{{ t('footer.rights') }}</h1>
			<p class="print-cv-role">{{ t('aboutMe.role') }}</p>
			<p class="print-cv-contact">
				<a :href="mailtoUrl">{{ CONTACT_EMAIL }}</a>
				· <a href="https://linktr.ee/rommelgc">linktr.ee/rommelgc</a>
				· <a href="https://github.com/rmlgc">github.com/rmlgc</a>
			</p>
			<p class="print-cv-summary">
				{{ t('aboutMe.experienceSummaryIntro', { academicYears: totalYearsAcademic }) }}{{
					t('aboutMe.experienceSummaryHighlight', { professionalYears: totalYears })
				}}{{ t('aboutMe.experienceSummaryOutro', { learningYears: learningYears() }) }}
			</p>
		</header>

		<section class="print-cv-section">
			<h2>{{ t('resume.workTitle') }}</h2>
			<article v-for="trajectory in jsondata.jobs_trajectory" :key="trajectory.company + trajectory.job" class="print-cv-entry">
				<h3>
					{{ getJobTitle(trajectory.job, trajectory.company) }} — {{ trajectory.company }}
					<span class="print-cv-dates">{{ formatDisplayDate(trajectory.date_start) }} – {{ formatDisplayDate(trajectory.date_end) }}</span>
				</h3>
				<p>{{ getJobDescription(trajectory.job, trajectory.company, trajectory.description) }}</p>
				<ul v-if="getJobBullets(trajectory.job, trajectory.company).length">
					<li v-for="(bullet, i) in getJobBullets(trajectory.job, trajectory.company)" :key="i">{{ bullet }}</li>
				</ul>
			</article>
		</section>

		<section class="print-cv-section">
			<h2>{{ t('resume.academicTitle') }}</h2>
			<article v-for="({ name, description, date_start, date_end }) in jsondata.academic_trajectory" :key="name" class="print-cv-entry">
				<h3>
					{{ getAcademicName(name) }}
					<span class="print-cv-dates">{{ formatDisplayDate(date_start) }} – {{ formatDisplayDate(date_end) }}</span>
				</h3>
				<p v-if="getAcademicDesc(name, description)">{{ getAcademicDesc(name, description) }}</p>
			</article>
		</section>

		<section class="print-cv-section">
			<h2>{{ t('knowledge.title') }}</h2>
			<article v-for="domain in KNOWLEDGE_DOMAIN_KEYS" :key="domain.code" class="print-cv-entry">
				<h3>{{ t(`knowledge.domains.${domain.code}.role`) }}</h3>
				<p>{{ t(`knowledge.domains.${domain.code}.description`) }}</p>
				<p class="print-cv-meta">{{ getDomainTechs(domain.code) }}</p>
			</article>
		</section>

		<section class="print-cv-section">
			<h2>{{ t('portfolio.title') }}</h2>
			<article v-for="project in PORTFOLIO_PROJECTS" :key="project.id" class="print-cv-entry">
				<h3>{{ t(project.titleKey) }}</h3>
				<p>{{ t(project.descKey) }}</p>
				<p class="print-cv-meta">
					<template v-for="(link, i) in project.links" :key="link.url">
						<a :href="link.url">{{ t(link.labelKey) }}</a><span v-if="i < project.links.length - 1"> · </span>
					</template>
				</p>
			</article>
		</section>

		<footer class="print-cv-footer">
			<p>&copy; {{ new Date().getFullYear() }} {{ t('footer.rights') }}</p>
		</footer>
	</section>
</template>

<style scoped>
/* Hardcoded black-on-white, independent of --text-color/--background-color and friends on
   purpose: this must look the same on paper no matter which screen theme (dark, light, high
   contrast) was active when the visitor hit print. */
.print-cv-root {
	display: none;
}

@media print {
	.print-cv-root {
		display: block;
		color: #000000;
		background: #ffffff;
		font-family: Georgia, 'Times New Roman', serif;
		line-height: 1.4;
	}

	.print-cv-header {
		margin-bottom: 1.5rem;
	}

	.print-cv-header h1 {
		font-size: 1.5rem;
		margin: 0 0 0.1rem;
	}

	.print-cv-role {
		font-size: 1.05rem;
		font-style: italic;
		margin: 0 0 0.5rem;
	}

	.print-cv-contact {
		font-size: 0.85rem;
		margin: 0 0 0.75rem;
	}

	/* The global `a { background, padding, margin }` pill styling (main.css, meant for the on-
	screen nav/CTA links) isn't scoped and otherwise bleeds into this plain document too. */
	.print-cv-root a {
		background: transparent !important;
		padding: 0 !important;
		margin: 0 !important;
		border-radius: 0 !important;
		display: inline !important;
	}

	.print-cv-contact a {
		color: #000000;
		text-decoration: underline;
	}

	.print-cv-summary {
		font-size: 0.95rem;
		margin: 0;
	}

	.print-cv-section {
		margin-top: 1.5rem;
		break-inside: auto;
	}

	.print-cv-section h2 {
		font-size: 1.15rem;
		border-bottom: 2px solid #000000;
		padding-bottom: 0.25rem;
		margin: 0 0 0.75rem;
	}

	.print-cv-entry {
		margin-bottom: 1rem;
		break-inside: avoid;
	}

	.print-cv-entry h3 {
		font-size: 1rem;
		margin: 0 0 0.25rem;
		display: flex;
		justify-content: space-between;
		gap: 1rem;
		flex-wrap: wrap;
	}

	.print-cv-dates {
		font-weight: normal;
		font-style: italic;
		white-space: nowrap;
	}

	.print-cv-entry p {
		margin: 0 0 0.35rem;
		font-size: 0.9rem;
	}

	.print-cv-meta {
		font-style: italic;
		color: #333333;
	}

	.print-cv-meta a {
		color: #333333;
		text-decoration: underline;
		font-style: normal;
	}

	.print-cv-entry ul {
		margin: 0.35rem 0 0;
		padding-left: 1.25rem;
	}

	.print-cv-entry li {
		font-size: 0.88rem;
		margin-bottom: 0.25rem;
	}

	.print-cv-footer {
		margin-top: 1.5rem;
		font-size: 0.8rem;
		color: #333333;
		text-align: center;
	}
}
</style>
