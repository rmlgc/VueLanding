import { computed } from 'vue';
import jsondata from '@/assets/json-data.json';

// Companies worked at, most recent first, deduplicated — quick "social proof" for recruiters
// who recognize a company name faster than they'd read a role description. Dedupes by the real
// employer (`employer`, falling back to `company`): e.g. two roles at Hoteligy — one staffed on
// its All4U product (whose job heading reads "All4U (Hoteligy)" for that context) and one direct
// — are the same employer and must collapse into a single "Hoteligy" badge, not read as two
// unrelated/contradictory companies.
export function useCompanies() {
	return computed(() => {
		const seen = new Set<string>();
		const list: string[] = [];
		jsondata.jobs_trajectory.forEach((job: any) => {
			const employer = job.employer || job.company;
			if (!seen.has(employer)) {
				seen.add(employer);
				list.push(employer);
			}
		});
		return list;
	});
}
