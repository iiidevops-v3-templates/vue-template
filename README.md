# Vue project

[繁體中文](README.zh-TW.md)

A small [Vue 3](https://vuejs.org/) and TypeScript project to start from, built with [Vite](https://vite.dev/). It has an
example page, a test and a Dockerfile with nginx. It runs as it is: there is nothing to fill in first.

## Run it

You need [Node.js](https://nodejs.org/) 24 or newer; the CI job and the container use 26.

```bash
npm install
npm run dev
```

Then open <http://localhost:5173/>.

## Develop

| To | Do |
|---|---|
| Change the page | Edit `src/App.vue` |
| Run the tests | `npm test`, or `npx vitest` to run them again on every change. They are in `tests/` |
| Check the types and build | `npm run build`; the result is in `dist/` |
| Add a package | `npm install <package>`, and commit `package-lock.json` too |
| Call an API while developing | Set [`server.proxy`](https://vite.dev/config/server-options#server-proxy) in `vite.config.ts` |
| Serve it below a path, such as `/app/` | Set [`base`](https://vite.dev/config/shared-options#base) in `vite.config.ts`, or the page stays empty |
| Add pages | Install [Vue Router](https://router.vuejs.org/). `nginx.conf` already sends every path to the app |

## Run it in a container

```bash
docker build -t vue-app .
docker run --rm -p 8080:8080 vue-app
```

Then open <http://localhost:8080/>. nginx does not run as root. The health check calls `/health`, which `nginx.conf`
answers.

A new file or directory in the root directory that the build needs also has to be listed in `.dockerignore`, which leaves
out everything else.

## CI/CD on III DevOps

This template needs III DevOps 0.5.0 or newer. On an older one the pipeline cannot start: remove the line with
`plugin-ci` from `.gitlab-ci.yml`.

| File | What it is for |
|---|---|
| `.jobs/test.gitlab-ci.yml` | Runs the tests and the build on every push. Add your own jobs in `.jobs/` too |
| `.gitlab-ci.yml` | Brings in the jobs of the platform and its scans. **Reset GitLab CI** puts it back to the platform's version |
| `iiidevops/` | Belongs to the platform; leave it in place |

Scans such as SonarQube and Semgrep are switched on under **Pipeline Settings** on the platform, not in these
files.

The tests start together with the scans, and your build and deploy jobs come after them. **When a test fails, nothing is
built or deployed.** From III DevOps 0.6.0 on, a scan that goes wrong is only a warning. In earlier versions some of
them stop the pipeline, and nothing is built or deployed.

The SonarQube scan is the exception: it waits for the tests and reads their coverage, so it does not run when a test
fails. It finds them by the job's name, so keep `sonarqube::coverage`. The job also runs without that scan. Before III
DevOps 0.6.0, the scan does not wait and shows 0% coverage.

## License

The template is under the [MIT License](LICENSE); how to license the code you add is up to you.
