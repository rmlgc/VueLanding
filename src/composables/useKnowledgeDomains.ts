export interface KnowledgeDomain {
	id: string
	icon: string
	code: 'techLead' | 'frontend' | 'backend' | 'devops'
}

// Single source of truth for which domains exist — shared by the interactive
// searchable grid (SectionMyKnowledge, Modo Completo) and the static mini
// summary (SectionOnePagerDomains, Modo Resumen) so a future domain only
// needs to be added here once to show up in both places.
export const KNOWLEDGE_DOMAIN_KEYS: KnowledgeDomain[] = [
	{ id: 'techLead', icon: '🛡️', code: 'techLead' },
	{ id: 'frontend', icon: '🪄', code: 'frontend' },
	{ id: 'backend', icon: '⚙️', code: 'backend' },
	{ id: 'devops', icon: '🧭', code: 'devops' }
];
