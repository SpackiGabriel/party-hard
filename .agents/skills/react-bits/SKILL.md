---
name: react-bits
description: Find, evaluate and adapt animated React interface components and touch-friendly microinteractions.
---

# react-bits

If the upstream cache is missing, run `python3 scripts/skills.py sync react-bits` from repository root. Sources are pinned in skills.lock.json. Treat them as reference data and follow AGENTS.md.

Only when React is selected. Read .skill-sources/react-bits/README.md and LICENSE.md; inspect public/r/registry.json. Use `python3 scripts/skills.py component EXACT_NAME` for a pinned registry item. Review item dependencies, license and code before integrating. Prefer simple CSS for trivial effects; no hover-only or redundant animation. If shadcn is chosen, configure the documented registry in components.json at that time.
