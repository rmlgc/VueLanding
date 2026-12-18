<script setup lang="ts">
import { useI18n } from '@/i18n'
import { useCompanies } from '@/composables/useCompanies'
import { useExperienceYears } from '@/composables/useExperienceYears'

const { t } = useI18n()
const companies = useCompanies()
const { totalYears, totalYearsAcademic } = useExperienceYears()
</script>

<template>
	<section class="hero-section" aria-labelledby="about-me-title">
		<div class="hero-grid">
			<div class="hero-col-left">
				<div class="title-tag">
					<h1 id="about-me-title" class="text-h1 title-tag-text">{{ t('aboutMe.name') }}</h1>
					<h2 class="text-h4 title-tag-text">{{ t('aboutMe.role') }}</h2>
				</div>

				<ul class="company-badges" aria-label="Empresas en las que he trabajado">
					<li v-for="company in companies" :key="company" class="company-badge">
						{{ company }}
					</li>
				</ul>
			</div>

			<div class="hero-col-right">
				<blockquote class="hero-quote">
					<p>{{ t('aboutMe.quote') }}</p>
					<cite>{{ t('aboutMe.author') }}</cite>
				</blockquote>

				<p class="text-body2 experience-summary">
					{{ t('aboutMe.experienceSummaryIntro', { academicYears: totalYearsAcademic }) }}<strong class="highlight">{{ t('aboutMe.experienceSummaryHighlight', { professionalYears: totalYears }) }}</strong>{{ t('aboutMe.experienceSummaryOutro', {
						learningYears: totalYearsAcademic - totalYears > 0 ? totalYearsAcademic - totalYears : 1
					}) }}
				</p>

				<a href="#elResume" class="view-resume-cta">{{ t('aboutMe.viewFullResume') }} →</a>
			</div>
		</div>
	</section>
</template>

<style scoped lang="scss">
.hero-section {
	// No max-width of its own: the Experience/Academic row below (.block-layout) only ever
	// gets capped by .site-main's 1600px, so this section must match that instead of the old
	// 860px — that extra cap was what kept this column much narrower than its sibling row.
	width: 100%;
}

.hero-grid {
	display: flex;
	flex-direction: column;
	gap: 1rem;
	width: 100%;

	@media only screen and (min-width: 820px) {
		flex-direction: row;
		// stretch (the default) so .hero-col-right's own box fills the row's full height —
		// flex-start would size it to just its own content, leaving its internal
		// justify-content: flex-end nothing to push against.
		align-items: stretch;
		gap: 2rem;
	}
}

.hero-col-left {
	display: flex;
	flex-direction: column;
	gap: 1rem;

	@media only screen and (min-width: 820px) {
		flex: 1 1 0%;
		min-width: 0;

		// Now that the section isn't artificially capped at 860px, this column's width
		// genuinely tracks the viewport (up to site-main's 1600px cap), so a vw-based value
		// correctly shrinks the arrow near the 820px breakpoint and grows back to the full
		// 60px on wide screens where the column has room to spare.
		:deep(.title-tag) {
			--title-tag-arrow: clamp(24px, 6vw, 60px);
		}
	}
}

.hero-col-right {
	display: flex;
	flex-direction: column;
	gap: 1rem;
	min-width: 0;
	// Push the content to the bottom of the column, so when the left column (title-tag +
	// chips) is taller, a short quote+summary doesn't float awkwardly near the top with a
	// big empty gap underneath — it always lands flush with the row's own bottom edge.
	justify-content: flex-end;

	@media only screen and (min-width: 820px) {
		flex: 1 1 0%;
	}
}

.company-badges {
	display: flex;
	flex-wrap: wrap;
	gap: 0.4rem;
	list-style: none;
	margin: 0;
	padding: 0;
}

.company-badge {
	font-size: 0.8rem;
	font-weight: 700;
	padding: 3px 10px;
	border: 1px solid var(--text-color-opacity);
	border-radius: 2px;
	background: var(--text-color-opacity);
	color: var(--text-color);
}

.experience-summary .highlight {
	color: var(--link-color);
	font-weight: 700;
}

.view-resume-cta {
	display: inline-block;
	font-size: 0.85rem;
	font-weight: 700;
	color: var(--link-color);
	background: transparent;
	text-decoration: none;
	padding: 0;

	&:hover {
		text-decoration: underline;
	}
}
</style>
