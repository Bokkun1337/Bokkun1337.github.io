# Mitsuki Kubo — personal site

Plain HTML and CSS, with no build step, tracking, or external assets. Edit index.html for content and style.css for the design.

Preview from this directory: `python3 -m http.server 8000`, then open http://localhost:8000.

## GitHub Pages

For a user site at https://bokkun1337.github.io/, use a public repository named `Bokkun1337.github.io` under `Bokkun1337`. Commit the files in this directory at the repository root, including `.nojekyll`. In **Settings → Pages**, select **Deploy from a branch**, then **main** and **/(root)**. Save and verify the published URL after deployment. If deploying as a project site instead, the local asset links are relative and also work under a repository path.
