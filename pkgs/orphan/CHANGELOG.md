# @savvy-web/orphan-package

## 3.1.3

### Maintenance

- A third release through the Savvy Web bot, from workflow files no tag has yet [#692][#692]

### Thanks

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

[#692]: https://github.com/savvy-web/silk-integration/pull/692

## 3.1.2

### Maintenance

- A second release through the Savvy Web bot, to try its tags being refused [#689][#689]

### Thanks

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

[#689]: https://github.com/savvy-web/silk-integration/pull/689

## 3.1.1

### Maintenance

- Published to the Savvy Web registry by the Savvy Web bot [#675][#675]

### Thanks

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

[#675]: https://github.com/savvy-web/silk-integration/pull/675

## 3.1.0

### Other

- Test bot

## 3.0.8

### Tests

- Release every demo package to the Savvy Web registry with a workload credential after its rebuild on pnpr 0.1.0-alpha.20, whose new Postgres database and R2 store started empty.

## 3.0.7

### Tests

- Release every demo package to the Savvy Web registry with a workload credential after its move to pnpr 0.1.0-alpha.17, whose storage layout no longer serves the versions published before it. [#424][#424]

### Thanks

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

[#424]: https://github.com/savvy-web/silk-integration/pull/424

## 3.0.6

### Tests

- Publish to the Savvy Web registry through its `~savvy` hosted endpoint with a workload credential minted from the job's OIDC token instead of a stored token, and read back with a separate read-only credential. [#414][#414]

### Thanks

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

[#414]: https://github.com/savvy-web/silk-integration/pull/414

## 3.0.5

### Tests

- Release every demo package as a beta prerelease, so the standalone package's prerelease-only Savvy Web target publishes, and every target takes the beta dist-tag instead of latest. [#410][#410]

### Thanks

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

[#410]: https://github.com/savvy-web/silk-integration/pull/410

## 3.0.5-beta.0

### Tests

- Release every demo package as a beta prerelease, so the standalone package's prerelease-only Savvy Web target publishes, and every target takes the beta dist-tag instead of latest. [#410][#410]

### Thanks

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

[#410]: https://github.com/savvy-web/silk-integration/pull/410

## 3.0.4

### Tests

- Release every demo package again to confirm the release action's corrected publish counts and token-only authentication on registries other than npm, with the standalone package's prerelease-only Savvy Web target still filtered. [#407][#407]

### Thanks

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

[#407]: https://github.com/savvy-web/silk-integration/pull/407

## 3.0.3

### Tests

- Limit the standalone package's Savvy Web registry target to prerelease versions (`releases: "prerelease"`), so a stable release skips that one target while every other target still publishes. [#405][#405]

### Thanks

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

[#405]: https://github.com/savvy-web/silk-integration/pull/405

## 3.0.2

### Tests

- Release every demo package again with no `releases` filter set, as a baseline for the release action's explicit dist-tags and its new resolution of publish targets. [#403][#403]

### Thanks

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

[#403]: https://github.com/savvy-web/silk-integration/pull/403

## 3.0.1

### Tests

- Publish every demo package to Savvy Web's own registry (`https://registry.savvyweb.systems/npm/`) as a second target alongside GitHub Packages, reusing the GitHub target's bytes. [#401][#401]

### Thanks

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

[#401]: https://github.com/savvy-web/silk-integration/pull/401

## 3.0.0

### Tests

- Auto-merge flows

### Major Changes

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

## 2.0.1

### Bug Fixes

- Second of three linked-issue checks.

### Patch Changes

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

## 2.0.0

### Tests

- Running integration

### Major Changes

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

## 1.0.1

### Other

- [`fbb74ee`](https://github.com/savvy-web/silk-integration/commit/fbb74ee07e4080299a8aa167e1de4f22fc56c2bc) Simulate partial change

## 1.0.0

### Features

- [`20506bf`](https://github.com/savvy-web/silk-integration/commit/20506bf2588443609469ae8c5cd09269885e859a) Will this trigger a publish?
