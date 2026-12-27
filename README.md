# berlin-vegan-map

[![Conventional Commits](https://img.shields.io/badge/Conventional%20Commits-1.0.0-yellow.svg)](
    https://conventionalcommits.org
)

## Live Demo

<https://www.berlin-vegan.de/map/>

## Requirements

* Install a recent version of Node.js
* Change directory to `angular/`

## Installation

```bash
npm install
```

## Run

```bash
npm start
```

In case your default browser does not open the app automatically, navigate to <http://localhost:4200/>.

Note that for this command, IE11 is not supported. (same for other legacy browsers)

## Build

```bash
npm run build
```

Alternatively (including lint):

```bash
npm run verify
```

The build artifacts will be stored in the `dist/` directory.

In order to manually test the build, run:

```bash
npm run serve-build
```

This also works for IE11.

In case your default browser does not open the app automatically, navigate to <http://localhost:8000/>.

## Browser tests

The tests in `angular/e2e/` open the production build in a browser. They answer the requests for the
data and for Google Maps themselves, so they need no network.

```bash
npx playwright install chromium # once
npm run build -- --base-href=/map/
npm run e2e
```

## Data

The production build loads `/app/data/GastroLocations.json` and `/app/data/ShoppingLocations.json` from
the host it runs on.

## Deployment

A push to branch `ng` deploys to the new server, after the linter, the build and the browser tests
have passed. The CI copies exactly the files that it tested (`angular/deploy.sh`). Its SSH key can
write to the directory of the map and do nothing else.

The job is skipped until the repository has these settings:

| Setting | Kind | Content |
| --- | --- | --- |
| `MAP_DEPLOY_HOST` | repository variable | name of the server |
| `MAP_DEPLOY_KNOWN_HOSTS` | repository variable | public host key of the server, from `ssh-keyscan`, compared with the key on the server |
| `MAP_DEPLOY_SSH_KEY` | secret of the environment `server` | private key, the public half is in the server's inventory |

Limit the environment `server` to branch `ng`, so that no other branch can use the key.

To go back to an older version, revert the commit and push. Ansible sets up the server and its
account, in a repository of its own.

## Usage with other cities

If you want to use the app for other cities, you have to change some files, because it is not completely
configurable yet:

* `src/index.html`
* `src/manifest.json`
* `src/assets/*.json` (optional - useful for development)
* `src/assets/images/*`
* `src/environments/environment-default.ts`
* `src/environments/environment.prod.ts`
* `src/styles/_variables.scss` (optional)

## License

Copyright (C) 2015-2020  Berlin-Vegan

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU Affero General Public License as published by
the Free Software Foundation, either version 3 of the License.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
GNU Affero General Public License for more details.

You should have received a copy of the GNU Affero General Public License
along with this program.  If not, see <https://www.gnu.org/licenses/>.

## Contact

<https://www.berlin-vegan.de/>

karte@berlin-vegan.de

---

<a href="https://www.browserstack.com/">
  <img src="browserstack-logo-01.svg" alt="BrowserStack" width="300px;"/>
</a>
