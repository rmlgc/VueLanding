<script setup lang="ts">
	import { ref, computed, onMounted } from 'vue'
	import { useI18n } from '@/i18n'
	import { useContentMode } from '@/composables/useContentMode'
	import { useContactMailto } from '@/composables/useContactMailto'
	import { useAccessibility } from '@/composables/useAccessibility'
	import AccessibilityPanel from './AccessibilityPanel.vue'

	const { locale, toggleLocale, t } = useI18n()
	const { isSummary, setContentMode, toggleContentMode } = useContentMode()
	const mailtoUrl = useContactMailto()
	const { reducedMotion } = useAccessibility()

	const isAccessibilityPanelOpen = ref(false)
	const accessibilityBtnRef = ref<HTMLElement | null>(null)

	const hamburguerSizePx = ref(44)
	const socialLinkTranslateYPx = ref(100)

	const hamburguerSize = computed(() => `${hamburguerSizePx.value}px`)
	const socialLinkTranslateY = computed(() => `${socialLinkTranslateYPx.value}px`)

	export interface MenuLinkItem {
		title: string
		key?: string
		href: string
		scrollTo?: {
			id: string
		} | boolean
	}

	const props = defineProps({
		menuLinks: {
			type: Array as () => MenuLinkItem[],
			default: () => []
		}
	})

	const isMenuOpen = ref(false)
	const modeSwitchBtnRef = ref<HTMLElement | null>(null)
	let introCancelled = false

	const wait = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

	const handleMenuLinkClick = (link: MenuLinkItem, event: Event) => {
		if (typeof link.scrollTo === 'object' && link.scrollTo?.id) {
			event.preventDefault()
			performScroll(link.scrollTo.id, true, link.href)
		}
		toggleMenu()
	}

	const performScroll = (targetDomId: string, updateHash: boolean = true, hrefSlug: string = '') => {
		const elementToScroll = document.getElementById(targetDomId)
		if (elementToScroll) {
			const elementRect = elementToScroll.getBoundingClientRect()
			const elementPosition = elementRect.top + window.pageYOffset
			const offsetPosition = Math.max(0, elementPosition - 70)
			window.scrollTo({
				top: offsetPosition,
				behavior: 'smooth'
			})

			if (updateHash && hrefSlug) {
				history.pushState(null, '', `#${hrefSlug}`)
			}
		} else {
			console.warn(`Element with ID '${targetDomId}' not found for scrolling.`)
		}
	}

	const toggleMenu = () => {
		// A real click always wins over the scripted intro — cancel it so it doesn't yank the menu
		// shut or keep the button flying around, out from under a visitor who just interacted with it.
		introCancelled = true
		isMenuOpen.value = !isMenuOpen.value
	}

	// Every page load: flies the mode-switch button out to the center of the screen, enlarged —
	// grabbing attention regardless of where the real button sits — then flies it back to its real
	// spot in the tray, and only once it has landed there does it shake then pulse, right on the
	// actual control that is about to act. Plain transform transitions (not a keyframe animation),
	// so each step is driven and can be aborted from JS. Applied unconditionally (not gated behind
	// prefers-reduced-motion): resetting a transform back to normal afterward is harmless either
	// way, and this keeps the behavior identical and simple regardless of OS/browser settings.
	const playModeIntroSpotlight = async () => {
		const el = modeSwitchBtnRef.value
		if (!el) return

		const rect = el.getBoundingClientRect()
		const dx = Math.round(window.innerWidth / 2 - (rect.left + rect.width / 2))
		const dy = Math.round(window.innerHeight / 2 - (rect.top + rect.height / 2))
		const center = (extra = '') => `translate(${dx}px, ${dy}px) ${extra}`.trim()

		el.style.position = 'relative'
		el.style.zIndex = '300'

		// Each step is [transition, target transform, extra hold after it finishes] — the hold is
		// what gives the eye time to register one phase (arrived at center, back at the button,
		// shaken, pulsed) before the next begins, instead of chaining straight into the next move.
		const steps: Array<[string, string, number]> = [
			// 1. Fly out to screen-center, enlarged, and hold there a moment.
			['transform 0.65s cubic-bezier(0.34, 1.56, 0.64, 1)', center('scale(2.4)'), 450],
			// 2. Fly back to its real spot in the tray, back to its normal size, settle briefly.
			['transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)', 'translate(0, 0) scale(1)', 250],
			// 3. Shake, in place, now that it's back at its real position.
			['transform 0.18s ease-in-out', 'translate(0, 0) scale(1) rotate(-16deg)', 0],
			['transform 0.18s ease-in-out', 'translate(0, 0) scale(1) rotate(16deg)', 0],
			['transform 0.18s ease-in-out', 'translate(0, 0) scale(1) rotate(-12deg)', 0],
			['transform 0.18s ease-in-out', 'translate(0, 0) scale(1) rotate(0deg)', 180],
			// 4. Pulse, in place, then hold before the mode switch "activates".
			['transform 0.3s ease-in-out', 'translate(0, 0) scale(1.35)', 80],
			['transform 0.3s ease-in-out', 'translate(0, 0) scale(1)', 450]
		]

		for (const [transition, transform, holdMs] of steps) {
			if (introCancelled) break
			el.style.transition = transition
			el.style.transform = transform
			const durationMs = Math.round(parseFloat(transition.split(' ')[1]) * 1000)
			await wait(durationMs + holdMs)
		}

		el.style.transition = ''
		el.style.transform = ''
		el.style.zIndex = ''
		el.style.position = ''
	}

	onMounted(async () => {
		// A visitor who has explicitly turned on reduced motion from the a11y panel does not get
		// the auto-playing intro at all — not even a shortened version of it — they just land
		// straight on Modo Resumen with the nav closed. Deliberately not also gated on the OS/
		// browser's own prefers-reduced-motion: see the note in useAccessibility.ts.
		if (reducedMotion.value) {
			setContentMode('resumen')
			return
		}

		// Auto-"click" the hamburger on load — same isMenuOpen the real click uses, so the nav
		// panel slides open, the hamburger animates to its X state and the icon tray reveals, all
		// together exactly as a real click would.
		isMenuOpen.value = true
		setContentMode('completo')

		// Give the visitor a real moment to register "this is Modo Completo, fully open" before
		// anything moves — rushing straight into the spotlight read as frantic.
		await wait(1300)
		if (introCancelled) return
		await playModeIntroSpotlight()
		if (introCancelled) return
		// The pulse finishing is what "activates" the switch to Modo Resumen.
		setContentMode('resumen')
		// Let Modo Resumen sit visibly for a moment before the nav/tray auto-collapses, instead of
		// immediately yanking everything shut right as the content changes.
		await wait(1200)
		if (introCancelled) return
		isMenuOpen.value = false
	})

	const externalScrollByHref = (hrefSlug: string) => {
		const normalized = hrefSlug.toLowerCase().replace(/[^a-z0-9]/g, '')
		const foundLink = props.menuLinks.find(link => {
			const linkSlug = link.href.toLowerCase().replace(/[^a-z0-9]/g, '')
			const linkTargetId = typeof link.scrollTo === 'object' ? link.scrollTo?.id.toLowerCase() : ''
			return linkSlug === normalized || linkTargetId === normalized || linkTargetId === `el${normalized}`
		})

		if (foundLink && typeof foundLink.scrollTo === 'object' && foundLink.scrollTo?.id) {
			performScroll(foundLink.scrollTo.id, false)
		} else {
			const directElement =
				document.getElementById(hrefSlug) ||
				document.getElementById(`el${hrefSlug.charAt(0).toUpperCase() + hrefSlug.slice(1)}`) ||
				document.getElementById(`el${normalized.charAt(0).toUpperCase() + normalized.slice(1)}`)
			if (directElement) {
				performScroll(directElement.id, false)
			}
		}
	}

	defineExpose({
		externalScrollByHref
	})
</script>

<template>
	<nav aria-label="Navegación principal">
		<header id="headerMenu" class="app-header" :class="{ 'open': isMenuOpen }">
			<a
				v-for="link in props.menuLinks"
				:key="link.href"
				:href="link.scrollTo ? `#${link.href}` : link.href"
				@click="handleMenuLinkClick(link, $event)"
			>
				{{ link.key ? t(link.key) : link.title }}
			</a>
		</header>
		
		<div class="header-controls" :class="{ 'is-pinned': isMenuOpen }">
			<!-- Language Switcher -->
			<button
				type="button"
				class="lang-switch-btn"
				:aria-label="t('nav.switchLanguage')"
				:title="t('nav.switchLanguage')"
				@click="toggleLocale"
			>
				<span class="lang-text">{{ locale.toUpperCase() }}</span>
			</button>

			<!-- Content Mode Switcher: summary (default) vs full detail -->
			<button
				ref="modeSwitchBtnRef"
				type="button"
				class="mode-switch-btn"
				:aria-label="t('nav.contentModeToggleAriaLabel')"
				:title="isSummary ? t('nav.contentModeSummary') : t('nav.contentModeFull')"
				@click="toggleContentMode"
			>
				<span aria-hidden="true">{{ isSummary ? '👀' : '📖' }}</span>
			</button>

			<!-- Hamburger Toggle Button -->
			<button
				id="headerMenuBtn"
				type="button"
				class="btn-hamburguer"
				:class="{ 'open': isMenuOpen }"
				:aria-expanded="isMenuOpen"
				:aria-label="isMenuOpen ? t('nav.closeMenu') : t('nav.openMenu')"
				aria-controls="headerMenu"
				@click="toggleMenu"
			>
				<span class="sr-only">{{ isMenuOpen ? t('nav.closeMenu') : t('nav.openMenu') }}</span>
			</button>

			<!-- Accessibility Panel Toggle -->
			<button
				ref="accessibilityBtnRef"
				type="button"
				class="a11y-toggle-btn"
				:aria-label="t('nav.accessibilityToggle')"
				:title="t('nav.accessibilityToggle')"
				aria-haspopup="dialog"
				:aria-expanded="isAccessibilityPanelOpen"
				@click="isAccessibilityPanelOpen = true"
			>
				<span aria-hidden="true">♿</span>
			</button>

			<!-- Social Links Floating Tray -->
			<div class="header-socials" :class="{ 'open': isMenuOpen }">
				<a
					:href="mailtoUrl"
					class="social-link social-link--cta"
					:aria-label="t('nav.emailCtaAriaLabel')"
					:title="t('nav.emailCtaAriaLabel')"
				>
					<span class="social-icon social-icon--emoji" aria-hidden="true">✉️</span>
				</a>
				<a
					href="https://linktr.ee/rommelgc"
					class="social-link"
					target="_blank"
					rel="noopener noreferrer"
					:aria-label="t('nav.linktreeProfile')"
				>
					<img class="social-icon" src="/linktr.ee_favicon.png" alt="" aria-hidden="true">
				</a>
				<a
					href="https://github.com/rmlgc"
					class="social-link"
					target="_blank"
					rel="noopener noreferrer"
					:aria-label="t('nav.githubProfile')"
				>
					<svg
						aria-hidden="true"
						viewBox="0 0 16 16"
						width="20"
						height="20"
						fill="currentColor"
						class="social-icon"
					>
						<path
							d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z"
						></path>
					</svg>
				</a>
			</div>
		</div>
	</nav>

	<AccessibilityPanel
		v-model:open="isAccessibilityPanelOpen"
		:return-focus-to="accessibilityBtnRef"
	/>
</template>

<style scoped lang="scss">
header.app-header {
	position: fixed;
	top: 0;
	left: -120%;
	background-color: var(--background-color-opacity);
	z-index: 100;
	backdrop-filter: blur(12px);
	display: flex;
	flex-wrap: wrap;
	gap: 0.5rem;
	padding: 1.5rem 2rem;
	width: calc(100% - 120px);
	max-width: 900px;
	border-bottom-right-radius: 16px;
	border-right: 1px solid var(--border-color);
	border-bottom: 1px solid var(--border-color);
	box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
	transition: left 0.5s cubic-bezier(0.4, 0, 0.2, 1);

	& a {
		display: inline-block;
		padding: 8px 16px;
		color: var(--text-color);
		text-decoration: none;
		font-size: 1.05rem;
		font-weight: 500;
		border-radius: 4px;
		background: transparent;
		transition: background-color 0.2s, color 0.2s;

		&:hover,
		&:focus-visible {
			background-color: var(--link-background-color-opacity);
			color: var(--link-color);
		}
	}

	&.open {
		left: 0;
	}
}

.header-controls {
	position: fixed;
	top: 1.25rem;
	right: 1.25rem;
	z-index: 101;
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 0.75rem;
}

// The hamburger leads the stack (both mobile and desktop); the rest of the tray (lang, mode,
// socials) stays collapsed by default and reveals on hover or while pinned (menu open, or the
// few-seconds intro reveal on page load) — this is an extra action layered on the hamburger's
// existing click-to-open-nav behavior, not a replacement for it.
.btn-hamburguer {
	order: -1;
}

.lang-switch-btn,
.mode-switch-btn,
.a11y-toggle-btn,
.header-socials {
	max-height: 0;
	opacity: 0;
	pointer-events: none;
	overflow: hidden;
	transform: scale(0.85);
	transition: max-height 0.3s ease, opacity 0.2s ease, transform 0.3s ease;
}

.header-controls:hover,
.header-controls.is-pinned {
	.lang-switch-btn,
	.mode-switch-btn,
	.a11y-toggle-btn,
	.header-socials {
		max-height: 300px;
		opacity: 1;
		pointer-events: auto;
		transform: scale(1);
	}
}

.lang-switch-btn {
	width: 44px;
	height: 44px;
	border-radius: 50%;
	border: 2px solid var(--text-color);
	box-shadow: inset 0px 0px 1px 4px var(--background-color);
	background: var(--text-color-opacity);
	color: var(--text-color);
	display: flex;
	justify-content: center;
	align-items: center;
	font-weight: 700;
	font-size: 0.85rem;
	cursor: pointer;
	backdrop-filter: blur(8px);
	transition: all 0.3s ease;

	&:hover,
	&:focus-visible {
		border-color: var(--link-background-color-opacity);
		box-shadow: inset 0px 0px 1px 4px var(--text-color-opacity);
		color: var(--link-color);
	}
}

.mode-switch-btn,
.a11y-toggle-btn {
	width: 44px;
	height: 44px;
	border-radius: 50%;
	border: 2px solid var(--text-color);
	box-shadow: inset 0px 0px 1px 4px var(--background-color);
	background: var(--text-color-opacity);
	color: var(--text-color);
	display: flex;
	justify-content: center;
	align-items: center;
	font-size: 1.1rem;
	cursor: pointer;
	backdrop-filter: blur(8px);
	transition: all 0.3s ease;

	&:hover,
	&:focus-visible {
		border-color: var(--link-background-color-opacity);
		box-shadow: inset 0px 0px 1px 4px var(--text-color-opacity);
		color: var(--link-color);
	}
}

.social-link--cta {
	border-color: var(--link-color) !important;

	&:hover,
	&:focus-visible {
		background-color: var(--link-background-color-opacity) !important;
	}
}

.btn-hamburguer {
	cursor: pointer;
	width: v-bind(hamburguerSize);
	height: v-bind(hamburguerSize);
	position: relative;
	display: flex;
	align-items: center;
	justify-content: center;
	border-radius: 50%;
	border: 2px solid var(--text-color);
	box-shadow: inset 0px 0px 1px 4px var(--background-color);
	background: var(--link-color-opacity);
	transition: all 0.75s ease-in-out;
	backdrop-filter: blur(5px) contrast(50%);

	&:focus-visible {
		outline: 2px solid var(--link-color);
	}

	&::before,
	&::after {
		content: "";
		height: calc(v-bind(hamburguerSize) / 7);
		width: 70%;
		background-color: var(--text-color);
		position: absolute;
		transition: transform 0.75s ease-in-out,
			box-shadow 0.75s 0.5s ease-in-out,
			margin-top 0.5s 0.75s ease-in-out,
			opacity 0.25s 0.15s ease-in-out;
	}

	&::before {
		transform: translateY(calc(-1 * v-bind(hamburguerSize) / 4));
		box-shadow: 0px 10px 0px 0px var(--text-color);
	}

	&::after {
		transform: translateY(calc(v-bind(hamburguerSize) / 4));
	}

	&.open {
		box-shadow: 0px 0px 0px 0px var(--text-color-opacity), inset 1px 1px 1px 1px var(--text-color-opacity);
		background-color: var(--text-color);

		&::before {
			opacity: 1;
			transform: rotate(45deg);
			margin-top: 0;
			box-shadow: none;
			background-color: var(--background-color);
		}

		&::after {
			transform: rotate(-45deg);
			margin-top: 0;
			background-color: var(--background-color);
		}
	}
}

.header-socials {
	display: flex;
	flex-direction: column;
	gap: 0.75rem;

	.social-link {
		cursor: pointer;
		border: 2px solid var(--text-color);
		box-shadow: inset 0px 0px 1px 4px var(--background-color);
		background: var(--text-color-opacity);
		color: var(--text-color);
		border-radius: 50%;
		width: 40px;
		height: 40px;
		display: flex;
		justify-content: center;
		align-items: center;
		padding: 0;
		margin: 0;
		transition: all 0.75s ease-in-out;

		&:hover,
		&:focus-visible {
			border: 2px solid var(--link-background-color-opacity);
			box-shadow: inset 0px 0px 1px 4px var(--text-color-opacity);
			color: var(--link-color);
		}
	}

	.social-icon {
		width: 20px;
		height: 20px;
		object-fit: contain;
	}

	// Emoji glyphs (unlike the img/svg icons) carry their own uneven internal
	// padding, so flex centering alone leaves them visually off-center.
	.social-icon--emoji {
		width: auto;
		height: auto;
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: 1.05rem;
		line-height: 1;
	}
}
</style>