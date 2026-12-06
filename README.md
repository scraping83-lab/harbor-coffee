# harbor-coffee

Harbor Coffee is a small roastery in Halifax. This repository is the ordering page: a static site (`index.html`) where a customer adds blends to the cart and sees the total. No build step, no framework.

Twice this quarter a copy change or a small script edit broke the ordering page and nobody noticed until customers complained. The plan: real browser tests that click through the page on every pull request, with a screenshot and a trace whenever something fails.
