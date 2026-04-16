---
name: [Skill Name, e.g., VSCO-Style Masonry Image Grid]
description: [1-2 sentences explaining what this skill does and when to use it]
---

# Context & Purpose
[Explain exactly the aesthetic or functional pattern this skill is trying to replicate. What problems does it solve? e.g., "Replicates the visually stunning, asymmetric masonry layout of the VSCO image feed..."]

# Core Mechanics & Rules
[List the strictly enforced rules for achieving this pattern. This should not be too long, but should cover the absolute non-negotiables.]
1. **Rule 1**: [e.g., Use CSS Grid with dense packing, avoiding uniform masonry libraries.]
2. **Rule 2**: [e.g., Images must enforce a border-radius of 4px and a subtle `box-shadow`.]
3. **Rule 3**: [e.g., Lazy loading must be implemented using lazy attributes.]

# Constraints & Anti-Patterns
[List things the AI must explicitly NOT do when implementing this skill.]
- **Do NOT**: [e.g., Do not use standard Flexbox wrap, it breaks the masonry aspect ratio.]
- **Do NOT**: [e.g., Do not hardcode image heights, rely on the intrinsic aspect ratio.]

# Implementation Examples
[Provide a sanitized code snippet (HTML/CSS, React, Angular) showing the "perfect" implementation of this pattern. It doesn't need to be the full file, just the isolated pattern.]

```html
<!-- Example Template Structure -->
<div class="vsco-masonry-grid">
  <div class="grid-item">
    <img loading="lazy" src="..." alt="..." />
  </div>
</div>
```

```css
/* Example CSS Structure */
.vsco-masonry-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  grid-auto-rows: 10px; /* Key mechanism for masonry */
  gap: 16px;
}
```

# Assets & References (Optional)
[List any external images, design tokens, or files located inside this `.agent/skills/skill-name/` directory that the agent should look at for further reference.]
