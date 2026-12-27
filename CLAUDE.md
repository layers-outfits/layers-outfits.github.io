# Layers Site

Landing page of the Layers app, served by GitHub Pages with Jekyll from `main`.

## Layout

| Path | Contents |
|---|---|
| `_data/ru.yml`, `_data/en.yml` | Every visible string. Both files have the same keys. |
| `_layouts/landing.html` | The page: head and section order. |
| `_includes/` | One file per section or component. |
| `assets/css/` | One file per section; `tokens.css` holds colors, fonts and spacing. |
| `assets/images/` | Cutouts and screenshots; `ru/` and `en/` hold localized screenshots. |

`/privacy/` and `/support/` are served by other repositories. Do not create them here.

## Rules

- No text in templates: add it to both data files. The brand names `Layers` and `Premium` in the Premium section are the exception.
- JavaScript only in `assets/js/anchors.js`, which keeps section links out of the address and opens reloads at the top. No inline styles, no third-party requests.
- Colors, fonts and shared spacing come from `tokens.css`.
- Class names follow `block__element--modifier`.
- The only comments allowed are `MARK: - Name` section markers.
- Branches are `<type>/<short-description>`; every change reaches `main` through a pull request.
- Commit messages and pull requests are in English and carry no AI attribution.

## Release

Set `app_store_url` in `_config.yml`; both store buttons become links.
