<script lang="ts">
	import { t } from '#lib/i18n/i18n.svelte.ts';
	import { contact } from '#lib/contact.ts';
	import SectionHeading from './SectionHeading.svelte';
	import ContactForm from './ContactForm.svelte';

	let { headingLevel = 2 }: { headingLevel?: 1 | 2 } = $props();
</script>

<section id="contact" class="pt-10">
	<SectionHeading {headingLevel} title={t().contact.heading} />

	<div class="max-w-3xl">
		<p class="mt-4 text-lg leading-relaxed text-ink-2">{t().contact.subheading}</p>
		<p class="mt-6">
			<a href={contact.phoneHref} class="nb-hand text-[1.9rem] leading-tight text-pen hover:text-redpen">{contact.phone}</a>
		</p>
		<div class="mt-7">
			<h2 class="nb-label mb-3">{t().contact.messaging}</h2>
			<div class="flex flex-wrap gap-4">
				<a href={contact.telegram} target="_blank" rel="noopener noreferrer" class="nb-cta nb-sketch bg-card">
					Telegram<span class="nb-arrow nb-arrow-out text-[0.8em]" aria-hidden="true"></span>
				</a>
				<a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" class="nb-cta nb-sketch bg-card">
					WhatsApp Business<span class="nb-arrow nb-arrow-out text-[0.8em]" aria-hidden="true"></span>
				</a>
			</div>
		</div>
		<ContactForm />
	</div>
</section>
