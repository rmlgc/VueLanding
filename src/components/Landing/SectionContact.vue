<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from '@/i18n'

const { t } = useI18n()

const mailtoUrl = computed(() => {
	const subject = encodeURIComponent(t('contact.emailSubject'))
	const body = encodeURIComponent(t('contact.emailBody'))
	return `mailto:rommelgarcia4b@gmail.com?subject=${subject}&body=${body}`
})
</script>

<template>
	<section class="contact-section">
		<a :href="mailtoUrl" class="active contact-btn">
			<h2 class="text-h3">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{{ t('contact.title') }}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</h2>
		</a>
	</section>
</template>

<style scoped lang="scss">
.contact-section {
	text-align: center;
	flex: 1;
	padding: 2rem 0;
	display: flex;
	justify-content: center;
	align-items: center;
}

.contact-btn {
	padding: 0.5rem 1.5rem;
	border-radius: 8px;
	text-decoration: none;

	h2 {
		margin: 0;
		font-size: clamp(1.4rem, 3vw, 2rem);
	}
}
</style>