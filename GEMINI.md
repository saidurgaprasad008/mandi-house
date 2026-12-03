# Mandi House — AI Coding Instructions

Read these files before making implementation changes:
- `docs/PROJECT_BRIEF.md` — project purpose, scope, requirements, and integrity rules.
- `docs/DESIGN.md` — visual system, responsive behaviour, glass UI, accessibility, and design quality gates.

These documents are the project source of truth. If instructions conflict, follow this order:
1. Explicit user instruction in the current task.
2. `docs/PROJECT_BRIEF.md` for product scope and integrity.
3. `docs/DESIGN.md` for visual and interaction design.
4. Existing code conventions, provided they do not conflict with the above.

## Project identity

Mandi House is a fictional restaurant website created as a public portfolio demonstration. It is not a real restaurant or a private client project. Never present fictional details as real-world facts.

## Technical direction

- Use Astro with TypeScript and Tailwind CSS.
- Prefer Astro components, semantic HTML, CSS, and small TypeScript modules.
- Keep the site static-first and deployable to Cloudflare Pages.
- Use native browser capabilities for simple interactions.
- Do not introduce React, a database, a custom backend, CMS, owner dashboard, customer accounts, online ordering, payment processing, or inventory features unless the user explicitly changes the scope and approves the trade-offs.
- Do not add dependencies when a small native implementation is sufficient.
- Check current installed package versions and project configuration before proposing or running setup commands.

## Design rules

- Follow the exact five-colour palette in `docs/DESIGN.md`. Do not introduce green, emerald, sage, teal, blue, purple, or orange.
- Use Crimson Pro for headings, Lato for body/UI, and Noto Sans Telugu for Telugu text.
- Implement the required glass UI placements: floating desktop navigation, suitable hero overlay, floating Table Enquiry CTA, sticky menu category navigation, selected information panels, and mobile navigation drawer.
- Glass must remain readable. Keep long-form content, menu descriptions, privacy text, and form fields on solid surfaces.
- Match desktop and mobile Stitch references while maintaining accessibility and responsive behaviour.
- Respect reduced-motion preferences and provide visible keyboard focus.

## Content integrity

- Keep a clear fictional-demo disclosure visible on the website.
- Never invent a real address, phone number, business registration, opening hours, awards, ratings, reviews, testimonials, certifications, or customer claims.
- Mark illustrative menu items, prices, hours, and location details as demo content.
- Treat Telugu translations as draft copy pending professional review and display the required notice.
- Never claim a form submission was saved, sent, or emailed unless a working endpoint actually does that.
- Ensure the Privacy Policy describes only data the implemented site actually collects and processes.
- Never put API keys, passwords, tokens, private credentials, or personal information in source control. Keep secrets out of client-side code and ensure local environment files are ignored.

## Engineering standards

- Use semantic HTML and accessible labels, names, and states.
- Ensure keyboard operation for navigation, menus, filters, and forms.
- Avoid horizontal overflow at mobile widths.
- Optimise images and prevent layout shift where practical.
- Keep content/data separate from presentation when it improves maintainability.
- Reuse shared components for site-wide patterns; avoid premature abstraction.
- Keep TypeScript strict and avoid `any` unless there is a documented reason.
- Handle errors and empty states honestly.
- Do not use placeholder links that appear functional. Use working destinations or clearly mark them as demo-only.

## Working protocol

1. Inspect the existing files and current Git status before changing anything.
2. Work only on the task the user requested. Do not silently expand scope.
3. Before editing, briefly state the files you intend to change and the reason.
4. Make small, reviewable changes. Do not overwrite user work or unrelated files.
5. Run the relevant checks after changes (type/build/test/lint where configured). Report the actual commands and results; never claim checks passed if they were not run.
6. Review the final diff for accidental changes, secrets, broken links, accessibility regressions, and fabricated claims.
7. Summarise what changed, what was verified, and any remaining issues.

## User collaboration

- The user is learning and wants guided, incremental progress.
- Explain technical decisions in plain language.
- Do not run destructive commands, reset branches, force-push, rewrite Git history, or change repository settings without explicit permission.
- Do not commit or push unless the user explicitly asks you to do so.
- When terminal commands are needed, use Fish shell-compatible syntax and explain their purpose.
- Ask one focused question only when a missing decision blocks the next step. Otherwise use the agreed project specifications and continue.
