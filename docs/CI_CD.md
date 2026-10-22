# GitLab CI/CD deployment

The pipeline in `.gitlab-ci.yml` starts on every push. It installs dependencies and runs the production build in GitLab CI. A successful push to the GitLab default branch copies that build to the production server, updates the existing Git checkout to that commit, installs server dependencies if they changed, and restarts the web server with `pm2 restart server`. Other branches are build-only.

## One-time server setup

1. Keep the production checkout on the GitLab default branch. `DEPLOY_PATH` must point to the directory containing this repository's `package.json` and `.git`, rather than its parent directory.
2. Ensure the SSH user can run `git fetch origin`, `npm ci --omit=dev`, and `pm2 restart server` in that directory without a password prompt. The existing GitLab remote on the server must remain accessible to that user.
3. The GitLab build uses Node.js 22. The server needs Node.js, npm, and PM2 for the web process and any production dependency updates.
4. If the build needs `VITE_WALLET_CONNECT_PROJECT_ID`, set it as a GitLab CI/CD variable: Vite embeds it during the CI build. A server-side `.env.production` cannot affect an already-built artifact.
5. Create a dedicated SSH key pair for CI deployment. Add its public key to the deploying user's `~/.ssh/authorized_keys` on the server. Verify that this user owns the PM2 process named `server` by running `pm2 list` as that user.

## GitLab variables

In **Settings > CI/CD > Variables**, add:

| Variable | Type | Value |
| --- | --- | --- |
| `DEPLOY_HOST` | Variable | Production SSH hostname or IP |
| `DEPLOY_USER` | Variable | SSH user that owns the checkout and PM2 process |
| `DEPLOY_PATH` | Variable | Absolute path to the production Git checkout |
| `DEPLOY_SSH_PORT` | Variable, optional | SSH port; defaults to `22` |
| `SSH_PRIVATE_KEY` | File | Dedicated deployment private key, including its final newline |
| `SSH_KNOWN_HOSTS` | File | Verified SSH host key line for the host and port |

Add the host key from a trusted connection, such as running `ssh-keyscan -H your-host` on the server or another trusted machine, and verify its fingerprint before saving it in GitLab. For a custom port, use `ssh-keyscan -p your-port -H your-host`. The pipeline does not collect host keys at runtime.

Protect the default branch and mark the SSH variables **Protected**. GitLab only exposes protected variables to protected refs. GitLab requires multiline SSH private-key file variables to have **Visible** visibility; keep access to CI/CD settings and job logs restricted. A GitLab runner must be available for the project.

## First deployment and checks

Push this configuration to GitLab. The **Build** job should pass, followed by **Deploy production** on a push to the default branch. Check the deploy job log for the deployed commit and `pm2 restart server`, then check `pm2 list` and the website on the server.

The deploy job stops if the checkout has local tracked changes, is on another branch, cannot fast-forward to the pipeline commit, or any install/restart command fails. Ignored environment files are left in place. The build artifact replaces `dist` only after GitLab builds it successfully.

The build job does not run ESLint yet: the current repository has four existing ESLint errors in `src/components/SplitText.tsx`.
