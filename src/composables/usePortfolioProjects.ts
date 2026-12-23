// Single source of truth for portfolio project data — shared by the interactive screen cards
// (SectionPortfolio) and the static print CV (PrintResume), so a project only needs to be added
// here once to show up in both.
export interface PortfolioProjectLink {
	labelKey: string
	url: string
}

export interface PortfolioProject {
	id: string
	titleKey: string
	descKey: string
	quote: string
	techStack: string[]
	links: PortfolioProjectLink[]
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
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
