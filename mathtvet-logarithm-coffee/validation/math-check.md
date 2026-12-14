# Math check (coffee model, hypothetical values)

Model: T(t) = 24 + 56 × (1/2)^(t/10), t ≥ 0 (minutes). T in °C.
Assumptions: room 24 °C, start 80 °C, excess temperature halves every 10 min. Illustrative only; not measured coffee data.

| Check | Working | Result |
|---|---|---|
| T(0) | 24 + 56 × 1 | 80 ✓ |
| T(10) | 24 + 56 × 1/2 | 52 ✓ |
| T(20) | 24 + 56 × 1/4 | 38 ✓ |
| T(30) | 24 + 56 × 1/8 | 31 ✓ |
| Excess temperature | 56 → 28 → 14 → 7 | halves each 10 min ✓ |
| Solve T(t) = 38 | 14 = 56(1/2)^(t/10) → 1/4 = (1/2)^(t/10) | t/10 = 2 ✓ |
| Logarithm form | t = 10 × ln(1/4) / ln(1/2) | 10 × 2 = 20 min ✓ |
| Solve T(t) = 31 (for check) | 7 = 56(1/2)^(t/10) → 1/8 | t = 30 min ✓ |
| T(30) in Section 08 | 24 + 56/8 = 24 + 7 | 31 °C ✓ (distractor A = 19 °C is wrong) |

Domain: 24 < 38 ≤ 80, so a finite positive t exists. Targets ≤ 24 °C are never reached (asymptotic). Targets > 80 °C fall outside the cooling domain.
Automated check: validate_project.py reports "Coffee model numeric check: 20 min" (PASS).
