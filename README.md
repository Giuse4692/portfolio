# Digital Artist Portfolio — V2

Static website for GitHub Pages with a single-page navigation system. The home, category galleries, project details, About and Contact are different views of the same application. Links use hashes, so direct links work on GitHub Pages without custom server configuration.

## Publish
1. Extract the ZIP.
2. Open index.html locally to preview the site (the GLB viewer needs an internet connection and works best when hosted).
3. In the existing GitHub repository, choose Add file > Upload files and upload the CONTENTS of this ZIP, including assets/ and the files at its root.
4. Commit to main, then wait for GitHub Pages to redeploy. The existing site URL stays the same.

## Personalize
- Open projects.js to change the artist's name, initials (mark), biography, skills and links.
- The demo flag labels the preview. Keep it true until all sample work has been replaced. Each project also has its own demo flag.
- Give every project a unique id and choose a category: 3d, game, concept, video. Add as many projects as desired.
- Set image to a cover image path, e.g. assets/robot.webp. Optional fields: gallery, model, video, role, date (YYYY-MM-DD), tags (array), featured (true/false).
- Use gallery: [{src:"assets/render.webp",caption:"Final render"}, {src:"assets/wireframe.webp",caption:"Wireframe"}] for different project views. Each opens in a full-screen viewer. Set model:"assets/asset.glb" for the 3D viewer, or video:"assets/reel.mp4" for a playable video.
- Set the category's image to the artwork you want on the home page.
- Dates are used for "Newest first"; undated projects are sorted in reverse insertion order. Search matches title, tools, description and tags.
- Add a CV PDF and links to ArtStation and LinkedIn; empty contact details remain hidden.
- Never upload private, unpublished or confidential work to a public repo. Optimize images and videos before uploading.

The included images and silent motion previews are generated demonstration material, not the artist's real work. The sample GLB is a simplified original model for testing the 3D viewer, not a reconstruction of its illustrative cover. The GLB viewer loads Google's open-source model-viewer from a CDN only on demand; if unavailable the raw GLB remains downloadable. No backend, paid service or build step.
