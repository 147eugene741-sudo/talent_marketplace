# ADR 0001: Stack & public deploy

- **Status:** Accepted  
- **Date:** 2026-08-29

## Context

Нужен публичный демо-стенд и техническая глубина в портфолио (API, данные, matching). UI-прототип уже на Vite + React. Данные ревью — синтетика.

## Decision

| Layer | Choice | Why |
|-------|--------|-----|
| Frontend | Vite + React (существующий прототип) | Не переписывать витрину; подключаем API |
| Backend | **Python FastAPI** | Удобно для ranking/ML, типизация, OpenAPI из коробки |
| DB | **PostgreSQL** (Supabase или Neon free) | Реляционная модель хорошо ложится на ER; публичный хостинг |
| Matching | Python package `matcher` внутри backend | Один деплой API+logic; позже вынести сервис |
| Auth (MVP) | Demo users + simple token / magic pick user | Без корпоративного SSO; явный disclaimer |
| Frontend host | Vercel / Cloudflare Pages | Простой статический/SPA деплой |
| Backend host | Fly.io / Railway | Контейнер FastAPI + связь с managed Postgres |
| IaC (later) | Dockerfile + GitHub Actions deploy | Воспроизводимость |

Локально для разработки допустим SQLite/Postgres в Docker — тот же SQLAlchemy/schema.

## Consequences

- Два деплоя (FE/BE) и CORS — нужно заложить в конфиг.  
- Python в портфолио усиливает «техглубину» рядом с React-витриной.  
- Не берём монолит Next.js full-stack сейчас: хотим явно разделить API и matching как инженерный артефакт.

## Alternatives considered

| Option | Rejected because |
|--------|------------------|
| Next.js full-stack | Меньше акцента на отдельном matching/ML pipeline |
| Firebase only | Слабее выглядит data model + SQL для защиты/учёбы |
| Чистый mock в FE | Не закрывает цель «технический бэкграунд» |

---

### PM take: ADR

**Architecture Decision Record** — короткий файл «контекст → решение → следствия». Продакту ADR полезен, чтобы:

- не переоткрывать закрытый спор («а давайте на Firebase»);  
- видеть cost решений (два хостинга = два счета/секрета);  
- говорить с инженерами на их языке без микроменеджмента кода.

Глубже: [ADR GitHub org](https://adr.github.io/), формат Nygard.
