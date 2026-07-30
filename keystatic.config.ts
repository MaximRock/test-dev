import { config, fields, collection, singleton } from '@keystatic/core';

export default config({
	storage: { kind: 'local' },
	collections: {
		services: collection({
			label: 'Услуги',
			slugField: 'title',
			path: 'src/content/services/*/',
			columns: ['title', 'size'],
			schema: {
				title: fields.slug({ name: { label: 'Название' } }),
				description: fields.text({ label: 'Описание', multiline: true }),
				icon: fields.text({ label: 'Эмодзи' }),
				size: fields.select({
					label: 'Размер карточки',
					options: [
						{ label: '1×1 — обычная', value: 'small' },
						{ label: '2×1 — широкая', value: 'wide' },
					],
					defaultValue: 'small',
				}),
				order: fields.integer({ label: 'Порядок' }),
			},
		}),

		pricing_dev: collection({
			label: 'Тарифы разработки',
			slugField: 'name',
			path: 'src/content/pricing-dev/*/',
			columns: ['name', 'price'],
			schema: {
				name: fields.slug({ name: { label: 'Название' } }),
				subtitle: fields.text({ label: 'Подзаголовок' }),
				price: fields.text({ label: 'Цена' }),
				features: fields.text({
					label: 'Пункты (по одному на строке)',
					multiline: true,
				}),
				is_recommended: fields.checkbox({
					label: 'Рекомендуемый?',
					defaultValue: false,
				}),
				cta_text: fields.text({ label: 'Текст кнопки' }),
				order: fields.integer({ label: 'Порядок' }),
			},
		}),

		pricing_deploy: collection({
			label: 'Тарифы деплоя',
			slugField: 'name',
			path: 'src/content/pricing-deploy/*/',
			columns: ['name'],
			schema: {
				name: fields.slug({ name: { label: 'Название' } }),
				subtitle: fields.text({ label: 'Подзаголовок' }),
				features: fields.text({
					label: 'Пункты (по одному на строке)',
					multiline: true,
				}),
				cta_text: fields.text({ label: 'Текст кнопки' }),
				order: fields.integer({ label: 'Порядок' }),
			},
		}),

		portfolio: collection({
			label: 'Портфолио',
			slugField: 'title',
			path: 'src/content/portfolio/*/',
			columns: ['title', 'category'],
			schema: {
				title: fields.slug({ name: { label: 'Название проекта' } }),
				category: fields.text({ label: 'Категория' }),
				description: fields.text({ label: 'Описание', multiline: true }),
				image: fields.image({
					label: 'Изображение',
					directory: 'public/images/portfolio',
				}),
				order: fields.integer({ label: 'Порядок' }),
			},
		}),
	},

	singletons: {
		hero: singleton({
			label: 'Hero',
			path: 'src/content/hero/',
			schema: {
				heading: fields.text({ label: 'Заголовок', multiline: true }),
				subtitle: fields.text({ label: 'Подзаголовок', multiline: true }),
				cta_primary: fields.text({ label: 'Текст кнопки 1' }),
				cta_primary_href: fields.text({ label: 'Ссылка кнопки 1' }),
				cta_secondary: fields.text({ label: 'Текст кнопки 2' }),
				cta_secondary_href: fields.text({ label: 'Ссылка кнопки 2' }),
			},
		}),

		superpower: singleton({
			label: 'Superpower',
			path: 'src/content/superpower/',
			schema: {
				section_subtitle: fields.text({ label: 'Подзаголовок секции' }),
				section_title: fields.text({ label: 'Заголовок секции' }),
				section_desc: fields.text({ label: 'Описание под заголовком', multiline: true }),
				ira_title: fields.text({ label: 'Заголовок карточки Иры' }),
				ira_desc: fields.text({ label: 'Описание Иры', multiline: true }),
				max_title: fields.text({ label: 'Заголовок карточки Макса' }),
				max_desc: fields.text({ label: 'Описание Макса', multiline: true }),
				summary: fields.text({ label: 'Итоговый текст', multiline: true }),
			},
		}),

		process: singleton({
			label: 'Process',
			path: 'src/content/process/',
			schema: {
				section_subtitle: fields.text({ label: 'Подзаголовок секции' }),
				section_title: fields.text({ label: 'Заголовок секции' }),
				intro: fields.text({ label: 'Текст-интро', multiline: true }),
				step1_title: fields.text({ label: 'Шаг 1 — название' }),
				step1_desc: fields.text({ label: 'Шаг 1 — описание', multiline: true }),
				step2_title: fields.text({ label: 'Шаг 2 — название' }),
				step2_desc: fields.text({ label: 'Шаг 2 — описание', multiline: true }),
				step3_title: fields.text({ label: 'Шаг 3 — название' }),
				step3_desc: fields.text({ label: 'Шаг 3 — описание', multiline: true }),
				step4_title: fields.text({ label: 'Шаг 4 — название' }),
				step4_desc: fields.text({ label: 'Шаг 4 — описание', multiline: true }),
				step5_title: fields.text({ label: 'Шаг 5 — название' }),
				step5_desc: fields.text({ label: 'Шаг 5 — описание', multiline: true }),
			},
		}),

		header: singleton({
			label: 'Header',
			path: 'src/content/header/',
			schema: {
				logo_text: fields.text({ label: 'Текст логотипа' }),
				cta_button_text: fields.text({ label: 'Текст кнопки CTA' }),
			},
		}),

		cta: singleton({
			label: 'CTA',
			path: 'src/content/cta/',
			schema: {
				heading: fields.text({ label: 'Заголовок' }),
				heading_accent: fields.text({ label: 'Акцентная часть заголовка' }),
				description: fields.text({ label: 'Описание', multiline: true }),
				button_text: fields.text({ label: 'Текст кнопки' }),
				name_placeholder: fields.text({ label: 'Плейсхолдер «Имя»' }),
				contact_placeholder: fields.text({ label: 'Плейсхолдер «Email/Telegram»' }),
				message_placeholder: fields.text({ label: 'Плейсхолдер «Сообщение»' }),
			},
		}),

		footer: singleton({
			label: 'Footer',
			path: 'src/content/footer/',
			schema: {
				tagline: fields.text({ label: 'Теглайн' }),
				copyright_text: fields.text({ label: 'Текст копирайта' }),
			},
		}),

		settings: singleton({
			label: 'Настройки',
			path: 'src/content/settings/',
			schema: {
				// Цвета светлой темы
				color_accent: fields.text({ label: 'Акцентный цвет (accent)' }),
				color_surface: fields.text({ label: 'Фон (surface)' }),
				color_surface_elevated: fields.text({ label: 'Фон карточек (surface-elevated)' }),
				color_text_primary: fields.text({ label: 'Основной текст (text-primary)' }),
				color_text_muted: fields.text({ label: 'Приглушённый текст (text-muted)' }),
				color_border: fields.text({ label: 'Рамки (border)' }),
				// Цвета тёмной темы
				dark_color_surface: fields.text({ label: '[Тёмная] Фон (surface)' }),
				dark_color_surface_elevated: fields.text({ label: '[Тёмная] Фон карточек' }),
				dark_color_text_primary: fields.text({ label: '[Тёмная] Основной текст' }),
				dark_color_text_muted: fields.text({ label: '[Тёмная] Приглушённый текст' }),
				dark_color_border: fields.text({ label: '[Тёмная] Рамки' }),
				// Контакты
				email: fields.text({ label: 'Email' }),
				telegram: fields.text({ label: 'Telegram (ссылка)' }),
				phone: fields.text({ label: 'Телефон' }),
				status_text: fields.text({ label: 'Текст статуса' }),
				vk: fields.text({ label: 'VK (ссылка)' }),
				whatsapp: fields.text({ label: 'WhatsApp (ссылка)' }),
				// Заголовки секций
				services_subtitle: fields.text({ label: 'Услуги — подзаголовок' }),
				services_title: fields.text({ label: 'Услуги — заголовок' }),
				portfolio_subtitle: fields.text({ label: 'Портфолио — подзаголовок' }),
				portfolio_title: fields.text({ label: 'Портфолио — заголовок' }),
				pricing_dev_subtitle: fields.text({ label: 'Прайсинг (dev) — подзаголовок' }),
				pricing_dev_title: fields.text({ label: 'Прайсинг (dev) — заголовок' }),
				pricing_deploy_subtitle: fields.text({ label: 'Прайсинг (deploy) — подзаголовок' }),
				pricing_deploy_title: fields.text({ label: 'Прайсинг (deploy) — заголовок' }),
				pricing_recommended_badge: fields.text({ label: 'Прайсинг — текст бейджа «Рекомендуем»' }),
			},
		}),
	},
});
