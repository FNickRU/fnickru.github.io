# fnickru.github.io

Personal website built with React and Vite, published through GitHub Pages.
Vibe-coded by ChatGPT, almost no human input found.

## Local development

Install dependencies with npm ci, then start the development server with npm start. For a production build, run npm run build.

## Site configuration

Personal details and social links are configured in src/config/site.js.

The site supports light and dark themes. On a first visit it follows the operating-system preference; after a manual change it remembers the visitor's choice in local storage.

## CV

Replace public/cv.pdf with the latest PDF version of the CV. The View CV link opens that file in a new tab.

## Deployment

The Deploy website workflow builds the Vite application and publishes the dist directory to GitHub Pages whenever main changes. It can also be started manually from the Actions tab.

In the repository settings, open Pages and select GitHub Actions as the Build and deployment source.
