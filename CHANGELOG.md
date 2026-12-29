# Changelog

## 1.1.3 - 2026-12-30

### Changed

- Synchronized every package version at `1.1.3`.
- Replaced local development file references with registry-resolvable ranges: `@arpadroid/module` at `^1.1.2` and other internal packages at `^1.1.0`.

## 1.1.2 - 2026-12-30

### Changed

- Synchronized the package and internal Arpadroid requirements with the coordinated `1.1.2` suite release.
- Added project-local npm peer resolution and lifecycle script policies for the published `@arpadroid/module` toolchain.
- Mirrored compatible Jest and jsdom dependency overrides so consumer installs remain vulnerability-free.

### Fixed

- Disabled recursive dependency builds so `tools-node` builds only its own bundle and declarations.

## 1.1.1 - 2026-12-30

### Changed

- Synchronized the package version and release metadata with the coordinated Arpadroid `1.1.1` suite release.

## 1.1.0 - 2026-12-25

### Changed

- Aligned this package and its `@arpadroid` dependency requirements with the coordinated `1.1.0` release.

## 0.0.1 - 2026-12-23

- Initial public package definition for Node.js filesystem, JSON, argument, process, and HTTP server helpers.
- Added generated TypeScript declarations and focused package subpath exports.
- Added package documentation and release metadata.
