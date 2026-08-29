# ADR 0002: Matching / «ML» v0

- **Status:** Accepted  
- **Date:** 2026-08-29

## Context

В портфолио нужно «ML под капотом», но боевых логов сессий нет — только синтетика. Риск: накрутить нейросеть без метрик и получить невоспроизводимый демо-эффект.

## Decision

**Matching v0 = interpretable weighted ranking**, не deep model.

Интерфейс:

```text
match(seeker_id, skill_id, k=5) -> list[ScoredExpert]
```

Каждый кандидат-эксперт получает score:

```text
score = w1 * skill_overlap      # proficiency по skill_id (0 если нет)
      + w2 * primary_bonus      # 1 если ExpertSkill.is_primary
      + w3 * quality            # normalized rating_avg / sessions
      + w4 * role_fit           # эвристика под тип gap
      - w5 * load_penalty       # доля booked слотов
      + w6 * history_boost      # прошлый positive feedback по skill
```

Фильтры до ранжирования:

- `accepts_bookings = true`  
- есть skill overlap **или** (опционально) skill той же category с пониженным весом  
- предпочтительно ≥1 `open` slot на горизонте 14 дней  

**Explainability:** API возвращает `reasons[]` («primary skill», «high rating», «available slot Thu 15:00») — критично для trust и для защиты проекта.

**Offline eval:** скрипт на synthetic holdout → Hit-rate@K, сравнение с random и keyword baseline (см. metrics.md).

**Путь к v1 (не сейчас):** embeddings по bio+skills (sentence-transformers) + hybrid rank; или learning-to-rank, когда появятся логи `matches_shown` / `booking_created`.

## Consequences

- Честный narrative: «ранжирование на фичах + online-ready интерфейс».  
- Легко тестировать и объяснять на собесе.  
- Не блокируем UI: FE получает стабильный JSON-контракт.

## Alternatives considered

| Option | Rejected for v0 |
|--------|------------------|
| Fine-tuned LLM «посоветуй эксперта» | Дорого, плохо мерится, слабо для демо-надёжности |
| Only collaborative filtering | Холодный старт, мало синтетических «совместных» сессий |
| FE-only filter | Нет артефакта pipeline / eval |

---

### PM take: «ML в продукте»

Продакт в ML-фичах обычно отвечает не за выбор лосса, а за:

1. **Проблему и UX** (что видит пользователь, когда модель ошибается);  
2. **Метрику успеха и guardrails**;  
3. **Label / feedback loop** (у нас — `Feedback.helped_with_skill`).

Фраза «сначала baseline» — признак зрелости, не слабости. Глубже: *Trustworthy Online Controlled Experiments* (Kohavi et al.) — хотя бы идея metrics + A/B; для matching — статьи про **learning to rank** на пальцах.
