<script setup lang="ts">
import { useI18n } from '@/i18n'

const { t } = useI18n()

const projects = [
	{
		id: 'amigaria',
		titleKey: 'portfolio.amigariaTitle',
		descKey: 'portfolio.amigariaDesc',
		quote: 'La tecnología une cuando se diseña para todos.',
		techStack: ['Vue.js', 'WCAG AA', 'Agile / Scrum', 'GitFlow', 'CSS3'],
		links: [
			{ labelKey: 'portfolio.viewLanding', url: 'https://amigaria-dev.vercel.app/' },
			{ labelKey: 'portfolio.viewApp', url: 'https://amigaria-app.vercel.app/login' }
		]
	},
	{
		id: 'dummy-portfolio',
		titleKey: 'portfolio.dummyPortfolioTitle',
		descKey: 'portfolio.dummyPortfolioDesc',
		quote: 'Menos es más... pero bien conectado.',
		techStack: ['Vue 3', 'Quasar Components', 'REST API', 'Responsive UI'],
		links: [
			{ labelKey: 'portfolio.viewDemo', url: 'https://rmlgc.github.io/dummyportfolio-vue/' }
		]
	}
]
</script>

<template>
	<section class="portfolio-section" aria-labelledby="portfolio-title">
		<header class="title-tag">
			<h2 id="portfolio-title" class="text-body1 title-tag-text">
				{{ t('portfolio.title') }}
			</h2>
			<p class="text-body2 title-tag-text">
				{{ t('portfolio.subtitle') }}
			</p>
		</header>

		<div class="portfolio-box">
			<div
				v-for="project in projects"
				:key="project.id"
				class="portfolio-item"
			>
				<h3>{{ t(project.titleKey) }}</h3>
				<p>{{ t(project.descKey) }}</p>

				<div class="tech-stack-pills">
					<span v-for="tech in project.techStack" :key="tech" class="tech-pill">
						{{ tech }}
					</span>
				</div>

				<div class="project-actions">
					<a
						v-for="link in project.links"
						:key="link.url"
						:href="link.url"
						target="_blank"
						rel="noopener noreferrer"
						class="active"
					>
						{{ t(link.labelKey) }}
					</a>
				</div>
			</div>
		</div>
	</section>
</template>

<style scoped lang="scss">
.portfolio {
	&-box {
		position: relative;
		display: flex;
		gap: 2rem;
		flex-wrap: wrap;
		padding: 1rem 0;
	}

	&-item {
		flex: 1 1 calc(50% - 2rem);
		min-height: 280px;
		min-width: 300px;
		border: 1px solid var(--text-color-opacity);
		box-shadow: 1px 1px 1px 1px var(--text-color-opacity);
		background-color: var(--background-color-opacity);
		color: var(--text-color);
		padding: 1.5rem;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		transition: all 0.5s ease-in-out;

		&:hover {
			border-color: var(--link-color);
			box-shadow: 1px 1px 4px 1px var(--link-color-opacity);
		}

		h3 {
			margin-top: 0;
			color: var(--text-color);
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
	margin: 0.75rem 0;
}

.project-actions {
	display: flex;
	flex-wrap: wrap;
	gap: 0.5rem;
	margin-top: 1rem;
}
</style>