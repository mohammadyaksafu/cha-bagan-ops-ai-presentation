# CHA-BAGAN OPS AI — Presentation

**Team QUAD Cortex** · AI Builders Hackathon 2026 (MU CSE Fest, Metropolitan University, Sylhet · powered by Phitron)

Team members: **Md Yak Safu · Ashraful Islam · Junayed Siddique · Ayman Chowdhury**

## ▶ Watch it

**Live HTML presentation:** https://mohammadyaksafu.github.io/cha-bagan-ops-ai-presentation/

An animated slide deck built with plain HTML, CSS and a little JavaScript. No framework and no build step.

| Key | Action |
|---|---|
| `→` `Space` `PageDown` | next slide |
| `←` `PageUp` | previous slide |
| `Home` / `End` | first / last slide |
| `F` | full screen |
| swipe | next / previous on touch screens |

The chapter buttons at the bottom jump straight to each part, and `#n` in the URL opens slide *n*.

## Structure (25 slides)

1. **Introduction**: cover, team, what we built
2. **Problem statement**: the incident (animated mesh failure), three traps, five questions
3. **Our solving approach**: AI proposes, rules verify, humans decide; the 8-stage pipeline and the incident state machine
4. **Deep discussion**: attribution, safety chain, exactly-once outbox (animated), bounded AI agent, Live Lab loop (animated), **architecture with live data-flow motion graphics**, AI/ML layers, Part II analysis, Log Analyzer and voice, test results
5. **Finish**: live demo links, thank you

## Motion

- Word-by-word title reveals, staggered entrances and slide transitions (CSS keyframes)
- SVG motion graphics: request, telemetry and Live Lab packets moving through the architecture (`animateMotion`), flowing wires, an api-1 failover pulse
- Animated incident diagram, outbox replay, safety-chain checks, Live Lab orbit, count-up statistics
- Respects `prefers-reduced-motion`

## Files

```
index.html     slides
style.css      design and animations
script.js      navigation, scaling, count-ups
assets/        screenshots from the running app
CHA-BAGAN-OPS-AI-QUAD-Cortex.pptx   the same talk as an editable PowerPoint (19 slides, speaker notes)
```

Run locally: open `index.html` in a browser.

## The project

- Source code: https://github.com/mohammadyaksafu/muhackathon-one-site
- Live console: http://165.99.219.251:8096/
