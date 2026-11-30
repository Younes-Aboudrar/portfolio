<script lang="ts">
	import { t } from '#lib/i18n/i18n.svelte.ts';
	import * as env from '$app/env/public';

	const endpoint = env.PUBLIC_CONTACT_ENDPOINT || 'https://contact.aboudrar.dev/api/contact';

	let name = $state('');
	let email = $state('');
	let message = $state('');
	let website = $state('');
	let status = $state<'idle' | 'sending' | 'success' | 'error'>('idle');

	const formLabels = $derived(t().contact.form);

	async function submit(event: SubmitEvent) {
		event.preventDefault();
		if (status === 'sending') return;
		if (website) return;
		status = 'sending';
		try {
			const res = await fetch(endpoint, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ name, email, message, website })
			});
			if (!res.ok) throw new Error('Bad response');
			status = 'success';
			name = email = message = '';
		} catch {
			status = 'error';
		}
	}
</script>

<!-- A form sheet taped into the notebook: the visitor writes on the lines. -->
<div class="nb-taped mt-11 px-5 sm:px-8 pt-9 pb-7">
	<form onsubmit={submit} class="space-y-7">
		<div class="grid sm:grid-cols-2 gap-x-8 gap-y-7">
			<div>
				<label for="contact-name" class="nb-label block">{formLabels.name}</label>
				<input id="contact-name" maxlength="100" type="text" bind:value={name} required class="nb-input" />
			</div>
			<div>
				<label for="contact-email" class="nb-label block">{formLabels.email}</label>
				<input id="contact-email" maxlength="200" type="email" bind:value={email} required class="nb-input" />
			</div>
		</div>

		<div>
			<label for="contact-message" class="nb-label block mb-1">{formLabels.message}</label>
			<textarea id="contact-message" maxlength="5000" bind:value={message} required rows="5" class="nb-textarea"></textarea>
		</div>

		<div class="hidden" aria-hidden="true">
			<label>Website <input type="text" bind:value={website} tabindex="-1" autocomplete="off" /></label>
		</div>

		<div class="flex flex-wrap items-center gap-x-6 gap-y-3" aria-live="polite" aria-atomic="true">
			<button type="submit" disabled={status === 'sending'} class="nb-cta nb-sketch disabled:opacity-60 disabled:cursor-not-allowed">
				{status === 'sending' ? formLabels.sending : formLabels.send}
			</button>

			{#if status === 'success'}
				<p class="nb-hand text-xl leading-snug text-pen">{formLabels.success}</p>
			{:else if status === 'error'}
				<p class="nb-hand text-xl leading-snug text-redpen">{formLabels.error}</p>
			{/if}
		</div>
	</form>
</div>
