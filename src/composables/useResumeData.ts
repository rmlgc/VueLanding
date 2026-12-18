import { useI18n } from '@/i18n';

const jobKeyMap: Record<string, string> = {
	'Tech Lead & FullStack Developer': 'all4uLead',
	'fullstack/Chief Technology Officer (CTO)': 'all4uLead',
	'FullStack / Chief Technology Officer (CTO)': 'all4uLead',
	'FullStack Web Developer': 'hoteligyDev',
	'FrontEnd Web Developer': 'gfticDev',
	'FrontEnd & Web Developer': 'gfticDev',
	'FullStack Web Developer (practice)': 'boomeralingDev',
	'FullStack Web Developer (Internship)': 'boomeralingDev'
};

const academicKeyMap: Record<string, string> = {
	'Always learning, never unlearning 💪': 'alwaysLearning',
	'FP grado superior de Desarrollo de Aplicaciones Web (DAW)': 'daw',
	'FP Grado Superior en Desarrollo de Aplicaciones Web (DAW)': 'daw',
	'FP grado medio de Sistemas Microinformaticos y Redes (SMR)': 'smr',
	'FP Grado Medio en Sistemas Microinformáticos y Redes (SMR)': 'smr'
};

const dateKeyMap: Record<string, string> = {
	february2024: 'feb2024', febrero2024: 'feb2024',
	march2023: 'mar2023', marzo2023: 'mar2023',
	may2023: 'may2023', mayo2023: 'may2023',
	july2022: 'jul2022', julio2022: 'jul2022',
	january2023: 'jan2023', enero2023: 'jan2023',
	june2018: 'jun2018', junio2018: 'jun2018',
	november2019: 'nov2019', noviembre2019: 'nov2019',
	october2013: 'oct2013', octubre2013: 'oct2013',
	november2013: 'nov2013', noviembre2013: 'nov2013',
	september2018: 'sep2018', septiembre2018: 'sep2018',
	july2021: 'jul2021', julio2021: 'jul2021',
	september2010: 'sep2010', septiembre2010: 'sep2010',
	july2012: 'jul2012', julio2012: 'jul2012'
};

function resolveJobKey(job: string, company: string): string | null {
	if (company === 'All4U (Hoteligy)' || company === 'All4U') return 'all4uLead';
	if (company === 'RefineriaWeb') return 'refineriaDev';
	if (company === 'Boomeraling') return 'boomeralingDev';
	if (company === 'GF-tic') return 'gfticDev';
	if (company === 'Hoteligy') return 'hoteligyDev';
	if (jobKeyMap[job]) return jobKeyMap[job];
	return null;
}

export function useResumeData() {
	const { t, tm } = useI18n();

	const getJobTitle = (job: string, company: string) => {
		const key = resolveJobKey(job, company);
		return key ? t(`resume.jobs.${key}.job`) : job;
	};

	const getJobDescription = (job: string, company: string, fallback: string) => {
		const key = resolveJobKey(job, company);
		return key ? t(`resume.jobs.${key}.description`) : fallback;
	};

	const getJobBullets = (job: string, company: string): string[] => {
		const key = resolveJobKey(job, company);
		return key ? (tm<string[]>(`resume.jobs.${key}.bullets`) || []) : [];
	};

	const getAcademicName = (name: string) => {
		if (academicKeyMap[name]) return t(`resume.academic.${academicKeyMap[name]}.name`);
		return name;
	};

	const getAcademicDesc = (name: string, fallback: string) => {
		if (academicKeyMap[name]) return t(`resume.academic.${academicKeyMap[name]}.description`);
		return fallback;
	};

	const isPresent = (dateStr: string) => {
		return !dateStr || dateStr === 'Actually' || dateStr === 'Present';
	};

	const formatDisplayDate = (dateStr: string) => {
		if (isPresent(dateStr)) return t('resume.present');
		const clean = dateStr.toLowerCase().replace(/\s+/g, '');
		const key = dateKeyMap[clean];
		return key ? t(`resume.dates.${key}`) : dateStr;
	};

	return {
		getJobTitle,
		getJobDescription,
		getJobBullets,
		getAcademicName,
		getAcademicDesc,
		isPresent,
		formatDisplayDate
	};
}
