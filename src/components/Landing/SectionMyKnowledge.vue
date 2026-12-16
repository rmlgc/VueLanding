<script setup lang="ts">
import { ref, computed } from 'vue'
import { useI18n } from '@/i18n'

const { t, tm } = useI18n()

const searchQuery = ref('')
const selectedTag = ref('')

interface DomainData {
	id: string
	icon: string
	code: 'techLead' | 'frontend' | 'backend' | 'devops'
}

const domainKeys: DomainData[] = [
	{ id: 'techLead', icon: '🛡️', code: 'techLead' },
	{ id: 'frontend', icon: '🪄', code: 'frontend' },
	{ id: 'backend', icon: '⚙️', code: 'backend' },
	{ id: 'devops', icon: '🧭', code: 'devops' }
]

const quickFilterTags = [
	'Vue 3',
	'React',
	'TypeScript',
	'PHP',
	'AWS',
	'Hetzner',
	'Docker',
	'Linux',
	'Cloudflare',
	'Arquitectura'
]

const filteredDomains = computed(() => {
	const query = searchQuery.value.toLowerCase().trim()
	const tag = selectedTag.value.toLowerCase().trim()

	return domainKeys.filter((domain) => {
		const role = (t(`knowledge.domains.${domain.code}.role`) || '').toLowerCase()
		const subtitle = (t(`knowledge.domains.${domain.code}.subtitle`) || '').toLowerCase()
		const badge = (t(`knowledge.domains.${domain.code}.badge`) || '').toLowerCase()
		const description = (t(`knowledge.domains.${domain.code}.description`) || '').toLowerCase()
		
		// Competencies and techs array text
		const compList = tm<string[]>(`knowledge.domains.${domain.code}.competencies`) || []
		const compText = Array.isArray(compList) ? compList.join(' ').toLowerCase() : ''
		const techList = tm<string[]>(`knowledge.domains.${domain.code}.techs`) || []
		const techText = Array.isArray(techList) ? techList.join(' ').toLowerCase() : ''

		const allContent = `${role} ${subtitle} ${badge} ${description} ${compText} ${techText}`

		const matchesQuery = !query || allContent.includes(query)
		const matchesTag = !tag || allContent.includes(tag)

		return matchesQuery && matchesTag
	})
})

const selectFilterTag = (tag: string) => {
	if (selectedTag.value === tag) {
		selectedTag.value = ''
	} else {
		selectedTag.value = tag
	}
}

const clearFilters = () => {
	searchQuery.value = ''
	selectedTag.value = ''
}
</script>

<template>
	<section class="knowledge-section" aria-labelledby="knowledge-title">
		<header class="title-tag">
			<h2 id="knowledge-title" class="text-body1 title-tag-text">
				{{ t('knowledge.title') }}
			</h2>
			<p class="text-body2 title-tag-text">
				{{ t('knowledge.subtitle') }}
			</p>
		</header>

		<!-- Search & Quick Filters Bar -->
		<div class="knowledge-filter-bar">
			<div class="search-input-wrapper">
				<span class="search-prompt" aria-hidden="true">$:</span>
				<input
					v-model="searchQuery"
					type="text"
					class="search-input"
					:placeholder="t('knowledge.searchPlaceholder')"
					:aria-label="t('knowledge.searchAriaLabel')"
				/>
				<button
					v-if="searchQuery || selectedTag"
					type="button"
					class="clear-search-btn"
					:aria-label="t('knowledge.clearFiltersAriaLabel')"
					@click="clearFilters"
				>
					✕
				</button>
			</div>

			<div class="quick-tags" role="toolbar" :aria-label="t('knowledge.quickTagsAriaLabel')">
				<button
					type="button"
					class="filter-tag-btn"
					:class="{ active: selectedTag === '' }"
					@click="selectedTag = ''"
				>
					{{ t('knowledge.allFilter') }}
				</button>
				<button
					v-for="tag in quickFilterTags"
					:key="tag"
					type="button"
					class="filter-tag-btn"
					:class="{ active: selectedTag.toLowerCase() === tag.toLowerCase() }"
					@click="selectFilterTag(tag)"
				>
					{{ tag }}
				</button>
			</div>
		</div>

		<p v-if="searchQuery || selectedTag" class="domains-count" aria-live="polite">
			{{ t(filteredDomains.length === 1 ? 'knowledge.domainsCountOne' : 'knowledge.domainsCount', { count: filteredDomains.length }) }}
		</p>

		<!-- Domains Grid -->
		<div class="domains-grid">
			<article
				v-for="domain in filteredDomains"
				:key="domain.id"
				class="domain-card"
			>
				<header class="domain-card-header">
					<div class="domain-header-top">
						<span class="domain-icon" aria-hidden="true">{{ domain.icon }}</span>
						<span class="domain-badge">{{ t(`knowledge.domains.${domain.code}.badge`) }}</span>
					</div>
					<h3 class="domain-title">{{ t(`knowledge.domains.${domain.code}.role`) }}</h3>
					<p class="domain-subtitle">{{ t(`knowledge.domains.${domain.code}.subtitle`) }}</p>
				</header>

				<p class="domain-desc">
					{{ t(`knowledge.domains.${domain.code}.description`) }}
				</p>

				<div class="domain-section">
					<h4 class="section-label">
						{{ t(`knowledge.domains.${domain.code}.competenciesTitle`) }}
					</h4>
					<ul class="competencies-list">
						<li
							v-for="(comp, idx) in (tm<string[]>(`knowledge.domains.${domain.code}.competencies`) || [])"
							:key="idx"
							class="competency-item"
						>
							<span class="check-icon" aria-hidden="true">✓</span>
							<span>{{ comp }}</span>
						</li>
					</ul>
				</div>

				<div class="domain-section domain-techs">
					<h4 class="section-label">
						{{ t(`knowledge.domains.${domain.code}.techsTitle`) }}
					</h4>
					<div class="tech-pills-wrap">
						<button
							v-for="tech in (tm<string[]>(`knowledge.domains.${domain.code}.techs`) || [])"
							:key="tech"
							type="button"
							class="tech-pill tech-pill-btn"
							:class="{ 'is-selected': selectedTag.toLowerCase() === tech.toLowerCase() || (searchQuery && tech.toLowerCase().includes(searchQuery.toLowerCase())) }"
							:title="t('knowledge.filterByTech', { tech })"
							@click="selectFilterTag(tech)"
						>
							{{ tech }}
						</button>
					</div>
				</div>
			</article>
		</div>

		<!-- Empty Search State -->
		<div v-if="filteredDomains.length === 0" class="empty-state">
			<p>
				<code>{{ t('knowledge.emptyState') }}</code>
			</p>
			<button type="button" class="reset-btn" @click="clearFilters">
				{{ t('knowledge.resetFilters') }}
			</button>
		</div>
	</section>
</template>

<style scoped lang="scss">
.knowledge-section {
	display: flex;
	flex-direction: column;
	gap: 1.5rem;
}

.knowledge-filter-bar {
	display: flex;
	flex-direction: column;
	gap: 0.85rem;
}

.search-input-wrapper {
	display: flex;
	align-items: center;
	background: var(--background-color-opacity);
	border: 1px solid var(--text-color-opacity);
	padding: 0.5rem 0.85rem;
	border-radius: 2px;
	box-shadow: 1px 1px 1px 1px var(--text-color-opacity);
	transition: border-color 0.2s ease, box-shadow 0.2s ease;

	&:focus-within {
		border-color: var(--link-color);
		box-shadow: 0 0 0 2px var(--link-background-color-opacity);
	}

	.search-prompt {
		font-family: monospace;
		font-size: 1rem;
		font-weight: 700;
		color: var(--link-color);
		margin-right: 0.5rem;
		user-select: none;
	}

	.search-input {
		flex: 1;
		background: transparent;
		border: none;
		outline: none;
		color: var(--text-color);
		font-size: 0.95rem;
		font-family: inherit;

		&::placeholder {
			color: var(--text-color-opacity);
			opacity: 0.7;
		}
	}

	.clear-search-btn {
		background: transparent;
		border: none;
		color: var(--text-color-opacity);
		font-size: 0.9rem;
		cursor: pointer;
		padding: 2px 6px;
		margin: 0;

		&:hover {
			color: var(--link-color);
		}
	}
}

.quick-tags {
	display: flex;
	flex-wrap: wrap;
	gap: 0.4rem;
}

.filter-tag-btn {
	background: var(--text-color-opacity);
	color: var(--text-color);
	border: 1px solid var(--text-color-opacity);
	padding: 3px 10px;
	font-size: 0.8rem;
	font-family: inherit;
	cursor: pointer;
	border-radius: 2px;
	transition: all 0.2s ease;

	&:hover {
		border-color: var(--link-color);
		color: var(--link-color);
		background-color: var(--link-background-color-opacity);
	}

	&.active {
		background: var(--text-color);
		color: var(--background-color) !important;
		border-color: var(--text-color);
		font-weight: 700;
	}
}

.domains-count {
	margin: 0;
	font-size: 0.8rem;
	font-family: monospace;
	color: var(--text-color-opacity);
}

.domains-grid {
	display: grid;
	grid-template-columns: repeat(auto-fit, minmax(340px, 1fr));
	gap: 1.5rem;

	@media (max-width: 480px) {
		grid-template-columns: 1fr;
	}
}

.domain-card {
	border: 1px solid var(--text-color-opacity);
	box-shadow: 1px 1px 1px 1px var(--text-color-opacity);
	background-color: var(--background-color-opacity);
	color: var(--text-color);
	padding: 1.5rem;
	display: flex;
	flex-direction: column;
	gap: 1.1rem;
	transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;

	&:hover {
		border-color: var(--link-color);
		transform: translateY(-2px);
		box-shadow: 2px 2px 8px rgba(0, 0, 0, 0.2);
	}

	&-header {
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
		border-bottom: 1px solid var(--text-color-opacity);
		padding-bottom: 0.85rem;

		.domain-header-top {
			display: flex;
			justify-content: space-between;
			align-items: center;
			margin-bottom: 0.25rem;

			.domain-icon {
				font-size: 1.5rem;
			}

			.domain-badge {
				font-size: 0.72rem;
				font-weight: 700;
				font-family: monospace;
				text-transform: uppercase;
				letter-spacing: 0.05em;
				padding: 2px 8px;
				background: var(--text-color-opacity);
				color: var(--text-color);
				border: 1px solid var(--text-color-opacity);
				border-radius: 2px;
			}
		}

		.domain-title {
			margin: 0;
			font-size: 1.2rem;
			font-weight: 700;
			color: var(--text-color);
			line-height: 1.3;
		}

		.domain-subtitle {
			margin: 0;
			font-size: 0.85rem;
			color: var(--link-color);
			font-weight: 600;
		}
	}

	.domain-desc {
		margin: 0;
		font-size: 0.92rem;
		line-height: 1.55;
		color: var(--text-color);
		opacity: 0.92;
	}

	.domain-section {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;

		.section-label {
			margin: 0;
			font-size: 0.82rem;
			font-weight: 700;
			font-family: monospace;
			color: var(--text-color-opacity);
			text-transform: uppercase;
			letter-spacing: 0.05em;
		}
	}

	.competencies-list {
		list-style: none;
		padding: 0;
		margin: 0;
		display: flex;
		flex-direction: column;
		gap: 0.35rem;

		.competency-item {
			display: flex;
			align-items: flex-start;
			gap: 0.5rem;
			font-size: 0.88rem;
			line-height: 1.4;
			color: var(--text-color);

			.check-icon {
				color: var(--link-color);
				font-weight: 700;
				font-size: 0.85rem;
			}
		}
	}

	.tech-pills-wrap {
		display: flex;
		flex-wrap: wrap;
		gap: 0.35rem;

		.tech-pill-btn {
			cursor: pointer;
			margin: 0;

			&.is-selected {
				background-color: var(--link-background-color-opacity);
				color: var(--link-color);
				border-color: var(--link-color);
				font-weight: 700;
			}
		}
	}
}

.empty-state {
	padding: 2.5rem 1rem;
	text-align: center;
	border: 1px dashed var(--text-color-opacity);
	background: var(--background-color-opacity);

	p {
		margin: 0 0 1rem;
		color: var(--text-color);
	}

	.reset-btn {
		background: var(--text-color);
		color: var(--background-color);
		border: none;
		padding: 6px 14px;
		font-weight: 600;
		cursor: pointer;
		border-radius: 2px;

		&:hover {
			background: var(--link-color);
			color: var(--background-color);
		}
	}
}
</style>