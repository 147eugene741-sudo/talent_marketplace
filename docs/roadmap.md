# Roadmap (technical slices)

Не timeline в календарных днях — порядок **вертикальных срезов**, каждый даёт демо.

| Slice | Deliverable | Доказывает |
|-------|-------------|------------|
| **0 — Foundation** *(этот PR)* | PRD, ER, ADR, synthetic seed | Есть продуктная рамка и данные |
| **1 — API skeleton** | FastAPI + Postgres schema + load seed | Данные живут не в React-моках |
| **2 — Matcher v0** | `POST /match` + offline eval script | «ML/ranking под капотом» с метриками |
| **3 — Wire UI path** | Gaps → matches → book в существующем FE | E2E happy path на публичном URL |
| **4 — Feedback loop** | Feedback API + history_boost | Замкнутый learning signal |
| **5 — Hardening** | Auth demo users, Dockerfile, CI, README architecture | Похоже на сервис, а не на sandbox |

Каждый slice = отдельный PR + короткий апдейт в `docs/` если решение изменилось.

---

### PM take: roadmap как ставки, не как Gantt

Хороший продактовый roadmap отвечает: *какую неопределённость снимаем следующим куском?*  
Сначала «умеем ли матчить лучше random», потом «красивый кабинет эксперта».

Глубже: *Escaping the Build Trap* (Melissa Perri) — outcomes over output roadmap.
