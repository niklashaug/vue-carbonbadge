# Contributing

## Development

Install [mise](https://mise.jdx.dev/installing-mise.html), then use it to install the Node.js and npm versions from `package.json`.

```shell
mise trust
mise install
mise exec -- npm ci
mise exec -- npm run dev
```

## Releasing

On npmjs.com, configure a stage-only Trusted Publisher for
`niklashaug/vue-carbonbadge` and `publish.yml`.

1. Tag the release commit on `main` with `v` plus the package version and
   publish the GitHub release. Mark prerelease versions as prereleases so
   they use the npm `next` dist-tag.
2. Open **Staged Packages** on npmjs.com after the workflow finishes. Review the
   version and dist-tag, and compare the downloaded tarball's SHA-256 with the
   workflow summary.
3. Approve with 2FA on npmjs.com or run `npm stage approve <stage-id>`.
