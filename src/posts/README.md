# Write-ups

Each `.md` file in this folder becomes a post on the site (at `#writing-<file name>`).
Add one on GitHub with **Add file → Create new file**, name it e.g. `why-reward.md`, commit,
and the site redeploys in about a minute.

Start the file with this header, then write in normal Markdown:

```
---
title: Why reward? The brain's teaching signal
date: 2027-01-05
summary: One or two sentences shown on the card.
tags: Reinforcement learning, Neuroscience
series: learning-by-reward
---

Your text here. **Bold**, *italic*, lists, `code`, links and images all work.
Images: put them in public/images/ and write ![caption](images/file.png).
```

Add `draft: true` to the header to keep a post hidden while you work on it.
Files whose name starts with `_` are ignored (see `_example.md`).
