# ALPHA Tool handoff

Nov 30, 2026 · @AI DCL

> Markdown export of the [handoff doc](https://claude.ai/artifact/Vbna6tVFGgAS4SfXoDw3Nz) as of 30 Nov 2026. If the two differ, the doc is newer.

ALPHA Tool is live at [alpha-tool.onrender.com](https://alpha-tool.onrender.com): an original 3D catapult simulator that opens in a five-factor, two-level Green Belt DOE set. The whole app is one HTML file in a public GitHub repo, and a push to main redeploys the site.

## Where it lives

On 30 Nov 2026 the site moved to alpha-tool.onrender.com, the GitHub repo was renamed inchliit/alpha-tool and the local folder became `~/alpha-tool`. The old site address and the old repo URL both forward to the new ones. Both Render services now point at the renamed repo and redeployed from it cleanly (commit 0a93eeb).

| What | Where | Access |
| --- | --- | --- |
| Live site | [alpha-tool.onrender.com](https://alpha-tool.onrender.com) | Public, no login |
| Render service | Static site `alpha-tool`, id `srv-dc6dvkuc6qcc73bupbmg` | Owner's personal Render workspace ("My Workspace"), not the Altri one; auto-deploys from main |
| Old address | [mangonel-lab.onrender.com](https://mangonel-lab.onrender.com), which forwards to the live site and keeps `#full` | Static site `mangonel-lab-redirect`, id `srv-dc5slscipgvc73b0brq0`; same workspace and repo |
| Source repo | [inchliit/alpha-tool](https://github.com/inchliit/alpha-tool), branch main; the old inchliit/mangonel-lab URL redirects here | Public to read; pushing needs the inchliit account or collaborator access |
| Claude artifact | [ALPHA Tool artifact](https://claude.ai/artifact/1T9zzeSM3g9JdV9eAz9itk) | Owner's claude.ai account; private until shared from its Share menu |
| Local copy | `~/alpha-tool` on the owner's Mac | Preview entry `alpha-tool` in `~/.claude/launch.json`, port 8765 |

## The ALPHA set

The site opens in the ALPHA set: five factors at two levels each, so 32 combinations, and every one of them throws, landing between 64 and 536 cm.

| Factor | Low | High | What it sets |
| --- | --- | --- | --- |
| Release angle | 140° | 185° | How far the arm is pulled back |
| Fire angle | 90° | 110° | Where the stop pin halts the arm |
| Bungee position | 130 mm | 200 mm | Bungee hook on the arm |
| Pin elevation | 100 mm | 200 mm | Bungee pin on the front post |
| Cup elevation | 225 mm | 300 mm | Cup on the arm |

What ALPHA fixes, so trainees work only with the five factors:

- **Real-world mode only.** Every throw carries small random slips; the Exact option is greyed out.
- **Rubber ball only.**
- **Hidden:** the standard multi-level selectors, the explanatory notes and the footer.
- **Its own run log**, kept apart from the full catapult's. Columns are the five factor values, distance (cm), result and a note, and Copy for Excel pastes them with headers.
- **Reachable challenge targets.** Targets are drawn from the 32 combination distances, at least 12 cm apart.

The ALPHA button switches sets. Adding `#full` to the address ([link](https://alpha-tool.onrender.com/#full)) opens the full six-setting catapult; no hash or `#alpha` opens ALPHA.

## How it works

The whole app runs in the browser from `index.html` (about 100 KB of HTML, CSS and JavaScript). Its only dependency is Three.js r128, loaded from cdnjs.

- **Physics.** A stretched rubber band drives the arm, less what gravity and band losses take back. The ball then flies with quadratic air drag, stepped with RK4, until it first touches the floor. Later bounces are animation only and never change the measured distance.
- **Outcomes.** Each throw is ok, short (lands on the frame, under 0.34 m) or a stall (the arm never releases the ball).
- **Real-world noise.** Every throw draws Gaussian slips: pull 0.5°, band stiffness 1.2%, release angle 0.6° and drag 2% (standard deviations, `NOISE_SD`).
- **ALPHA mapping.** `geomOf()` turns the five ALPHA levels into machine geometry. Pin elevation sets the hook height at 0.09 m plus the pin value, and the band is stiffer than in the full set (k 170 against 105), because the literal mapping stalled in 8 of the 32 combinations.
- **Balls.** Rubber, 11 g and 32 mm; plastic, 2.7 g and 40 mm (full catapult only).
- **3D view.** Two Three.js renderers share one scene: the range, and a close-up of the machine that orbits when dragged. If WebGL or the CDN fails, a 2D canvas view takes over with the same physics.
- **Saved state.** ALPHA choices and both run logs stay in the browser's localStorage under `mangonel-lab-v1`. Nothing goes to a server, so each browser keeps its own logs. The address hash decides which set opens.

## How a change ships

A push to main updates the site; the artifact needs its own republish.

```mermaid
flowchart LR
    src["index.html<br/>~/alpha-tool<br/>the whole app, one file"] -->|"git push"| repo["GitHub repo<br/>inchliit/alpha-tool<br/>branch main"]
    repo -->|"triggers"| build["Render build<br/>node build.mjs wraps<br/>index.html into site/"]
    build -->|"serves site/"| live["Live site<br/>alpha-tool.onrender.com<br/>public, opens in ALPHA"]
    src -->|"republish by hand"| art["Claude artifact<br/>owner's claude.ai account<br/>private until shared"]
```

Pushing to main is the whole deploy for the site. The artifact changes only when the owner republishes it from the same file.

## Making a change

Every change is made in `index.html`, and a push to main deploys it to the site.

1. **Edit** `~/alpha-tool/index.html`. It is a page body with no doctype, the form a Claude artifact expects. Keep non-ASCII characters such as the degree sign out of the inline JavaScript and use JavaScript Unicode escapes instead, because the local preview server sends no charset.
2. **Preview** at `http://127.0.0.1:8765` using the `alpha-tool` launch entry (Python http.server on the folder).
3. **Re-check the 32 combinations** whenever factor levels or physics change: none may stall or land short, and challenge targets must stay reachable.
4. **Commit and push** to main. Render runs `node build.mjs`, which wraps `index.html` into a full page at `site/index.html` (gitignored) and publishes `site/`.
5. **Confirm the deploy** with `render deploys list srv-dc6dvkuc6qcc73bupbmg`, or in the Render dashboard. The old `mangonel-lab-redirect` service rebuilds on the same push but only ever writes its forwarding page.
6. **Republish the artifact** from the same `index.html` so it matches the site. Only the owner's claude.ai account can do this.
7. **Test live:** one throw in ALPHA and one at `#full`, with no console errors.

## Ground rules

ALPHA Tool is a clean-room build: it takes the idea of [SigmaZone's virtual catapult](https://www.sigmazone.com/catapult/), never its code, art or page content.

- **Never capture or dig into SigmaZone's page.** Its terms require using the catapult unmodified on their site and bar screenshots or video without written permission. That rules out decompiling their `catapult.min.js` too.
- **Keep everything original.** Physics, name, look and animations were written from scratch; add no SigmaZone images, wording or layout.
- **Where the ALPHA levels came from.** They were taken from a [published student Statapult report](https://rstudio-pubs-static.s3.amazonaws.com/838177_a050825455984613805d676b0cb0ef30.html) that uses the same five factors, not from SigmaZone. The owner checked them against SigmaZone on 29 Nov 2026 and confirmed they match.

## Open items

Nothing is broken. One decision is open, and four gotchas are worth knowing before the next change.

- [ ] **Grant access** to the next maintainer. Push access to the GitHub repo is enough to ship, because Render deploys every push to main. Render adds workspace members only on its paid Pro plan ($25 a month, per [Render's docs](https://render.com/docs/team-members)), and the handoff doc and artifact are shared from their Share menus.

Gotchas:

- **Render CLI account.** On the owner's Mac the `render` CLI is logged in to the personal account. Before any Altri work, run `render logout && render login` and select the Altri workspace.
- **Saved logs stay with the address.** Each browser keeps logs under `mangonel-lab-v1` for the address it used, so logs saved at the old address do not appear at alpha-tool.onrender.com. Renaming that key empties every browser's logs unless the old key is migrated.
- **Locked levels.** The ALPHA levels are confirmed. Change them only with a new check against SigmaZone and a re-run of the 32 combinations.
- **Leftover mangonel-lab names.** Only the saved-log key `mangonel-lab-v1` and the `mangonel-lab-redirect` service still use the old name, and both are deliberate: renaming the key loses saved logs, and the service keeps old links working.
