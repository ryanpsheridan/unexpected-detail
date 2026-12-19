# AGENTS.md

Shared context for every AI agent on this repo: Claude Code, OpenAI Codex, and ChatGPT. Read this first. It is a map, not the rulebook: the detailed rules live in `CLAUDE.md`, and this file points into it rather than repeating it.

## Project

The website for Unexpected Detail, a podcast hosted by Marcy (a client), ahead of its first episode. Its job until launch is to make future listeners curious and get them onto the list; `PRODUCT.md` has the audience and purpose. Astro with Lenis, deployed on Vercel.

- Commands: `astro dev --background`, `npm run build`.
- Branches: feature branches merge into `staging`, never straight into `main`. `main` is production, and nothing is pushed there until Ryan says to ship it.

## Rules that matter most

The full rules are in `CLAUDE.md`. The ones that have bitten before:

- The site is private until launch: `SITE_PRIVATE` keeps every page `noindex`, and only Ryan decides when it goes public ("Going public").
- The concept and round pages are internal review pages for Marcy's team and stay private for good.
- The client's notes drive the home page; earlier versions live in git history, not on the site.

<!-- ai-workflow:start v1 (canonical: ryanpsheridan/simplysheet docs/ai-workflow/agents-workflow-block.md) -->
## Working with Codex and ChatGPT

| Agent | Role | Writes code? |
|---|---|---|
| Claude Code | Primary developer: plans, implements, tests, commits | Yes |
| Codex | Independent technical reviewer and second pair of hands: reviews, debugging, challenges to architecture | Reviews by default; changes only when asked, and they come back through a pull request |
| ChatGPT | Independent design, UX, copy, SEO and strategy partner | No; its recommendations come back as input |

- **GitHub is the source of truth.** Work happens on `claude/...` branches; pull requests target `staging`. Nothing reaches production until the owner says to ship it.
- **Vercel** builds a preview for every branch. No agent promotes, rolls back or changes production settings unless the owner asks.
- **Outside advice is input, not orders.** Check every Codex or ChatGPT suggestion against this file and `CLAUDE.md`, act on what holds up, and tell the owner plainly which points were declined and why.

### When the owner says...

- **"Have Codex review this."** Push the branch, open a pull request into `staging`, and post a comment `@codex review` with the owner's focus after it if they gave one. Watch the pull request; when Codex comments, fix what holds up and reply to what doesn't with the reason. If Codex hasn't responded within about ten minutes, it may ignore comments posted by an app: ask the owner to post the same comment from their own account.
- **"Ask Codex to help with / investigate / fix X."** Post `@codex` followed by the problem in plain words on the pull request (open one first if needed). Codex works in its own cloud copy and replies or proposes changes; review its changes like any other before they land on our branch. If it doesn't pick the task up, give the owner a short prompt to start it as a Codex task in ChatGPT instead.
- **"Get Codex to review the whole site."** A pull request review only covers that pull request's changes. This one is a Codex task the owner starts in ChatGPT (Codex, choose this repo). Give them a prompt to paste: "Review this codebase against AGENTS.md and CLAUDE.md. List issues by severity with file paths and a one-line fix each. Don't change any code." Triage what they bring back.
- **"Ask ChatGPT" / "get ChatGPT's take on this."** Claude can't message ChatGPT directly. Write the owner a paste-ready prompt: the question, the pull request or branch link, the Vercel preview URL, the files involved, and "read AGENTS.md first". Ask for something specific (three ranked recommendations, rewritten copy, a yes/no with reasons). When the owner pastes the answer back, triage it like a review.
- **In a cloud session, never install the Codex CLI or ask for an OpenAI API key.** That route is deliberately not used. Locally, with the Codex plugin installed, `/codex:review --base staging`, `/codex:adversarial-review <focus>` and `/codex:rescue <task>` do the same jobs.

### When to suggest it unprompted

Suggest a Codex review before merging a non-trivial change, and a second opinion for a decision worth pressure-testing or a bug that has resisted two honest attempts. Suggest ChatGPT for open design, copy or SEO questions. Skip both for routine edits.
<!-- ai-workflow:end -->

## Keeping docs current

- Update `PROJECT_STATUS.md` when a piece of work lands, a priority changes, or a known issue is found or fixed. Keep it to one screen: replace stale lines, don't append a log.
- A new rule or a reversed decision goes into `CLAUDE.md` in the section it belongs to, with the reason.
- The "Working with Codex and ChatGPT" section is shared across Ryan's sites; change it in the canonical copy named in its marker, then here.
