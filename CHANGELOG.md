# [2.0.0](https://github.com/AlexanderSlaa/node-powerdns/compare/v1.1.0...v2.0.0) (2026-11-28)


* feat!: publish as ESM-only and require Node.js 22.12+ ([bbbad33](https://github.com/AlexanderSlaa/node-powerdns/commit/bbbad33419b3297f7a7532bc19541362f74e5db2))


### Features

* support PowerDNS 5.2 API additions ([fb93c2a](https://github.com/AlexanderSlaa/node-powerdns/commit/fb93c2a3a7eeeab351b8f945d221507e5a547cb0))


### BREAKING CHANGES

* node-powerdns is now ESM-only and requires Node.js
22.12 or newer. CommonJS code can still load it with require(), which
Node.js 22.12+ supports for ES modules. TypeScript projects that compile
to CommonJS need "module": "node20" or "nodenext" (TypeScript 5.8+).

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>

# [1.1.0](https://github.com/AlexanderSlaa/node-powerdns/compare/v1.0.1...v1.1.0) (2026-03-15)


### Features

* **examples:** add list zones usage example ([85c3e0f](https://github.com/AlexanderSlaa/node-powerdns/commit/85c3e0fca20580949877bbcd0bb3c3e6ac27b1cf))

## [1.0.1](https://github.com/AlexanderSlaa/node-powerdns/compare/v1.0.0...v1.0.1) (2026-03-15)


### Bug Fixes

* **docs:** homepage now links to documentation ([657a5bf](https://github.com/AlexanderSlaa/node-powerdns/commit/657a5bfb81f882443a71e435652b7522fdb681dc))

# 1.0.0 (2026-03-15)


### Bug Fixes

* **release:** added all the documentation ([505ec88](https://github.com/AlexanderSlaa/node-powerdns/commit/505ec884818eb40bb76b8f422305a685e2fe96c8))
