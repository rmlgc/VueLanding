import { onMounted, ref } from 'vue';
import jsondata from '@/assets/json-data.json';

function parseDate(dateStr: string): Date {
	if (!dateStr || dateStr === 'Actually' || dateStr === 'Present') return new Date();
	return new Date(`${dateStr} 1`);
}

function monthDiff(start: Date, end: Date): number {
	let months = (end.getFullYear() - start.getFullYear()) * 12;
	months += end.getMonth() - start.getMonth();
	return Math.max(months, 0);
}

export function useExperienceYears() {
	const totalYears = ref(0);
	const totalYearsAcademic = ref(0);

	onMounted(() => {
		let calculateMonths = 0;
		jsondata.jobs_trajectory.forEach((job: any) => {
			const start = parseDate(job.date_start);
			const end = parseDate(job.date_end);
			calculateMonths += monthDiff(start, end) + 1;
		});
		totalYears.value = Math.floor(calculateMonths / 12);

		let academicCalculateMonths = 0;
		jsondata.academic_trajectory.forEach((job: any) => {
			const start = parseDate(job.date_start);
			const end = parseDate(job.date_end);
			academicCalculateMonths += monthDiff(start, end) + 1;
		});
		totalYearsAcademic.value = Math.floor(academicCalculateMonths / 12);
	});

	return { totalYears, totalYearsAcademic };
}
