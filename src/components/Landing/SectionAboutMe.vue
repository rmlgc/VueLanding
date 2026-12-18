<script setup lang="ts">
import simplebar from 'simplebar-vue'
import AccordionItem from '@/components/elements/AccordionItem.vue'
import { useI18n } from '@/i18n'

const { t } = useI18n()
</script>

<template>
	<section class="aboutMe" aria-labelledby="about-me-education-title">
		<simplebar :autoHide="false" class="simplebar-height">
			<p id="about-me-education-title" class="text-body1">{{ t('aboutMe.educationTitle') }}</p>

			<div class="accordions-list">
				<AccordionItem
					id="fullstack-dev"
					:title="t('aboutMe.fullstackTitle')"
					:default-open="false"
					prefix=""
				>
					<p>
						<small>{{ t('aboutMe.fullstackDesc') }}</small>
					</p>
				</AccordionItem>

				<AccordionItem
					id="frontend-dev"
					:title="t('aboutMe.frontendTitle')"
					:default-open="true"
					prefix=""
				>
					<p>
						<small>{{ t('aboutMe.frontendDesc') }}</small>
					</p>
				</AccordionItem>

				<AccordionItem
					id="backend-dev"
					:title="t('aboutMe.backendTitle')"
					:default-open="false"
					prefix=""
				>
					<p>
						<small>{{ t('aboutMe.backendDesc') }}</small>
					</p>
				</AccordionItem>

				<AccordionItem
					id="helpdesk-support"
					:title="t('aboutMe.helpdeskTitle')"
					:default-open="false"
					prefix=""
				>
					<p>
						<small>{{ t('aboutMe.helpdeskDesc') }}</small>
					</p>
				</AccordionItem>
			</div>

			<div class="accordions-list">
				<AccordionItem
					id="entrepreneurship-projects"
					:title="t('aboutMe.entrepreneurshipTitle')"
					:default-open="false"
					prefix=""
				>
					<p>
						<small>{{ t('aboutMe.entrepreneurshipDesc') }}</small>
					</p>
				</AccordionItem>
			</div>

			<hr>

			<p class="text-body2">{{ t('aboutMe.freeTimeTitle') }}</p>
			<p class="text-body2">{{ t('aboutMe.videogames') }}</p>
			<p class="text-body2">{{ t('aboutMe.contentCreator') }}</p>
		</simplebar>
	</section>
</template>

<style scoped lang="scss">
.simplebar-height {
	max-height: 60vh;
}

.accordions-list {
	margin-bottom: 1rem;
}
</style>
