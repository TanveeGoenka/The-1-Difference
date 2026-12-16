# The 1 Difference website

Pre-launch website for T1D: The App. Plain HTML, CSS and JavaScript, with no build step and no outside requests.

- `docs/`: the website
- `FRONTEND.md`: how the front end is structured

## Run locally

```
python -m http.server 5173 --directory docs
```

Then open http://localhost:5173.

## Publish

GitHub Pages: Settings → Pages → Deploy from a branch → `main`, folder `/docs`.

## Before launch

- Connect the sign-up and clinician forms to an email provider (see `FRONTEND.md`)
- Final terms text
- Add the LinkedIn link in the footer of all six pages
- Regulatory review of all copy

Contact: contact@the1difference.in
