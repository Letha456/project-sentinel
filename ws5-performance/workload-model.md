# WS5 Workload model

**Author:** Sipho Sehlapelo
**System under test:** URG Web Store (OWASP Juice Shop 20.5.0), local copy only

## 1. What the client told us

| Input | Value |
|---|---|
| Visitors on launch day | 12,000 |
| Share in the peak hour (18:00-19:00) | 18% |
| Average session length | 5.5 minutes |
| Journey mix | Browse 60%, search 20%, add to basket 12%, checkout 8% |

## 2. How many people are in the shop at the same time?

1. Visitors in the peak hour: 12,000 x 0.18 = **2,160**
2. Visitors arriving per minute: 2,160 / 60 = **36**
3. People inside at once: 36 per minute x 5.5 minutes = **198, about 200**

Step 3 is Little's Law: people inside = arrival rate x time each one stays.
The result matches the 200 concurrent users in NFR-01 and NFR-02.

## 3. The load we test with

The project brief (NFR-01, NFR-02) says 200 concurrent users. The later assessment
instructions say 50, so **50 users is the main load test**.

50 is about 25% of the forecast peak. A pass at 50 does **not** prove the shop meets
NFR-01 or NFR-02 at 200 users. The stress test includes a 200-user stage to cover that gap.

| Journey | Share | 50 users | 200 users |
|---|---|---|---|
| Browse | 60% | 30 | 120 |
| Search | 20% | 10 | 40 |
| Add to basket | 12% | 6 | 24 |
| Checkout | 8% | 4 | 16 |

At 50 users, with one 5.5-minute session after another, expect about
50 / 5.5 = 9.1 sessions per minute (about 545 per hour).

**Think time:** 10 to 20 seconds between clicks. **Pacing:** each customer starts a new
session every 5.5 minutes, so faster answers do not create extra visitors.

## 4. Planned tests

| Test | Question it answers | Users | Compared with |
|---|---|---|---|
| Smoke | Does the script work? | 4, one per journey | - |
| Load | Is it fast enough at the required load? | 50 for 20 minutes | NFR-01 and NFR-02 limits |
| Stress | Where does it start to struggle? | 50, 100, 150, 200, 400, 6 minutes each | NFR-01 and NFR-02 at the 200 stage |
| Spike | Does it recover from a sudden rush? | 20 to 400 in 60 seconds, then back to 20 | NFR-04 |
| Soak | Does it get worse over time? | 120 (60% of 200) for 2 hours | NFR-03 |
| Bottleneck | What limits the shop? | 1 to 50 with no think time | - |

Load uses 50 because the assessment instructions require it. Spike and soak use the
brief's own numbers, so the results can be compared with NFR-03 and NFR-04 directly.

## 5. Assumptions and limits

- Shoppers arrive evenly through the peak hour. Real traffic is bumpier.
- All four journeys last about 5.5 minutes on average.
- Accounts are created before the test, so registration is not measured.
- JMeter and the shop run on the same laptop and compete for its CPU, so the numbers
  describe this setup, not URG's production servers.

## AI use

Claude drafted this document, the JMeter scripts, and the run and analysis scripts.
How I checked it: _(write what you checked yourself, for example redoing the sums in section 2)_
