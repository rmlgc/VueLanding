<script setup lang="ts">
import { ref, computed } from 'vue'
import { useI18n } from '@/i18n'

const { locale, toggleLocale, t } = useI18n()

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
	isMenuOpen.value = !isMenuOpen.value
}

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
		
		<div class="header-controls">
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

			<!-- Social Links Floating Tray -->
			<div class="header-socials" :class="{ 'open': isMenuOpen }">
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
}
</style>