# Publish this site with GitHub Pages

1. Download and extract `data-science-cloud-computing.zip` on your computer.
2. Open the extracted folder. Select everything inside it, including `index.html`, `assets`, `src`, `experiments`, `modules`, and `videos`.
3. In your new GitHub repository, choose **Add file → Upload files** and upload those items into the repository's top level. Do not upload only the outer folder: `index.html` must appear on the repository's main Code page.
4. Commit the uploaded files using your GitHub account.
5. In the repository, open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/(root)`, then save.
6. Wait for the Pages deployment to finish. Open the URL shown under **Settings → Pages**.

The ZIP has no `.git` directory or previous commit history. The new repository's first commit will use the GitHub account that commits the uploaded files.
