---
name: update-works-projects
description: >
  Write project descriptions and create icons for the Zthunworks Projects page.
---

# Update works projects

Find the requested entry in `ZProjectKnown` in 
`packages/works-web/src/projects/project.mts` by its supplied ID or name. 
Keep edits to the description and icon, preserving the supplied ID, name, 
kind, and technology.

1. Use the repository URL in the method comment or `.source(...)` to read
   the root README. Use it to write one short, plain-language paragraph
   explaining what the project does and what it helps people do. Put it in
   `.description(...)`. Keep an existing description if it already meets
   that standard, unless the user asks for a rewrite.
2. Save one square PNG to
   `packages/works-web/public/images/project/<id>.png`. Reuse a suitable
   icon already at that path. Otherwise, generate one simple icon that
   reflects the project's purpose and is legible at avatar size. The png 
   should be 128 x 128 pixels wide.
