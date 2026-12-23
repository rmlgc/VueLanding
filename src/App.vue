<script setup lang="ts">
	import 'simplebar-vue/dist/simplebar.min.css'
	import { onMounted, ref } from 'vue'
	import WipPage from '@/components/Landing/WipPage.vue'
	import NavMenu, { type MenuLinkItem } from '@/components/Landing/NavMenu.vue'
	import SectionHero from '@/components/Landing/SectionHero.vue'
	import SectionAboutMe from '@/components/Landing/SectionAboutMe.vue'
	import SectionResume from '@/components/Landing/SectionResume.vue'
	import SectionOnePagerIntro from '@/components/Landing/SectionOnePagerIntro.vue'
	import SectionOnePagerExperience from '@/components/Landing/SectionOnePagerExperience.vue'
	import SectionOnePagerAcademic from '@/components/Landing/SectionOnePagerAcademic.vue'
	import SectionOnePagerDomains from '@/components/Landing/SectionOnePagerDomains.vue'
	import SectionMyKnowledge from '@/components/Landing/SectionMyKnowledge.vue'
	import SectionPortfolio from '@/components/Landing/SectionPortfolio.vue'
	import SectionContact from '@/components/Landing/SectionContact.vue'
	import PrintResume from '@/components/Landing/PrintResume.vue'
	import { useI18n } from '@/i18n'
	import { useContentMode } from '@/composables/useContentMode'

	const { t } = useI18n()
	const { isSummary } = useContentMode()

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
	<!--
		The entire screen experience lives in here so printing can swap it out wholesale for
		PrintResume below, instead of hiding each piece (nav, cards, banners, accordions...)
		one by one in a print stylesheet. See .app-screen-content / .print-cv-root in this
		file's <style>.
	-->
	<div class="app-screen-content">
		<!-- Skip Link for Screen Readers & Keyboard Navigation -->
		<a href="#main-content" class="skip-link sr-only">
			{{ t('skipLink') }}
		</a>

		<!-- Floating Navigation Menu & Controls -->
		<NavMenu ref="headerMenuRef" :menu-links="menuLinks" />

		<!-- Main Semantic Content Container -->
		<main id="main-content" class="site-main">
			<!-- Hero: name, role, quote, highlighted experience summary & company badges (Modo Completo) -->
			<div class="block-layout" v-show="!isSummary">
				<SectionHero :id="!isSummary ? 'elAboutMe' : undefined" />
			</div>
			<!-- Condensed one-pager intro (Modo Resumen) -->
			<div class="block-layout" v-show="isSummary">
				<SectionOnePagerIntro :id="isSummary ? 'elAboutMe' : undefined" />
			</div>

			<!-- Split Section: Education/Accordions (Left/Sticky on Desktop) + Resume (Right) (Modo Completo) -->
			<div class="split-layout" v-show="!isSummary">
				<div class="split-sidebar">
					<SectionAboutMe id="elEducation" />
				</div>
				<div class="split-content">
					<SectionResume :id="!isSummary ? 'elResume' : undefined" />
				</div>
			</div>
			<!-- Condensed one-pager: Experience (left) + Education & Domains (right) (Modo Resumen) -->
			<div class="block-layout onepager-grid" v-show="isSummary" :id="isSummary ? 'elResume' : undefined">
				<div class="onepager-grid-col">
					<SectionOnePagerExperience />
				</div>
				<div class="onepager-grid-col">
					<SectionOnePagerAcademic />
					<SectionOnePagerDomains :id="isSummary ? 'elKnowledge' : undefined" />
				</div>
			</div>

			<!-- Knowledge Section (searchable, Modo Completo only) -->
			<div class="block-layout" v-show="!isSummary">
				<SectionMyKnowledge :id="!isSummary ? 'elKnowledge' : undefined" />
			</div>

			<!-- Portfolio & Contact Section -->
			<div class="block-layout">
				<SectionPortfolio id="elPortfolio" />
				<SectionContact id="elContact" />
			</div>
		</main>

		<!-- WIP Section: creative signature piece, kept for curious visitors at the end -->
		<WipPage id="elWip" class="content-full" />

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
	</div>

	<!-- Shown only by @media print, replacing everything above for that moment — see PrintResume.vue -->
	<PrintResume />
</template>

<style lang="scss">
@media print {
	.app-screen-content {
		display: none !important;
	}
}

.onepager-grid {
	display: flex;
	flex-direction: column;
	gap: 2rem;
	width: 100%;

	@media only screen and (min-width: 820px) {
		flex-direction: row;
		align-items: flex-start;

		.onepager-grid-col {
			flex: 1 1 0%;
			min-width: 0;
		}
	}
}

.onepager-grid-col {
	display: flex;
	flex-direction: column;
	gap: 2rem;
}

.title-tag {
	// The right-pointing arrow tail needs this much space reserved past the box's own
	// edge; a narrow two-column layout can shrink it (see SectionHero/SectionOnePagerIntro)
	// so the banner text gets more room instead of permanently losing a fixed 60px.
	--title-tag-arrow: 60px;

	background: var(--text-color);
	color: var(--background-color);
	padding-left: 30px;
	margin: 0px;
	margin-right: var(--title-tag-arrow);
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
		width: var(--title-tag-arrow);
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