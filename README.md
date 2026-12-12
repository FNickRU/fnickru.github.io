# fnickru.github.io

Personal website built with React and Vite, published through GitHub Pages.

## Local development

Install dependencies with npm ci, then start the development server with npm start. For a production build, run npm run build.

## Site configuration

Personal details and social links are configured in src/config/site.js.

The site supports light and dark themes. On a first visit it follows the operating-system preference; after a manual change it remembers the visitor's choice in local storage.

## Deployment

The Deploy website workflow builds the Vite application and publishes the dist directory to GitHub Pages whenever main changes. It can also be started manually from the Actions tab.

In the repository settings, open Pages and select GitHub Actions as the Build and deployment source.

## CV synchronization

The Update CV from Google Docs workflow exports the Google Docs source document to public/cv.pdf every day. It also supports manual runs from the Actions tab.

One-time setup:

1. Create a Google Cloud project and enable the Google Drive API.
2. Create a service account.
3. Share the CV document with the service account email address as a Viewer.
4. Create a JSON key for the service account.
5. In the repository, open Settings, then Secrets and variables, then Actions. Add a repository secret named GOOGLE_SERVICE_ACCOUNT_JSON and paste the JSON key contents into it.
6. Run Actions, then Update CV from Google Docs, then Run workflow to test the export.

The workflow uses the read-only Google Drive scope and checks the PDF signature before replacing the existing file. If export fails or the response is not a PDF, the previous CV file is left untouched. When the export succeeds, the workflow commits the updated PDF if it changed, then rebuilds and deploys the site.

Treat the service-account key like a password. Do not commit it or send it in chat. Workload Identity Federation is a more secure alternative to a long-lived JSON key and can be configured later.
