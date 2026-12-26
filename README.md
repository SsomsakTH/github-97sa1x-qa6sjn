# Add One Button

A small Angular standalone-component demo that increments a counter when the user activates a button.

## Features

- Standalone Angular component bootstrapped with `bootstrapApplication`.
- Accessible live announcement for the current counter value.
- Responsive layout with a focused, keyboard-friendly action.
- Minimal runtime dependencies.

## Technology

- Angular 16
- TypeScript 5
- RxJS 7
- Yarn Classic lockfile (v1)

> **Compatibility note:** This repository currently targets the Angular 16 toolchain represented by its existing lockfile. Treat it as a learning/demo project; plan a separate Angular major-version migration before using it as a production application.

## Requirements

- Node.js 18.10 or newer within the Node 18 major line.
- Corepack or Yarn Classic 1.x.

## Getting started

```bash
corepack enable
yarn install --frozen-lockfile
yarn start
```

The development server prints the local URL after startup.

## Build and type-check

```bash
yarn build
yarn typecheck
```

The production build is written to `dist/addOneButton`.

## Project structure

```text
src/
  index.html    # Application document
  main.ts       # Standalone counter component and bootstrap
  styles.css    # Global responsive styles
angular.json    # Angular CLI build and serve configuration
package.json    # Runtime and development dependencies
yarn.lock       # Reproducible Yarn v1 dependency resolution
```

## Current scope

This is intentionally a single-screen counter example. Automated unit tests, linting, end-to-end tests, persistence, and a backend are not configured in this repository yet.
