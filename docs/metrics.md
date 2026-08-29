# Metrics — MVP

## North star (продуктовая)

**Activation after review:** доля seeker’ов с ≥1 gap, которые создали booking по этому gap в рамках демо-сессии / тестового сценария.

На синтетике и демо считаем **скриптовый funnel**, не «боевую» аналитику:

```text
view_gaps → view_matches → open_expert → create_booking → submit_feedback
```

## Технические метрики matching (портфолио)

Считаем offline на `data/synthetic/` + скрипт оценки:

| Metric | Meaning |
|--------|---------|
| **Hit-rate@K** | В top-K есть эксперт с `is_primary` по целевому skill |
| **nDCG@K** | Учёт порядка (идеальный порядок = по proficiency × quality) |
| **vs random** | Lift относительно случайной перестановки экспертов |
| **vs keyword** | Lift относительно «skill_id ∈ expert skills» без весов |

Цели MVP (ориентиры, не SLA):

- Hit-rate@5 ≥ 0.8 на тестовых gap-запросах из генератора  
- Hit-rate@5 заметно выше random (ожидаем lift ≥ 2×)

## Guardrails

- Доля экспертов с `accepts_bookings=false` не должна «убивать» выдачу (показывать explanation).  
- Не рекомендовать эксперта без open slot на горизонте N дней (или помечать «нет слотов»).

## События (для будущего analytics)

Минимальный контракт, даже если сначала пишем в лог:

| event | props |
|-------|--------|
| `gaps_viewed` | employee_id, gap_count |
| `matches_shown` | employee_id, skill_id, expert_ids[] |
| `booking_created` | booking_id, skill_id, expert_id |
| `feedback_submitted` | booking_id, rating, helped_with_skill |

---

### PM take: метрики до фич

Сильный ход продакта — **сначала назвать, что измеряем**, потом спорить о UI. Иначе команда оптимизирует «красивость карточки», а не activation.

Различайте:

- **North star** — одна главная;  
- **Input metrics** — то, на что влияете напрямую (hit-rate, time-to-book);  
- **Guardrails** — что нельзя ломать (trust, load экспертов).

Глубже: *Inspired* (Marty Cagan), глава про outcomes vs outputs; статья «North Star Framework» (Amplitude).
