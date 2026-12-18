<script setup lang="ts">
import { useI18n } from '@/i18n'
import { KNOWLEDGE_DOMAIN_KEYS } from '@/composables/useKnowledgeDomains'

const { t, tm } = useI18n()
</script>

<template>
	<section class="onepager-domains-section" aria-labelledby="onepager-domains-title">
		<h3 id="onepager-domains-title" class="title-tag">{{ t('knowledge.title') }}</h3>
		<article
			v-for="domain in KNOWLEDGE_DOMAIN_KEYS"
			:key="domain.id"
			class="onepager-domain-card"
		>
			<div class="domain-header-top">
				<span class="domain-icon" aria-hidden="true">{{ domain.icon }}</span>
				<span class="domain-badge">{{ t(`knowledge.domains.${domain.code}.badge`) }}</span>
			</div>
			<h4 class="domain-title">{{ t(`knowledge.domains.${domain.code}.role`) }}</h4>
			<p class="domain-subtitle">{{ t(`knowledge.domains.${domain.code}.subtitle`) }}</p>
			<div class="tech-pills-wrap">
				<span
					v-for="tech in (tm<string[]>(`knowledge.domains.${domain.code}.techs`) || [])"
					:key="tech"
					class="tech-pill"
				>
					{{ tech }}
				</span>
			</div>
		</article>
	</section>
</template>

<style scoped lang="scss">
.onepager-domains-section {
	display: flex;
	flex-direction: column;
	gap: 0.75rem;
}

.onepager-domain-card {
	border: 1px solid var(--text-color-opacity);
	box-shadow: 1px 1px 1px 1px var(--text-color-opacity);
	background-color: var(--background-color-opacity);
	color: var(--text-color);
	padding: 1rem 1.25rem;
	display: flex;
	flex-direction: column;
	gap: 0.6rem;

	.domain-header-top {
		display: flex;
		justify-content: space-between;
		align-items: center;

		.domain-icon {
			font-size: 1.3rem;
		}

		.domain-badge {
			font-size: 0.68rem;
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
		font-size: 1.05rem;
		font-weight: 700;
		color: var(--text-color);
		line-height: 1.3;
	}

	.domain-subtitle {
		margin: 0;
		font-size: 0.8rem;
		color: var(--link-color);
		font-weight: 600;
	}

	.tech-pills-wrap {
		display: flex;
		flex-wrap: wrap;
		gap: 0.3rem;

		.tech-pill {
			font-size: 0.72rem;
			font-weight: 600;
			padding: 2px 8px;
			background: var(--text-color-opacity);
			color: var(--text-color);
			border: 1px solid var(--text-color-opacity);
			border-radius: 2px;
		}
	}
}
</style>
