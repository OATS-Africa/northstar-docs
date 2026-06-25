# NorthStar Docs

MkDocs Material documentation site for the NorthStar Shopify Theme by OATS Africa.

## Local Development

```powershell
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
mkdocs serve
```

Open the local URL shown in the terminal, usually `http://127.0.0.1:8000`.

## Build

```powershell
mkdocs build
```

The static site is generated in the `site/` folder.

## GitHub Pages Deployment

### Option 1: Deploy with MkDocs

From the `northstar-docs` folder:

```powershell
mkdocs gh-deploy
```

This builds the site and pushes the output to the `gh-pages` branch.

### Option 2: Deploy with GitHub Actions

Create `.github/workflows/docs.yml` in the repository root:

```yaml
name: Deploy docs

on:
  push:
    branches:
      - main

permissions:
  contents: write

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with:
          python-version: "3.x"
      - run: pip install -r northstar-docs/requirements.txt
      - run: mkdocs gh-deploy --config-file northstar-docs/mkdocs.yml --force
```

In GitHub, go to **Settings > Pages** and set the source to the `gh-pages` branch.

## Support

Theme support email: [ShopNorthStarTheme@oatsafrica.com](mailto:ShopNorthStarTheme@oatsafrica.com)
