<script setup lang="ts">
	import { ref, computed } from 'vue'
	import { useI18n } from '@/i18n'
	import { useAccessibility } from '@/composables/useAccessibility'
	import { useFocusTrap } from '@/composables/useFocusTrap'

	const { t } = useI18n()
	const {
		fontScale,
		isMinFontScale,
		isMaxFontScale,
		isDefaultFontScale,
		increaseFontScale,
		decreaseFontScale,
		resetFontScale,
		reducedMotion,
		toggleReducedMotion,
		highContrast,
		toggleHighContrast
	} = useAccessibility()

	const isOpen = defineModel<boolean>('open', { default: false })
	const props = defineProps<{ returnFocusTo?: HTMLElement | null }>()

	const panelRef = ref<HTMLElement | null>(null)
	const returnFocusToRef = computed(() => props.returnFocusTo ?? null)

	useFocusTrap(panelRef, isOpen, {
		autoFocus: true,
		returnFocusTo: returnFocusToRef
	})

	const close = () => {
		isOpen.value = false
	}
</script>

<template>
	<Teleport to="body">
		<div v-if="isOpen" class="a11y-backdrop" @click.self="close">
			<section
				ref="panelRef"
				class="a11y-panel"
				role="dialog"
				aria-modal="true"
				aria-labelledby="a11yPanelTitle"
			>
				<header class="a11y-panel-header">
					<h2 id="a11yPanelTitle">{{ t('a11y.panelTitle') }}</h2>
					<button type="button" class="a11y-close-btn" :aria-label="t('a11y.closePanel')" @click="close">
						<span aria-hidden="true">✕</span>
					</button>
				</header>

				<div class="a11y-group">
					<span class="a11y-group-label" id="a11yFontSizeLabel">{{ t('a11y.fontSizeLabel') }}</span>
					<div class="a11y-font-controls" role="group" aria-labelledby="a11yFontSizeLabel">
						<button
							type="button"
							:aria-label="t('a11y.fontSizeDecrease')"
							:disabled="isMinFontScale"
							@click="decreaseFontScale"
						>
							A-
						</button>
						<button
							type="button"
							class="a11y-font-current"
							:aria-label="t('a11y.fontSizeReset')"
							:disabled="isDefaultFontScale"
							@click="resetFontScale"
						>
							{{ t('a11y.fontSizeCurrent', { percent: Math.round(fontScale * 100) }) }}
						</button>
						<button
							type="button"
							:aria-label="t('a11y.fontSizeIncrease')"
							:disabled="isMaxFontScale"
							@click="increaseFontScale"
						>
							A+
						</button>
					</div>
				</div>

				<label class="a11y-switch-row">
					<span>
						<span class="a11y-switch-label">{{ t('a11y.reducedMotionLabel') }}</span>
						<span class="a11y-switch-desc">{{ t('a11y.reducedMotionDesc') }}</span>
					</span>
					<input type="checkbox" role="switch" :checked="reducedMotion" @change="toggleReducedMotion" />
				</label>

				<label class="a11y-switch-row">
					<span>
						<span class="a11y-switch-label">{{ t('a11y.highContrastLabel') }}</span>
						<span class="a11y-switch-desc">{{ t('a11y.highContrastDesc') }}</span>
					</span>
					<input type="checkbox" role="switch" :checked="highContrast" @change="toggleHighContrast" />
				</label>
			</section>
		</div>
	</Teleport>
</template>

<style scoped lang="scss">
.a11y-backdrop {
	position: fixed;
	inset: 0;
	background: rgba(0, 0, 0, 0.5);
	z-index: 200;
	display: flex;
	justify-content: flex-end;
	align-items: flex-start;
	padding: 1.25rem;
}

.a11y-panel {
	background: var(--background-color-card);
	color: var(--text-color);
	border: 1px solid var(--border-color);
	border-radius: 12px;
	box-shadow: 0 10px 30px rgba(0, 0, 0, 0.35);
	width: 100%;
	max-width: 340px;
	padding: 1.25rem;
	display: flex;
	flex-direction: column;
	gap: 1rem;
}

.a11y-panel-header {
	display: flex;
	justify-content: space-between;
	align-items: center;

	h2 {
		margin: 0;
		font-size: 1.1rem;
	}
}

.a11y-close-btn {
	background: transparent;
	border: 1px solid var(--border-color);
	border-radius: 50%;
	width: 32px;
	height: 32px;
	color: var(--text-color);
	cursor: pointer;

	&:hover,
	&:focus-visible {
		color: var(--link-color);
		border-color: var(--link-color);
	}
}

.a11y-group {
	display: flex;
	flex-direction: column;
	gap: 0.5rem;
}

.a11y-group-label,
.a11y-switch-label {
	font-weight: 600;
}

.a11y-font-controls {
	display: flex;
	align-items: center;
	gap: 0.5rem;

	button {
		flex: 1;
		background: var(--text-color-opacity);
		border: 1px solid var(--border-color);
		border-radius: 6px;
		color: var(--text-color);
		padding: 0.5rem;
		cursor: pointer;
		font-weight: 600;

		&:hover:not(:disabled),
		&:focus-visible {
			border-color: var(--link-color);
			color: var(--link-color);
		}

		&:disabled {
			opacity: 0.5;
			cursor: not-allowed;
		}
	}

	.a11y-font-current {
		flex: 1.4;
	}
}

.a11y-switch-row {
	display: flex;
	justify-content: space-between;
	align-items: center;
	gap: 1rem;
	cursor: pointer;

	span:first-child {
		display: flex;
		flex-direction: column;
		gap: 0.15rem;
	}

	.a11y-switch-desc {
		font-size: 0.8rem;
		opacity: 0.75;
		font-weight: 400;
	}

	input[type='checkbox'] {
		flex-shrink: 0;
		width: 20px;
		height: 20px;
		accent-color: var(--link-color);
	}
}
</style>
