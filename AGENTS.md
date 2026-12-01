# Agent Instructions — SaaS Video Studio

## 1. Token Efficiency
- Use the minimum tokens necessary to complete each task; keep responses concise and action-oriented.
- Avoid unnecessary explanations, repeated summaries, and verbose reasoning.
- Read only files directly relevant to the current task; read `docs/PROJECT_CONTEXT.md` first before exploring the codebase.
- Do not repeatedly scan the entire repository; use targeted searches instead of loading large files.
- Never read `node_modules/`, generated videos (`out/*.mp4`), build artifacts, or unrelated files.
- Reuse existing components, animations, configurations, and utilities. Make targeted edits instead of rewriting complete files.
- Read only the relevant sections of installed agent skills; do not repeat research unless necessary.
- Batch related operations whenever practical.

## 2. Intelligent Model Selection
- Use the smallest, most cost-efficient available model capable of completing the task reliably.
- **Prefer lightweight / Flash-class models** for: text/content changes, product configuration, basic React components, CSS/styling changes, simple animations, documentation, routine bug fixes, and file operations.
- **Use stronger models only** for: complex motion graphics, advanced animation sequences, difficult debugging, architectural changes, complex visual analysis, or problems lightweight models cannot solve reliably.
- Do not automatically use premium models for routine tasks. If model switching is unavailable, continue with the selected model and recommend a cheaper suitable model when appropriate.

## 3. Skill Usage
- Use the existing installed Remotion (`remotion-*`) and `saas-product-demo-video` skills in `.agents/skills/`.
- Do not reinstall skills or dependencies unless required.
- Load only the specific skill instructions relevant to the current task; never load all skills simultaneously.

## 4. Rendering Optimization
- Use Remotion Studio (`npm run studio`) for previews.
- Render individual frames (`npm run render:tutorpe:frames`) or affected scenes (`TutorPe-Scenes/*`) when debugging.
- Use low-resolution draft rendering (`npm run render:tutorpe:draft`) during development; avoid repeatedly rendering the complete Full HD video.
- Perform final Full HD rendering (`npm run render:tutorpe`) only after approval.
- Reuse existing assets and rendered outputs where possible; always render locally instead of paid cloud services.

## 5. API Cost Management
- Use the existing authenticated Antigravity or Codex agent; do not make external paid LLM API calls unless explicitly approved.
- RapidRouter is optional and must remain disabled by default. Never consume paid credits without approval.
- If RapidRouter is explicitly requested, recommend a suitable low-cost model based on task, capabilities, and verified pricing.
- Do not use external AI services for tasks that can be completed locally.

## 6. Context Management
- Maintain a concise `docs/PROJECT_CONTEXT.md` covering architecture, reusable components, compositions, product configs, commands, status, and known issues.
- Keep `docs/PROJECT_CONTEXT.md` short and update it only when meaningful changes occur.
- Read `docs/PROJECT_CONTEXT.md` before exploring the codebase in future sessions.

## 7. Execution Rules
- Prioritize simplicity, correctness, visual quality, and cost efficiency. Avoid overengineering, unnecessary dependencies, and premature abstractions.
- Do not modify files outside the current workspace or modify the parent Git repository (`D:/@Projects`).
- After completing a task, report only:
  - Changes made
  - Files modified
  - Verification result
  - Remaining issues, if any
