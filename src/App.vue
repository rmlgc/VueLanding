<script setup lang="ts">
import 'simplebar-vue/dist/simplebar.min.css'
import { onMounted, ref } from 'vue'
import WipPage from '@/components/Landing/WipPage.vue'
import NavMenu, { type MenuLinkItem } from '@/components/Landing/NavMenu.vue'
import SectionAboutMe from '@/components/Landing/SectionAboutMe.vue'
import SectionResume from '@/components/Landing/SectionResume.vue'
import SectionMyKnowledge from '@/components/Landing/SectionMyKnowledge.vue'
import SectionPortfolio from '@/components/Landing/SectionPortfolio.vue'
import SectionContact from '@/components/Landing/SectionContact.vue'
import { useI18n } from '@/i18n'

const { t } = useI18n()

const headerMenuRef = ref<InstanceType<typeof NavMenu> | null>(null)

const menuLinks: MenuLinkItem[] = [
	{
		title: 'About Me',
		key: 'nav.aboutMe',
		href: 'about-me',
		scrollTo: {
			id: 'elAboutMe',
		},
	},
	{
		title: 'Resume',
		key: 'nav.resume',
		href: 'resume',
		scrollTo: {
			id: 'elResume',
		},
	},
	{
		title: 'Knowledge',
		key: 'nav.knowledge',
		href: 'knowledge',
		scrollTo: {
			id: 'elKnowledge',
		},
	},
	{
		title: 'Portfolio',
		key: 'nav.portfolio',
		href: 'portfolio',
		scrollTo: {
			id: 'elPortfolio',
		},
	},
	{
		title: 'Contact',
		key: 'nav.contact',
		href: 'contact',
		scrollTo: {
			id: 'elContact',
		},
	},
]

onMounted(() => {
	handleInitialScrollHash()
})

const handleInitialScrollHash = () => {
	const currentHash = window.location.hash
	if (currentHash) {
		const targetSlug = currentHash.substring(1)
		setTimeout(() => {
			headerMenuRef.value?.externalScrollByHref(targetSlug)
		}, 300)
	}
}
</script>

<template>
	<!-- Skip Link for Screen Readers & Keyboard Navigation -->
	<a href="#main-content" class="skip-link sr-only">
		{{ t('skipLink') }}
	</a>

	<!-- Floating Navigation Menu & Controls -->
	<NavMenu ref="headerMenuRef" :menu-links="menuLinks" />

	<!-- Hero WIP Section: Placed prominently at the top -->
	<WipPage id="elWip" class="content-full" />

	<!-- Main Semantic Content Container -->
	<main id="main-content" class="site-main">
		<!-- Split Section: About Me (Left/Sticky on Desktop) + Resume (Right) -->
		<div class="split-layout">
			<div class="split-sidebar">
				<SectionAboutMe id="elAboutMe" />
			</div>
			<div class="split-content">
				<SectionResume id="elResume" />
			</div>
		</div>

		<!-- Knowledge Section -->
		<div class="block-layout">
			<SectionMyKnowledge id="elKnowledge" />
		</div>

		<!-- Portfolio & Contact Section -->
		<div class="block-layout">
			<SectionPortfolio id="elPortfolio" />
			<SectionContact id="elContact" />
		</div>
	</main>

	<!-- Footer -->
	<footer>
		<p>
			&copy; {{ new Date().getFullYear() }}
			<a
				href="https://linktr.ee/rommelgc"
				target="_blank"
				rel="noopener noreferrer"
				:aria-label="t('nav.linktreeProfile')"
			>
				{{ t('footer.rights') }}
			</a>
		</p>
	</footer>
</template>

<style lang="scss">
.title-tag {
	background: var(--text-color);
	color: var(--background-color);
	padding-left: 30px;
	margin: 0px;
	margin-right: 60px;
	position: relative;
	padding: 1rem 0.5rem 1rem 2rem;

	&::before,
	&::after {
		content: "";
		display: block;
		position: absolute;
	}

	&::before {
		width: 30px;
		height: 100%;
		top: 0%;
		left: 0%;
		background: var(--background-color);
		clip-path: polygon(0 0, 0% 100%, 100% 50%);
	}

	&::after {
		width: 60px;
		height: 100%;
		top: 0%;
		left: 100%;
		background: var(--text-color);
		clip-path: polygon(0 0, 0% 100%, 100% 50%);
		z-index: -1;
	}

	/* High Contrast: Everything inside .title-tag must be the dark background-color on the light banner */
	&,
	& > *,
	& > &-text,
	.title-tag-text,
	h1, h2, h3, h4, h5, h6, p, span, small {
		color: var(--background-color) !important;
	}

	& > *,
	& > &-text {
		margin: 0rem 0rem 0.25rem;
	}
}
</style>