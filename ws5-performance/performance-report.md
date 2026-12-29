# WS5 Performance test report (D7.2)

**Tester:** Sipho Sehlapelo
**System under test:** URG Web Store (OWASP Juice Shop 20.5.0), running locally in Docker
**Tool:** Apache JMeter 5.6.3

## 1. The answer

**The store is fast enough for the launch-day forecast on my test setup.** At 200 users, the forecast peak, 95% of searches and listings took 14 ms or less, and no request failed. I found no breaking point up to 400 users with realistic shopping behaviour.

Two things need attention before launch:

1. **The whole store can be crashed (PERF-01).** 50 users requesting product reviews non-stop filled the server's memory in about 30 seconds. The store stayed offline until I restarted it.
2. **Memory grew slowly during the 2-hour soak,** from 280 to 321 MB. The growth was slowing, but 2 hours is too short to show that it stops.

| Requirement | Target | Result | Verdict |
|---|---|---|---|
| NFR-01 Search and listing at 200 users | p95 under 800 ms | 14 ms | **Met** |
| NFR-02 Login, basket and checkout at 200 users | p95 under 1,500 ms, errors under 1% | 56 ms, 0% | **Met** |
| NFR-03 2-hour soak at 60% of peak | Survives, no error spike, no memory growth trend | Survived, 0 errors, memory grew by 41 MB | **Partly met** |
| NFR-04 Spike from 20 to 400 users in 60 s | Search and listing back to NFR-01 levels within 5 minutes | Never went above 24 ms in any minute | **Met** |

p95 means that 95 out of 100 requests were at least this fast. I use it instead of the average because an average hides slow requests.

These results describe the store on my laptop. They do not prove that URG's production servers will be this fast (see section 7).

## 2. How I chose the load

| Step | Sum | Result |
|---|---|---|
| Visitors in the peak hour | 12,000 x 18% | 2,160 |
| Arrivals per minute | 2,160 / 60 | 36 |
| Users in the store at once | 36 x 5.5 minutes | 198, about **200** |

The brief sets its targets at 200 users, but the assessment instructions ask for 50. I used **50 users for the load test**, and the brief's own numbers for the stress, spike and soak tests.

Users were split by the client's journey mix: browse 60%, search 20%, add to basket 12%, checkout 8%. They waited 10 to 20 seconds between clicks and started a new session every 5.5 minutes. The full workings are in [workload-model.md](workload-model.md).

## 3. What I ran

| Test | Users | Requests | Failed | Evidence |
|---|---|---|---|---|
| Load | 50 for 20 minutes | 3,755 | 0 | [summary](results/load/summary.md) |
| Stress | 50, 100, 150, 200, 400, 6 minutes each | 18,956 | 0 | [summary](results/stress/summary.md) |
| Spike | 20 to 400 in 60 seconds, then back to 20 | 4,552 | 0 | [summary](results/spike/summary.md) |
| Soak | 120 for 2 hours | 55,705 | 0 | [summary](results/soak/summary.md) |
| Bottleneck | 1 to 50 with no pauses, run twice | See section 5 | See section 5 | [run 1](results/bottleneck-run1/summary.md), [run 2](results/bottleneck/summary.md) |

The script checks the content of every response, so a fast but wrong answer counts as a failure.

## 4. Results

### Load and stress

| Test | Users | Requests per second | Search and listing p95 | Login, basket and checkout p95 | Errors | Store CPU |
|---|---|---|---|---|---|---|
| Load | 50 | 3.1 | 27 ms | 142 ms | 0% | 5-10% |
| Stress | 100 | 6.1 | 14 ms | 49 ms | 0% | 8% |
| Stress | 150 | 9.1 | 14 ms | 59 ms | 0% | 10% |
| Stress | **200** | 12.1 | **14 ms** | **56 ms** | **0%** | 13% |
| Stress | 400 | 24.2 | 16 ms | 59 ms | 0% | 25% |

100% CPU means one processor core is fully busy.

Response times stayed almost flat from 100 to 400 users, because the store still had plenty of spare capacity. The load test at 50 users was slower than the bigger stages. More users cannot make a server faster, so something else on the laptop probably took up processing time. I did not confirm what it was. I left the 50-user stage of the stress test (p95 of 68 ms and 142 ms) out of this table, because it probably ran on battery power, before I plugged in the charger.

### Spike

| Period | Users | Search and listing p95, per minute | Store CPU |
|---|---|---|---|
| Before the rush | 20 | 14-17 ms | 2-3% |
| During the rush | Up to 400 | 16-24 ms | 17-28% |
| After the rush | 20 | 15-19 ms | 2-3% |

The store never went over the 800 ms limit, so there was nothing to recover from. Only 4 orders were placed, because most of the crowd left before reaching checkout. For checkout at 400 users, the stress test is better evidence: 31 orders, all successful, with a p95 of 90 ms.

### Soak

| Minutes | Search and listing p95 | Login, basket and checkout p95 | Errors | Store memory | Store CPU |
|---|---|---|---|---|---|
| 0-10 | 15 ms | 99 ms | 0% | 280 MB | 9% |
| 30-40 | 15 ms | 61 ms | 0% | 298 MB | 9% |
| 60-70 | 15 ms | 62 ms | 0% | 309 MB | 9% |
| 90-100 | 14 ms | 55 ms | 0% | 316 MB | 9% |
| 110-120 | 14 ms | 69 ms | 0% | 320 MB | 9% |

Speed did not get worse over 2 hours. Memory grew by about 20 MB per hour, and more slowly near the end. This could be a small leak, or the store keeping data about new orders and logins. I did not test which one it is.

**This was my second full soak.** The first had 73 failed requests out of 54,919, all in one burst. The Windows event log shows that my laptop went to sleep from 06:06:27 to 06:07:50, at the same moment. I fixed the power settings and ran the test again. The first run is kept as evidence: [summary](results/soak-run1-interrupted/summary.md), [Windows events](results/soak-run1-interrupted/windows-events.txt).

## 5. What limits the store

The stress test did not find a limit, so I removed the pauses between clicks and pushed one page at a time.

**Idea 1: product search is limited by one processor core.** If so, adding users should not increase the requests per second.

| Product list, no pauses | Requests per second (run 1 / run 2) | p95 (run 1 / run 2) | Store CPU |
|---|---|---|---|
| 1 user | 89 / 89 | 15 / 15 ms | 96-97% |
| 10 users | 87 / 88 | 142 / 142 ms | 100-101% |
| 50 users | 82 / 83 | 725 / 709 ms | 103% |

**Confirmed.** One user was enough to fill the core. 50 times more users gave no extra throughput, only a longer queue.

**Idea 2: the long product list is the slow part.** If so, asking for one product should be much faster.

**Not confirmed.** One product gave 89 and 92 requests per second, only about 10% more. The time goes into the search itself, not into sending the list.

**Idea 3: the whole server is slow.** If so, a different page should have the same limit.

**Not confirmed.** The reviews page handled about 170 to 230 requests per second before it crashed. The limit belongs to product search.

**Is this a launch risk?** Not at the forecast load. At 200 users, the store needed about 6 product lists and searches per second, and the limit is about 82.

## 6. Defect found

### PERF-01: Non-stop requests to product reviews crash the whole store

- **Jira:** _(add the link)_
- **Severity:** Critical. Nobody can use the store until someone restarts it.
- **Priority:** Medium. It took about 170 to 230 requests per second, and the forecast peak needs about 12. An attacker could still do it on purpose.
- **Steps:** Start a fresh store. Run `node run.mjs bottleneck`. Watch the last stage, `reviews-50-users`.
- **Expected:** The store slows down or refuses extra requests, but stays online.
- **Actual:** Memory rose from about 680 MB to 2,480 MB in under 30 seconds, and the store crashed.

| Run | Successful requests before the crash | Failed requests | Highest memory |
|---|---|---|---|
| 1 | 4,938 | 751 | 2,496 MB |
| 2 | 4,936 | 509 | 2,482 MB |

**Proof of the cause:** the store's log from run 2 ends with `JavaScript heap out of memory`, and Docker recorded exit code 139 at 11:58:37, during the test. Evidence: [crash log](results/bottleneck/crash-log.txt), [Docker record](results/bottleneck/crash-inspect.txt).

The soak test made about 24,700 requests to the same page over 2 hours without a crash. This suggests that the rate of requests causes the crash, not the total number.

## 7. How far to trust these results

- **One laptop did everything.** JMeter and the store shared an Intel Core Ultra 7 355 with 15 GB of memory. There was no internet delay.
- **JMeter does not open a browser.** The times cover the server's answers, not images or how fast a page draws.
- **Checkout has few samples.** The load test placed 12 orders, and the 200-user stage placed 15. The soak placed 216, with a p95 of 85 ms.
- **CPU and memory come from the store's own `/metrics` page,** read every 5 seconds.
- **I stopped at 400 users** with realistic behaviour. The point where real shoppers would slow the store down is still unknown.
- **I discarded one load run,** because the laptop went to sleep during it.

## 8. Recommendations

| # | Action | Why | When |
|---|---|---|---|
| 1 | Limit how many requests one visitor can send, starting with product reviews | Reduces the risk of PERF-01 | Before launch |
| 2 | Restart the store automatically if it crashes, and alert someone | A crash now means the store stays offline | Before launch |
| 3 | Find out why reviews use so much memory | Fixes the cause of PERF-01 | Before launch if possible |
| 4 | Repeat the 200-user and spike tests on servers like production | My laptop is not the real environment | Before launch |
| 5 | Run a soak of 8 hours or more | Shows whether memory growth stops | Before launch |
| 6 | Make product search faster | It is the first limit the store would reach as it grows | After launch |

**Performance alone is not a reason to delay the launch, if actions 1 and 2 are done first.**

## 9. How to repeat the tests

Follow [README.md](README.md). Each test is one command, for example `node run.mjs load`.

## AI use

Claude assisted with the test scripts and debugging any issues i may have faced, static analysis and grammatic structure as well good coding standars. Helped structure this report from my results. I ran the tests on my own laptop and collected the evidence.


