#!/usr/bin/env python3
"""Generate synthetic Internal Talent Marketplace datasets (review → skills → experts).

Deterministic seed for reproducible offline matching eval.
"""

from __future__ import annotations

import argparse
import json
import random
from datetime import datetime, timedelta, timezone
from pathlib import Path

SEED = 42

SKILLS = [
    {"id": "react", "name": "React", "category": "engineering"},
    {"id": "typescript", "name": "TypeScript", "category": "engineering"},
    {"id": "system-design", "name": "System Design", "category": "engineering"},
    {"id": "python", "name": "Python", "category": "engineering"},
    {"id": "data-analysis", "name": "Data Analysis", "category": "engineering"},
    {"id": "ml-basics", "name": "ML Basics", "category": "engineering"},
    {"id": "leadership", "name": "Leadership", "category": "leadership"},
    {"id": "mentoring", "name": "Mentoring", "category": "leadership"},
    {"id": "stakeholder-mgmt", "name": "Stakeholder Management", "category": "leadership"},
    {"id": "communication", "name": "Communication", "category": "soft"},
    {"id": "time-management", "name": "Time Management", "category": "soft"},
    {"id": "product-sense", "name": "Product Sense", "category": "product"},
]

FIRST = [
    "Анна", "Дмитрий", "Мария", "Игорь", "Елена", "Сергей", "Ольга", "Павел",
    "Наталья", "Алексей", "Ксения", "Никита", "Виктория", "Артём", "Юлия",
]
LAST = [
    "Смирнова", "Петров", "Иванова", "Козлов", "Соколова", "Морозов", "Новикова",
    "Волков", "Лебедева", "Фёдоров", "Егорова", "Павлов", "Семёнова", "Голубев",
]
TITLES = [
    "Frontend Developer", "Backend Developer", "Data Analyst", "ML Engineer",
    "Product Analyst", "Engineering Manager", "QA Engineer", "DevOps Engineer",
]
DEPTS = ["Platform", "Growth", "Infra", "HR Tech", "Core Banking", "Ads"]
LEVELS = ["junior", "middle", "senior", "staff", "principal"]
ROLE_TYPES = ["mentor", "consultant", "coach"]


def uid(prefix: str, n: int) -> str:
    return f"{prefix}_{n:04d}"


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--out", type=Path, default=Path("data/synthetic"))
    parser.add_argument("--employees", type=int, default=80)
    parser.add_argument("--experts", type=int, default=18)
    args = parser.parse_args()

    rng = random.Random(SEED)
    args.out.mkdir(parents=True, exist_ok=True)

    employees = []
    for i in range(1, args.employees + 1):
        employees.append(
            {
                "id": uid("emp", i),
                "name": f"{rng.choice(FIRST)} {rng.choice(LAST)}",
                "title": rng.choice(TITLES),
                "department": rng.choice(DEPTS),
                "level": rng.choices(LEVELS, weights=[2, 4, 3, 1, 1])[0],
            }
        )

    # Experts are a subset of employees with richer profiles
    expert_employees = rng.sample(employees, k=min(args.experts, len(employees)))
    experts = []
    expert_skills = []
    slots = []
    slot_n = 0
    now = datetime(2026, 8, 29, 9, 0, tzinfo=timezone.utc)

    for idx, emp in enumerate(expert_employees, start=1):
        expert_id = uid("exp", idx)
        primary_skills = rng.sample(SKILLS, k=rng.randint(2, 4))
        secondary = rng.sample(
            [s for s in SKILLS if s not in primary_skills],
            k=rng.randint(1, 3),
        )
        experts.append(
            {
                "id": expert_id,
                "employee_id": emp["id"],
                "role_type": rng.choice(ROLE_TYPES),
                "bio": (
                    f"Помогаю с {', '.join(s['name'] for s in primary_skills)}. "
                    f"Опыт в {emp['department']}."
                ),
                "accepts_bookings": rng.random() > 0.12,
                "rating_avg": round(rng.uniform(4.2, 4.95), 2),
                "sessions_completed": rng.randint(12, 160),
            }
        )
        for s in primary_skills:
            expert_skills.append(
                {
                    "expert_id": expert_id,
                    "skill_id": s["id"],
                    "proficiency": round(rng.uniform(4.0, 5.0), 2),
                    "is_primary": True,
                }
            )
        for s in secondary:
            expert_skills.append(
                {
                    "expert_id": expert_id,
                    "skill_id": s["id"],
                    "proficiency": round(rng.uniform(3.0, 4.2), 2),
                    "is_primary": False,
                }
            )

        # Availability over next 14 days
        if experts[-1]["accepts_bookings"]:
            for day in range(1, 15):
                if rng.random() < 0.45:
                    continue
                hour = rng.choice([10, 11, 14, 15, 16, 17])
                start = now + timedelta(days=day, hours=hour - 9)
                slot_n += 1
                status = "open" if rng.random() > 0.25 else "booked"
                slots.append(
                    {
                        "id": uid("slot", slot_n),
                        "expert_id": expert_id,
                        "starts_at": start.isoformat(),
                        "ends_at": (start + timedelta(minutes=45)).isoformat(),
                        "status": status,
                    }
                )

    # Review cycles + skill signals (gaps) for all employees
    review_cycles = []
    skill_signals = []
    sig_n = 0
    for i, emp in enumerate(employees, start=1):
        cycle_id = uid("rev", i)
        review_cycles.append(
            {
                "id": cycle_id,
                "employee_id": emp["id"],
                "period": "2026-H1",
                "completed_at": "2026-06-30",
            }
        )
        level_expected = {
            "junior": 2.5,
            "middle": 3.5,
            "senior": 4.0,
            "staff": 4.3,
            "principal": 4.5,
        }[emp["level"]]

        sampled = rng.sample(SKILLS, k=rng.randint(4, 7))
        gaps_made = 0
        for s in sampled:
            rating = round(rng.uniform(2.0, 5.0), 2)
            # Bias: ensure most people have 1–3 gaps
            if gaps_made < 2 and rng.random() < 0.55:
                rating = round(min(rating, level_expected - rng.uniform(0.4, 1.2)), 2)
            expected = round(level_expected + rng.uniform(-0.2, 0.3), 2)
            is_gap = rating < expected - 0.25
            if is_gap:
                gaps_made += 1
            sig_n += 1
            skill_signals.append(
                {
                    "id": uid("sig", sig_n),
                    "review_cycle_id": cycle_id,
                    "employee_id": emp["id"],
                    "skill_id": s["id"],
                    "rating": rating,
                    "expected_level": expected,
                    "is_gap": is_gap,
                    "priority": gaps_made if is_gap else 0,
                }
            )

        # Recompute priority 1..n among gaps
        gaps = [g for g in skill_signals if g["review_cycle_id"] == cycle_id and g["is_gap"]]
        gaps.sort(key=lambda g: g["rating"] - g["expected_level"])
        for p, g in enumerate(gaps, start=1):
            g["priority"] = p

    # Historical bookings + feedback (for history_boost feature)
    bookings = []
    feedback = []
    seekers = [e for e in employees if e not in expert_employees]
    open_or_booked = [s for s in slots if s["status"] == "booked"]
    for i, slot in enumerate(open_or_booked[:40], start=1):
        seeker = rng.choice(seekers)
        # skill: pick one primary skill of expert if possible
        primaries = [
            es["skill_id"]
            for es in expert_skills
            if es["expert_id"] == slot["expert_id"] and es["is_primary"]
        ]
        skill_id = rng.choice(primaries) if primaries else rng.choice(SKILLS)["id"]
        booking_id = uid("book", i)
        bookings.append(
            {
                "id": booking_id,
                "slot_id": slot["id"],
                "seeker_id": seeker["id"],
                "expert_id": slot["expert_id"],
                "skill_id": skill_id,
                "status": "completed",
                "created_at": (now - timedelta(days=rng.randint(20, 120))).isoformat(),
            }
        )
        feedback.append(
            {
                "id": uid("fb", i),
                "booking_id": booking_id,
                "rating": rng.randint(3, 5),
                "helped_with_skill": rng.random() > 0.25,
                "comment": "Синтетический отзыв по итогам сессии.",
                "created_at": (now - timedelta(days=rng.randint(5, 90))).isoformat(),
            }
        )

    # Holdout queries for offline eval: (employee with gap, skill_id)
    gap_rows = [s for s in skill_signals if s["is_gap"]]
    holdout = []
    for row in rng.sample(gap_rows, k=min(60, len(gap_rows))):
        # Relevance: experts who have this skill as primary
        relevant = sorted(
            {
                es["expert_id"]
                for es in expert_skills
                if es["skill_id"] == row["skill_id"] and es["is_primary"]
            }
        )
        if not relevant:
            relevant = sorted(
                {
                    es["expert_id"]
                    for es in expert_skills
                    if es["skill_id"] == row["skill_id"]
                }
            )
        holdout.append(
            {
                "employee_id": row["employee_id"],
                "skill_id": row["skill_id"],
                "relevant_expert_ids": relevant,
            }
        )

    payload = {
        "meta": {
            "seed": SEED,
            "generated_at": datetime.now(timezone.utc).isoformat(),
            "description": "Synthetic review→skills→experts dataset for Talent Marketplace MVP",
        },
        "skills": SKILLS,
        "employees": employees,
        "review_cycles": review_cycles,
        "skill_signals": skill_signals,
        "experts": experts,
        "expert_skills": expert_skills,
        "availability_slots": slots,
        "bookings": bookings,
        "feedback": feedback,
        "match_holdout_queries": holdout,
    }

    out_json = args.out / "marketplace_seed.json"
    out_json.write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8")

    # Compact summary for humans
    summary = {
        "employees": len(employees),
        "experts": len(experts),
        "skills": len(SKILLS),
        "skill_signals": len(skill_signals),
        "gaps": sum(1 for s in skill_signals if s["is_gap"]),
        "open_slots": sum(1 for s in slots if s["status"] == "open"),
        "completed_bookings": len(bookings),
        "holdout_queries": len(holdout),
        "file": str(out_json),
    }
    (args.out / "SUMMARY.json").write_text(json.dumps(summary, indent=2), encoding="utf-8")
    print(json.dumps(summary, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
