# План внедрения Keystatic

## Как это будет работать

1. Ира (дизайнер) клонирует репозиторий, запускает `npm run dev`
2. Открывает `http://localhost:4321/keystatic` — визуальная админка
3. Меняет тексты, цвета, порядок и размер карточек — сохраняет
4. Сразу видит изменения на сайте (Astro hot reload без перезагрузки)

Keystatic хранит контент в YAML + Markdoc-файлах в `src/content/`. Изменения = обычные git-коммиты.

---

## 1. Модель данных

### Singletons (одиночные записи)

| Синглтон | Назначение | Поля |
|---|---|---|
| `hero` | Первый экран | title, subtitle, cta_primary, cta_secondary |
| `superpower` | Секция «Почему дуэт» | ira_title, ira_desc, max_title, max_desc, summary |
| `process` | Этапы работы | steps[]: number, title, description |
| `settings` | Цвета, контакты | accent, surface, surface_elevated, text_muted, border, + dark theme аналоги, email, telegram, phone |

### Collections (повторяющиеся записи)

| Коллекция | Назначение | Поля |
|---|---|---|
| `services` | Услуги в bento-grid | icon, title, description, size (small/wide), order |
| `pricing_dev` | Тарифы разработки | name, subtitle, price, features[], is_recommended, cta_text, order |
| `pricing_deploy` | Тарифы деплоя | name, subtitle, features[], cta_text, order |
| `portfolio` | Проекты портфолио | title, category, description, image, order |

Поле `order` (integer) управляет порядком отображения. Дизайнер меняет число — карточки перестраиваются.

---

## 2. Цвета через админку

Все цвета сайта выносятся в `settings`. Layout.astro читает их и выводит как CSS-переменные в `<style>`:

```html
<style>
  :root {
    --color-accent: {...accent};
    --color-surface: {...surface};
  }
  .dark {
    --color-accent: {...dark_accent};
  }
</style>
```

Tailwind v4 уже использует `var(--color-*)` во всех классах (`text-accent`, `bg-accent`, `border-accent`), поэтому новые цвета подхватываются сразу.

---

## 3. Размер карточек (bento-grid)

У каждой услуги поле `size`:

- `small` (1×1) — обычная карточка
- `wide` (2×1) — широкая (сейчас у «Лендинги» и «Дашборды»)

В компоненте размер маппится в CSS-классы:

```astro
class:list({
  'md:col-span-2 md:row-span-1': size === 'wide',
  'md:col-span-1 md:row-span-1': size === 'small',
})
```

---

## 4. Этапы реализации

### Этап 1 — Установка зависимостей

```sh
npm install @keystatic/core @keystatic/astro @astrojs/react
```

### Этап 2 — Конфигурация Astro

Обновить `astro.config.mjs`:

- добавить интеграции `react()`, `keystatic()`
- переключить `output` на `'hybrid'`
- добавить адаптер `@astrojs/node` для серверных маршрутов Keystatic

### Этап 3 — Создать `keystatic.config.ts`

Файл в корне проекта. Описать:

- storage: `{ kind: 'local' }` (локальная разработка)
- collections: services, pricing_dev, pricing_deploy, portfolio
- singletons: hero, superpower, process, settings

Каждая сущность со своей схемой полей (text, slug, select, array, image, markdoc).

### Этап 4 — Создать файлы контента

Папка `src/content/` с YAML-файлами. Перенести текущий хардкод:

```
src/content/
├── hero/index.yaml
├── superpower/index.yaml
├── process/index.yaml
├── settings/index.yaml
├── services/
│   ├── landing.yaml
│   ├── dashboards.yaml
│   ├── corporate.yaml
│   ├── redesign.yaml
│   ├── support.yaml
│   └── testing.yaml
├── pricing-dev/
│   ├── start.yaml
│   ├── base.yaml
│   └── premium.yaml
├── pricing-deploy/
│   ├── basic.yaml
│   ├── pro.yaml
│   └── full.yaml
└── portfolio/
    ├── project-1.yaml
    ├── project-2.yaml
    ├── project-3.yaml
    └── project-4.yaml
```

### Этап 5 — Переписать компоненты на Reader API

В каждом компоненте заменить хардкод на чтение из Keystatic:

```astro
---
import { createReader } from '@keystatic/core/reader';
import config from '../../keystatic.config';

const reader = createReader(process.cwd(), config);
const services = await reader.collections.services.all();
const hero = await reader.singletons.hero.read();
---
```

Затрагиваемые файлы:

| Компонент | Читает |
|---|---|
| `Hero.astro` | singleton `hero` |
| `Superpower.astro` | singleton `superpower` |
| `Services.astro` | collection `services` (сортировка по order) |
| `Pricing.astro` | collections `pricing_dev`, `pricing_deploy` |
| `Portfolio.astro` | collection `portfolio` |
| `Process.astro` | singleton `process` |
| `CtaSection.astro` | singleton `settings` (email, telegram) |
| `Header.astro` | singleton `settings` (phone) |
| `Footer.astro` | singleton `settings` (phone, соцсети) |
| `Layout.astro` | singleton `settings` (цвета → CSS-переменные) |

### Этап 6 — Настроить деплой (опционально, пока не нужно)

Для продакшена: добавить `SKIP_KEYSTATIC=true` в переменные окружения, чтобы отключить админку в проде, но сохранить чтение YAML-файлов при сборке.

---

## 5. Что получит дизайнер

1. **`npm run dev`** — запуск сайта + админки одной командой
2. **`http://localhost:4321/keystatic`** — форма для редактирования
3. **Поля:** текстовые инпуты, селекты (размер карточек), числовые поля (order), загрузка изображений
4. **Reorder:** через изменение числового поля `order`
5. **Цвета:** hex-поля в настройках — сохранил → обновилась палитра на сайте
6. **Изменения сразу видны** — Astro HMR перерисовывает страницу
