# 🎬 VidAI — AI Video Creation Platform

Создавайте вирусные видео с помощью ИИ. Клон платформы [revid.ai](https://www.revid.ai).

![VidAI](https://img.shields.io/badge/VidAI-AI%20Video-violet)
![React](https://img.shields.io/badge/React-18-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Supabase](https://img.shields.io/badge/Supabase-Backend-green)
![PWA](https://img.shields.io/badge/PWA-Ready-orange)

## ✨ Возможности

### 🎨 Интерфейс
- **18 страниц** с полным функционалом
- **Тёмная/светлая тема** с переключателем
- **Адаптивный дизайн** для всех устройств
- **PWA** — установка как приложение на телефон
- **Анимации** Framer Motion

### 🤖 AI функции
- **150+ инструментов** для создания видео
- **Генерация через Hugging Face API**
- **8 стилей** (реализм, аниме, кинематограф, LEGO, Minecraft и др.)
- **4 формата** (9:16, 16:9, 1:1, 4:5)
- **Редактор** с промптом, сценарием и таймлайном

### 📊 Управление
- **Аутентификация** через Supabase
- **Облачное хранилище** проектов
- **Экспорт проектов** в JSON
- **Автоматизации** публикации
- **Аналитика** с графиками

### 🎯 Дополнительно
- **Вирусный поиск** трендов
- **Шаблоны** видео
- **Блог** и документация
- **API** для разработчиков
- **Партнёрская программа**

## 🚀 Быстрый старт

### 1. Клонирование и установка

```bash
git clone https://github.com/suevalovdmitry-tech/kontent.git
cd kontent
npm install
```

### 2. Настройка Supabase

1. Создайте проект на [supabase.com](https://supabase.com)
2. Скопируйте `.env.example` в `.env`:
   ```bash
   cp .env.example .env
   ```
3. Заполните переменные:
   ```env
   VITE_SUPABASE_URL=https://ваш-проект.supabase.co
   VITE_SUPABASE_ANON_KEY=ваш-anon-ключ
   ```
4. Выполните SQL миграцию:
   - Откройте SQL Editor в Supabase Dashboard
   - Скопируйте содержимое `supabase/migrations/001_initial_schema.sql`
   - Выполните запрос

### 3. Создание PWA иконок

1. Откройте `public/generate-icons.html` в браузере
2. Скачайте `icon-192.png` и `icon-512.png`
3. Поместите их в папку `public/`

### 4. Запуск

```bash
npm run dev
```

Откройте `http://localhost:5173`

## 📱 Установка как PWA

### На компьютере (Chrome/Edge)
1. Откройте сайт в браузере
2. Нажмите иконку установки в адресной строке
3. Подтвердите установку

### На телефоне (Android)
1. Откройте сайт в Chrome
2. Нажмите меню (⋮) → "Добавить на главный экран"
3. Подтвердите

### На iPhone (Safari)
1. Откройте сайт в Safari
2. Нажмите "Поделиться" → "На экран «Домой»"
3. Подтвердите

## 🎨 Переключение темы

Нажмите иконку **☀️/🌙** в правом верхнем углу header для переключения между тёмной и светлой темой.

## 📤 Экспорт проектов

### Экспорт одного проекта
1. Откройте "Мои проекты"
2. Наведите на проект
3. Нажмите иконку **⬇️** (экспорт)
4. Файл `.json` будет скачан

### Экспорт всех проектов
1. Откройте "Мои проекты"
2. Нажмите кнопку **"Экспорт всех"**
3. Все проекты будут сохранены в один `.json` файл

## 📂 Структура проекта

```
vidai/
├── public/
│   ├── manifest.json          # PWA манифест
│   ├── sw.js                  # Service Worker
│   ├── icon-192.png          # PWA иконка 192x192
│   ├── icon-512.png          # PWA иконка 512x512
│   └── generate-icons.html   # Генератор иконок
├── src/
│   ├── components/
│   │   ├── Header.tsx        # Навигация + переключатель темы
│   │   ├── Footer.tsx        # Подвал
│   │   ├── Toast.tsx         # Уведомления
│   │   └── ProtectedRoute.tsx # Защита маршрутов
│   ├── contexts/
│   │   ├── AuthContext.tsx    # Аутентификация
│   │   └── ThemeContext.tsx   # Тема (dark/light)
│   ├── lib/
│   │   ├── supabase.ts       # Supabase клиент
│   │   └── types.ts          # TypeScript типы
│   ├── pages/
│   │   ├── HomePage.tsx      # Главная
│   │   ├── LoginPage.tsx     # Вход
│   │   ├── RegisterPage.tsx  # Регистрация
│   │   ├── CreatePage.tsx    # Создание видео
│   │   ├── ProjectsPage.tsx  # Мои проекты + экспорт
│   │   ├── SettingsPage.tsx  # Настройки API
│   │   ├── ToolsPage.tsx     # 150+ инструментов
│   │   ├── FeaturesPage.tsx  # Возможности
│   │   ├── ViralPage.tsx     # Вирусные видео
│   │   ├── ShowcasePage.tsx  # Кейсы
│   │   ├── PricingPage.tsx   # Тарифы
│   │   ├── AutomationsPage.tsx # Автоматизации
│   │   ├── AnalyticsPage.tsx # Аналитика
│   │   ├── TemplatesPage.tsx # Шаблоны
│   │   ├── AffiliatePage.tsx # Партнёрка
│   │   ├── BlogPage.tsx      # Блог
│   │   ├── ApiPage.tsx       # API документация
│   │   └── HelpPage.tsx      # Помощь
│   ├── App.tsx               # Роутинг
│   ├── main.tsx              # Точка входа
│   └── index.css             # Стили + темы
├── supabase/
│   └── migrations/
│       └── 001_initial_schema.sql  # SQL схема БД
├── .env.example              # Пример конфигурации
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
└── postcss.config.js
```

## 🛠 Технологии

- **Frontend:** React 18, TypeScript, Tailwind CSS
- **Backend:** Supabase (PostgreSQL, Auth, Storage)
- **AI:** Hugging Face API
- **Анимации:** Framer Motion
- **Иконки:** Lucide React
- **Роутинг:** React Router
- **Сборка:** Vite
- **PWA:** Service Worker + Manifest

## 📊 Статистика

| Метрика | Значение |
|---------|----------|
| Страниц | 18 |
| Компонентов | 4 |
| Контекстов | 2 (Auth, Theme) |
| Размер сборки | ~616 KB (gzip: ~172 KB) |
| CSS | ~35 KB (gzip: ~6 KB) |

## 🔐 Безопасность

- **Row Level Security** в Supabase
- **API ключи** хранятся в БД
- **JWT токены** для аутентификации
- **HTTPS** для всех запросов

## 📝 Лицензия

MIT

## 👨‍💻 Автор

Создано с ❤️ для демонстрации возможностей AI и современных веб-технологий.

---

**Готово к деплою!** 🚀
