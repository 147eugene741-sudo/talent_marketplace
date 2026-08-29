# Data model — MVP

Общий словарь. Имена сущностей = имена таблиц/типов в API.

```text
Employee ──< ReviewCycle ──< SkillSignal
    │                              │
    │                              └──> Skill <── ExpertSkill <── ExpertProfile
    │                                                              │
    └── (may be) ExpertProfile                                     ├──< AvailabilitySlot
                                                                   └──< Booking >── Feedback
```

## Entities

### Skill
Канонический навык в таксономии сервиса.

| Field | Type | Notes |
|-------|------|--------|
| id | string | slug, e.g. `system-design` |
| name | string | display |
| category | string | `engineering` \| `leadership` \| `soft` \| … |

### Employee
Сотрудник-seeker (и потенциально expert).

| Field | Type | Notes |
|-------|------|--------|
| id | string | |
| name | string | synthetic |
| title | string | |
| department | string | |
| level | string | `junior`…`principal` |

### ReviewCycle
Один цикл оценки (синтетика «Q1 2026»).

| Field | Type | Notes |
|-------|------|--------|
| id | string | |
| employee_id | string | FK Employee |
| period | string | e.g. `2026-H1` |
| completed_at | date | |

### SkillSignal
Атомарный сигнал из ревью: оценка навыка и признак gap.

| Field | Type | Notes |
|-------|------|--------|
| id | string | |
| review_cycle_id | string | |
| employee_id | string | denormalized for queries |
| skill_id | string | |
| rating | float | 1–5 |
| expected_level | float | 1–5, «планка» для грейда |
| is_gap | bool | `rating < expected_level - ε` |
| priority | int | 1 = highest, from manager / rules |

**Связь с «настоящим» ревью-сервисом:** в проде это был бы read-model / anti-corruption layer над API оценок. В MVP — строки в JSON/CSV.

### ExpertProfile
Публичный профиль эксперта.

| Field | Type | Notes |
|-------|------|--------|
| id | string | |
| employee_id | string | FK |
| role_type | enum | `mentor` \| `consultant` \| `coach` |
| bio | string | |
| accepts_bookings | bool | false = тайм-аут |
| rating_avg | float | aggregate |
| sessions_completed | int | |

### ExpertSkill
| Field | Type | Notes |
|-------|------|--------|
| expert_id | string | |
| skill_id | string | |
| proficiency | float | 1–5 |
| is_primary | bool | темы, с которыми «можно прийти» |

### AvailabilitySlot
| Field | Type | Notes |
|-------|------|--------|
| id | string | |
| expert_id | string | |
| starts_at | datetime | UTC |
| ends_at | datetime | |
| status | enum | `open` \| `booked` \| `cancelled` |

### Booking
| Field | Type | Notes |
|-------|------|--------|
| id | string | |
| slot_id | string | |
| seeker_id | string | Employee |
| expert_id | string | |
| skill_id | string | gap, ради которого пришли |
| status | enum | `confirmed` \| `completed` \| `cancelled` \| `no_show` |
| created_at | datetime | |

### Feedback
| Field | Type | Notes |
|-------|------|--------|
| id | string | |
| booking_id | string | |
| rating | int | 1–5 |
| helped_with_skill | bool | |
| comment | string | |
| created_at | datetime | |

## Matching features (derived, не обязательно таблицы)

Для `Matcher` на запрос `(seeker_id, skill_id)` считаем per-expert:

- `skill_overlap` — proficiency эксперта по skill  
- `role_fit` — вес mentor/consultant/coach под тип запроса  
- `load_penalty` — доля занятых слотов на горизонте  
- `quality` — rating_avg, sessions_completed  
- `history_boost` — если были успешные feedback по тому же skill (в синтетике — из past bookings)

---

### PM take: data model как продукт

Продакт, который умеет читать ER-диаграмму, быстрее договаривается с инженерами: споры «что такое gap» решаются в поле `is_gap`, а не на третьей встрече.

Полезно уметь:

- отличить **entity** от **event** (Booking vs «клик по карточке»);  
- спросить: *какой user journey ломается, если убрать это поле?*  

Глубже: *Domain-Driven Design* distilled (Vernon) — хотя бы главы про Ubiquitous Language.
