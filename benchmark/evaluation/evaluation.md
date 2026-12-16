## Frontend Performance evaluation 
#### Performance with cached assets & service worker
- First Contentful Paint: 0.5s
- Total Blocking Time: 0ms
- Speed Index: 0.5s
- Largest Contentful Paint: 0.5s
- Cumulative Layout Shift: 0.001

#### Performance with cached assets & service worker disabled 
- First Contentful Paint: 0.6s
- Total Blocking Time: 0ms
- Speed Index: 0.6s
- Largest Contentful Paint: 0.6s
- Cumulative Layout Shift: 0.004
#### Interpretation 
- the metrics are relatively low and are likely due to the webpage being rather light regarding assets (such as picture). The webpage is mostly just text and leading to the low load times.

# Backend Performance evaluation 
- Benchmarks have a setup and cleanup phase where (when appropriate) user accounts are created and deleted  to ensure that accounts and roars don't accumulate between benchmark runs
- for each benchmark run x iterations are performed where each iteration performs 10 relevant actions (requesting posts, posting, creating account (depending on benchmark scenario))
- In the Doom Scrolling scenario, the maximum response time increase very rapidly, while the remaining metrics remain relatively stable and only grow slowly
- In the Live Ticker scenario the maximum, 90 & 95 percentile response time grow together in a nearly linear fashion. The average and median response time grows slower, but together
- In the Shout Out scenario, the maximum, 90 & 95 percentile response times grow together and the 90 and 95 percentile are nearly identical. the average repose time grows slower, however the median response time remains constant.

![Response Time Metrics for DoomScroll](DoomScrolling.png)
![Response Time Metrics for DoomScroll](LiveTicker.png)
![Response Time Metrics for DoomScroll](ShoutOut.png)

# REST API (Task 3e)

## Frontend Performance evaluation (REST API)

#### Performance with cached assets & service worker
- First Contentful Paint: 0.2s
- Total Blocking Time: 0ms
- Speed Index: 0.3s
- Largest Contentful Paint: 0.3s
- Cumulative Layout Shift: 0.631

#### Performance with cached assets & service worker disabled
- First Contentful Paint: 0.6s
- Total Blocking Time: 0ms
- Speed Index: 0.6s
- Largest Contentful Paint: 0.6s
- Cumulative Layout Shift: 0.631

#### Comparison (server-side rendering → REST API)
| Metric | with SW | without SW |
|---|---|---|
| First Contentful Paint | 0.5s → 0.2s | 0.6s → 0.6s |
| Speed Index | 0.5s → 0.3s | 0.6s → 0.6s |
| Largest Contentful Paint | 0.5s → 0.3s | 0.6s → 0.6s |
| Total Blocking Time | 0ms → 0ms | 0ms → 0ms |
| Cumulative Layout Shift | 0.001 → 0.631 | 0.004 → 0.631 |

## Backend Performance evaluation (REST API)
The k6 scenarios now call `GET /api/posts` and `POST /api/posts` (JSON body via `JSON.stringify`, `Content-Type: application/json`, expected status 201). All runs passed 100% of their checks with 0 failed requests. ShoutOut only registers/logs in users and is not affected by the API change. Results: `ApiDoomScroll-*.json`, `ApiLiveTicker-*.json`.

#### DoomScroll (response time in ms)
| VUs | avg | med | p95 | max |
|---|---|---|---|---|
| 10 | 77 | 60 | 160 | 201 |
| 20 | 103 | 81 | 223 | 394 |
| 30 | 122 | 83 | 376 | 572 |
| 40 | 153 | 100 | 542 | 815 |
| 50 | 178 | 121 | 648 | 963 |
| 100 | 289 | 189 | 1116 | 1488 |
| 150 | 430 | 271 | 1441 | 3733 |
| 200 | 596 | 358 | 2347 | 5541 |
| 300 | 1079 | 575 | 3621 | 14215 |

#### LiveTicker (response time in ms)
| VUs | avg | med | p95 | max |
|---|---|---|---|---|
| 10 | 93 | 81 | 194 | 284 |
| 20 | 116 | 91 | 305 | 481 |
| 30 | 168 | 128 | 423 | 544 |
| 40 | 187 | 146 | 506 | 613 |
| 50 | 219 | 165 | 616 | 897 |
| 100 | 511 | 333 | 1443 | 2001 |
| 150 | 1119 | 907 | 2714 | 3893 |
| 200 | 1824 | 1510 | 4779 | 6140 |
| 300 | 4349 | 3993 | 9437 | 11106 |

#### Comparison with the previous run (avg / med in ms, before → REST API)
Only the runs with 100+ VUs are directly comparable, the previous DoomScroll runs with 10–50 VUs used a different configuration (1200 requests per run).

| VUs | DoomScroll avg | DoomScroll med | LiveTicker avg | LiveTicker med |
|---|---|---|---|---|
| 100 | 468 → 289 | 306 → 189 | 1240 → 511 | 916 → 333 |
| 150 | 529 → 430 | 388 → 271 | 2888 → 1119 | 2037 → 907 |
| 200 | 854 → 596 | 614 → 358 | 5765 → 1824 | 4963 → 1510 |
| 300 | 2128 → 1079 | 1177 → 575 | 8230 → 4349 | 6510 → 3993 |

## Findings

**Frontend:**
- Initial render times stayed the same without sw (FCP, LCP and Speed Index 0.6s  each) and improved with the sw (FCP 0.5s->0.2s, LCP 0.5s -> 0.3s, Speed Index 0.5s -> 0.3s)
- the reason is probably that the HTML shell is now smaller and the JSON request to `/api/posts` is quite fast
- However the Cumulative Layout Shift got much worse (0.001->0.631 with sw, 0.004->0.631 without)
- we suspect the reason for that is that the feed container is empty at first and only gets filled by JavaScript after the fetch, which pushes the rest of the page down

**Backend:**
- The REST API performs better than before. The Response times were lower (e.g. 300 VUs DoomScroll avg 2128->1079ms and LiveTicker avg 8230->4349 ms) 
- The server no longer renders HTML and only returns JSON, which likely contributes to the improved response times.
