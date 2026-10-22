#!/usr/bin/env bash
set -euo pipefail

deploy_path=$1
commit_sha=$2
branch=$3
archive="$deploy_path/.deploy-dist-$commit_sha.tar.gz"
staging="$deploy_path/.deploy-staging-$commit_sha"
backup="$deploy_path/.deploy-backup-$commit_sha"

cd "$deploy_path"

if [ "$(git symbolic-ref --quiet --short HEAD)" != "$branch" ]; then
  echo "Deployment checkout must be on $branch" >&2
  exit 1
fi

if ! git diff --quiet || ! git diff --cached --quiet; then
  echo 'Deployment checkout has local changes; refusing to overwrite them' >&2
  exit 1
fi

git fetch origin "$branch"

if [ "$(git rev-parse HEAD)" != "$commit_sha" ] && git merge-base --is-ancestor "$commit_sha" HEAD; then
  echo "Skipping $commit_sha: a newer commit is already deployed"
  rm -f -- "$archive"
  exit 0
fi

if [ -e "$staging" ] || [ -e "$backup" ]; then
  echo 'A staging or backup directory already exists for this commit' >&2
  exit 1
fi

mkdir "$staging"
trap 'rm -rf -- "$staging"; rm -f -- "$archive"' EXIT
tar -xzf "$archive" -C "$staging"
test -f "$staging/dist/index.html"

previous_commit=$(git rev-parse HEAD)
git merge --ff-only "$commit_sha"

# Install server dependencies only when they changed or are missing.
if [ ! -d node_modules ] || ! git diff --quiet "$previous_commit" "$commit_sha" -- package.json package-lock.json; then
  npm ci --omit=dev
fi

mv dist "$backup"
mv "$staging/dist" dist

if ! pm2 restart server; then
  rm -rf -- dist
  mv "$backup" dist
  pm2 restart server || true
  exit 1
fi

rm -rf -- "$backup"
