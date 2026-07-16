# Xiaokun Sun — Personal Homepage

Dependency-free academic homepage for GitHub Pages.

## Preview locally

```bash
python3 -m http.server 8000
```

Open <http://localhost:8000>.

## Update content

Edit `assets/js/data.js`. Add publication artwork to `assets/images/`; use `assets/images/paper-fallback.svg` when no custom image is available. Empty `experience`, `news`, or `education` arrays automatically hide their sections.

An internship entry can be added to the `experience` array like this:

```js
{
  role: "Research Intern",
  organization: "Organization or Lab",
  location: "City, Country",
  dates: "2026 — Present",
  description: "A concise description of the research focus."
}
```

## Publish with GitHub Pages

1. Create a public GitHub repository named `sunxk2020.github.io` under the `sunxk2020` account.
2. Push this repository's `main` branch to GitHub.
3. Visit **Settings → Pages**. If publishing is not automatic, choose **Deploy from a branch**, then select `main` and `/ (root)`.
4. Open <https://sunxk2020.github.io/> after GitHub finishes the deployment.

For a new empty GitHub repository, run:

```bash
git remote add origin https://github.com/sunxk2020/sunxk2020.github.io.git
git push -u origin main
```

## Verify

```bash
node tests/site.test.mjs
```
