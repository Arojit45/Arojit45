# Assets and setup
| File (in public/images) | Use | Size |
|---|---|---|
| arojit-cyberpunk-avatar.png (optional) | replaces the drawn hero character | 1000×1250 transparent PNG |
| projects/<id>.png | project, side-quest and Yozex screenshots | 1600×900 (16:9) PNG |

Replace a file, keep its name. New project: add a `P(...)` entry in data.js and `projects/<id>.png`.

## Run
`python3 -m http.server` then open http://localhost:8000
## Deploy
Push this folder to a GitHub repo, import it in Vercel (framework: Other, no build command). Put the URL in README.md as YOUR_PORTFOLIO_URL.
For the profile README, copy README.md and public/ into the repo Arojit45/Arojit45.

## Avatar prompt (attach your photo)
"Cyberpunk anime portrait of this person: wavy swept black hair, moustache and light chin beard, warm brown skin, dark techwear jacket over a blue leaf-print shirt, cyan and purple rim light, friendly smile, waving, waist-up, transparent background."
A PNG avatar floats but does not wave; only the drawn one has a separate arm.
