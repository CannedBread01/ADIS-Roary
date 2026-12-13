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
