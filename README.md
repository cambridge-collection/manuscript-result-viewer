# MSCAT Search Results Viewer and Supporting Pages

A Vue.JS (v3) application for displaying search results from the MSCAT Search API. It also is capable of generating the static HTML of the Home, About and Advanced Search pages.

## Installation

1. Clone this repository
2. Run `npm install` at the root level of this repository

## Configuration

All implementation settings live in `./src/implementationConfig.ts`:

- `api_url` — the search API to query.
- `desired_facets` — the facets shown in the sidebar, displayed in array order.
- `facet_key` — the display name for each facet, and whether it collapses beyond the first five entries.
- `debug` — set to `true` to log the constructed API URLs and raw responses to the console.

A number of features are toggled at build time by environment variables. Each is opt-in: set it to `true` to enable the feature, leave it unset to hide it.

| Variable | Effect |
| --- | --- |
| `VITE_SHOW_HOMEPAGE` | Serves the Home page at `/`. When unset, `/` redirects to `/search?sort=title`. |
| `VITE_SHOW_WORKS` | Adds the Works navigation item and permits `?type=work`. |
| `VITE_SHOW_PEOPLE` | Adds the People navigation item and permits `?type=person`. |
| `VITE_SHOW_PLACES` | Adds the Places navigation item and permits `?type=place`. |
| `VITE_SUPPRESS_COLLECTION_PANELS` | Hides the Collections panel on the Home page. |

Record types that are switched off are unreachable: a router guard rewrites `?type=` to `manuscript` if someone edits the URL directly.

## Testing the Search Results

Set `api_url` in `./src/implementationConfig.ts` to the desired non-protected search API.

If testing on locally indexed data, run [manuscript-catalogue-solr](https://github.com/cambridge-collection/manuscript-catalogue-solr) and the search API in docker on your local machine and set `api_url` to `http://localhost`.

If testing against the live data, set `api_url` to `https://search.medieval.lib.cam.ac.uk`.

To run the component locally:

1. Install all dependencies using `npm install`
2. Run `npm run dev`
3. Go to <http://localhost:5173/search>. This will return the first page of all items.
4. Enter something into the search field and click search.

**Note:** `npm run dev` sets `VITE_SUPPRESS_COLLECTION_PANELS=true`, so the Collections panel is hidden in local development regardless of the `.env` files.

## Building for Deployment

The deployment is currently manual.

1. Set `api_url` to the appropriate search api for the environment.
2. Run `npm run ssg` at the root level of this repository to build the entire site and generate static HTML for supporting pages.
3. The outputs are written to `./dist`.
4. Upload the outputs into the `./www` directory of the environment's release bucket.

**Note:** Be sure not to erase `./catalog/` in the bucket. It contains the TEI html outputs of the data build process.

Should this directory contain additional assets, rebuilding should solve the problem.

Every asset filename carries a content hash, so the names change whenever the
corresponding source changes. Only the HTML files have stable names. Upload each
release alongside the previous one rather than replacing its contents, since a
visitor who already has a page open will still request the files named by the
release they loaded.

`npm run ssg` runs two checks before building, and stops on the first failure: `./scripts/check-api-url.mjs`, which refuses to build if `api_url` points at localhost or is not `https://`, and then `npm run type-check`. Both must pass before any HTML is generated.

Use `npm run build` if you want the SPA shell alone rather than the prerendered pages.

## Notes on implementation

The code is contained within `./src`. The Single Page Application has four routes:

| Route | Component |
| --- | --- |
| `/` | `./src/pages/HomePage.vue` (or a redirect to `/search`) |
| `/search` | `./src/components/ResultList.vue` |
| `/about` | `./src/pages/AboutPage.vue` |
| `/advanced-search` | `./src/pages/AdvancedSearchPage.vue` |

`ResultList.vue` incorporates a number of smaller components, contained in `./src/components/`, to create the view. It reads its state entirely from the query string, so facets, sort, pagination and the search box all work by pushing a new query onto the router.

Every page is wrapped in `./src/layout/defaultLayout.vue`, which supplies the University header, navigation, search bar and footer.

All routes are generated into static HTML for deployment. The prerendered pages contain no search results — `ResultList.vue` and `HomePage.vue` fetch on mount in the browser.

The virtual keyboard is third-party code served from `./public/src/lib/virtual-keyboard/`, which the site hosts at `/src/lib/virtual-keyboard/`. `VirtualKeyboard.vue` injects its stylesheet and script at runtime rather than bundling them.

This repository was forked from a Darwin Project search viewer. Some `darwin-` prefixed CSS class names and IDs remain in the templates and stylesheets.
