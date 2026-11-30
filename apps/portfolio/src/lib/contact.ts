const phone = '+33 7 52 90 24 27';
const phoneDigits = phone.replace(/\D/g, '');

export const contact = {
	name: 'Younes ABOUDRAR',
	displayName: 'Younes Aboudrar',
	signature: 'Y. Aboudrar',
	title: 'Élève ingénieur en génie électrique et systèmes numériques',
	email: 'younes@aboudrar.dev',
	phone,
	phoneHref: `tel:${phone.replaceAll(' ', '')}`,
	telegram: `https://t.me/+${phoneDigits}`,
	whatsapp: `https://wa.me/${phoneDigits}`,
	linkedin: 'younes-aboudrar',
	github: 'Younes-Aboudrar',
	location: 'Nancy, France',
	blog: 'https://blog.aboudrar.dev',
	wiki: 'https://abwiki.aboudrar.dev'
};
