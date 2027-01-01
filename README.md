# README - **_`@arpadroid/tools-node`_**

![version](https://img.shields.io/badge/version-1.1.3-lightblue)
![node version](https://img.shields.io/badge/node-%3E%3D20.19.0-lightyellow)
![npm version](https://img.shields.io/badge/npm-%3E%3D10.0.0-pink)

> **_Links:_** 🌐 [Repository](https://github.com/arpadroid/tools-node) | 📝 [Changelog](CHANGELOG.md) | 🐛 [Issues](https://github.com/arpadroid/tools-node/issues) | 🤝 [Contributing](#contributing)

> Focused Node.js utilities for filesystem, JSON, command argument, process, and local HTTP server workflows.

<details class="toc">
<summary><strong>📑 Table Of Contents</strong></summary>

- [Features](#-features)
- [Installation](#installation)
- [Quick Start](#-quick-start)
- [Public Exports](#-public-exports)
- [Server Helpers](#-server-helpers)
- [Arpadroid Ecosystem](#-arpadroid-ecosystem)
- [Breaking Changes](#-breaking-changes)
- [Contributing](#contributing)
- [License](#-license)

</details>

## ✨ Features

📁 **Filesystem helpers** - locate the first existing path from an ordered list  
📄 **JSON helpers** - read and parse JSON without throwing  
⌨️ **Argument helpers** - prepare boolean and string options for command execution  
🔌 **Server helpers** - detect, start, poll, and stop local HTTP servers  
🎯 **Type definitions** - generated declarations for the root and each public subpath  
🧩 **ES modules** - import-only package with no side effects

<div id="installation"></div>

## 📦 Installation

```bash
npm install @arpadroid/tools-node
```

Requires Node.js `>=20.19.0` and npm `>=10.0.0`.

## 🚀 Quick Start

Import the package root when several helpers are needed:

```javascript
import { findLocation, prepareArgs, safeReadJson } from '@arpadroid/tools-node';

const configPath = findLocation(['./config.local.json', './config.json']);
const config = configPath ? safeReadJson(configPath) : undefined;
const args = prepareArgs({ watch: true, port: '6006' });

console.log({ config, args });
```

Import a focused helper from a documented subpath when that is all the consumer needs:

```javascript
import { findLocation } from '@arpadroid/tools-node/file';

const entry = findLocation(['./src/index.ts', './src/index.js']);
```

## 📖 Public Exports

The package is ESM-only. The root import exposes all helpers, while these subpaths are available for focused imports:

- `@arpadroid/tools-node/file` - `findLocation`, `fileName`, `dirName`
- `@arpadroid/tools-node/json` - `safeReadJson`
- `@arpadroid/tools-node/process` - `argv`, `killProcessOnPort`
- `@arpadroid/tools-node/script` - `prepareArgs`
- `@arpadroid/tools-node/server` - `isHTTPServerRunning`, `stopHTTPServer`, `pollServerReady`, `runServer`

TypeScript declarations are included in the package and resolved through `exports.types`. The package has no peer dependencies. Its only runtime dependency is `yargs`; `killProcessOnPort` uses `npx --yes kill-port` when invoked.

The package ships JavaScript source and generated declarations. It does not provide a CLI, CSS, custom elements, browser build, or other assets.

## 🛠️ Server Helpers

```javascript
import { isHTTPServerRunning, runServer, stopHTTPServer } from '@arpadroid/tools-node/server';

const port = 6006;
const child = runServer('npx http-server .', { port }, () => {
    console.log(`Server ready on ${port}`);
});

console.log(await isHTTPServerRunning(port));
await stopHTTPServer({ port });
child.unref();
```

`stopHTTPServer` uses `kill-port`, downloaded on demand by `npx` when the helper is called. Use it only for local development processes whose port is safe to stop.

## 🌟 Arpadroid Ecosystem

This module is part of the `@arpadroid` ecosystem. It depends on Node.js APIs and is intended for Node-based build, test, and development tooling, not browser bundles.

## 🔄 Breaking Changes

There are no migration steps for the initial `0.0.1` release. See [CHANGELOG.md](CHANGELOG.md) for release details.

<div id="contributing"></div>

## 🤝 Contributing

Open an issue at [github.com/arpadroid/tools-node/issues](https://github.com/arpadroid/tools-node/issues) before starting substantial changes.

## 📄 License

MIT License - see [LICENSE](LICENSE).
