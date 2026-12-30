# Changelog

## [2.0.4](https://github.com/GSTJ/react-native-code-push-plugin/compare/v2.0.3...v2.0.4) (2026-12-30)

### Build System

* **deps:** patch node-forge and minimatch in Expo and ESLint tooling ([#72](https://github.com/GSTJ/react-native-code-push-plugin/issues/72)) ([f5be75c](https://github.com/GSTJ/react-native-code-push-plugin/commit/f5be75ccdfe4bd2930bb78f905a621b9979dd74b))

## [2.0.3](https://github.com/GSTJ/react-native-code-push-plugin/compare/v2.0.2...v2.0.3) (2026-12-16)

### Build System

* **deps:** patch semver range parsing ReDoS ([#70](https://github.com/GSTJ/react-native-code-push-plugin/issues/70)) ([ab1aa84](https://github.com/GSTJ/react-native-code-push-plugin/commit/ab1aa8408df7d21a301ba37ccd174e669036094d))

### Chores

* update Magic lint dependencies ([#69](https://github.com/GSTJ/react-native-code-push-plugin/issues/69)) ([4bc3d52](https://github.com/GSTJ/react-native-code-push-plugin/commit/4bc3d52c44f7311548374f67f8c29bab0abbaf12))

## [2.0.2](https://github.com/GSTJ/react-native-code-push-plugin/compare/v2.0.1...v2.0.2) (2026-12-07)

### Bug Fixes

* **deps:** bump source-map-js, compression and tinypool ([#52](https://github.com/GSTJ/react-native-code-push-plugin/issues/52)) ([e414adf](https://github.com/GSTJ/react-native-code-push-plugin/commit/e414adf5d107d0aaa97921e8cd1b74375f99c9e8))
* **deps:** override shell-quote to 1.11.0 ([#51](https://github.com/GSTJ/react-native-code-push-plugin/issues/51)) ([339649e](https://github.com/GSTJ/react-native-code-push-plugin/commit/339649e8f33b5df0effd2fe6615e93a00528e74b))
* preserve Kotlin trailing commas in ReactHost calls ([#59](https://github.com/GSTJ/react-native-code-push-plugin/issues/59)) ([9ab8a91](https://github.com/GSTJ/react-native-code-push-plugin/commit/9ab8a913d1d394a3708a1cfdf6b65ba466cbfcbb))

### Build System

* **deps:** fix cross-spawn and glob security advisories ([#61](https://github.com/GSTJ/react-native-code-push-plugin/issues/61)) ([646bd1b](https://github.com/GSTJ/react-native-code-push-plugin/commit/646bd1bc5b42be9539ff1a85c3322dc387c7faa6))
* **deps:** patch cross-spawn and legacy glob advisories ([#66](https://github.com/GSTJ/react-native-code-push-plugin/issues/66)) ([5a2487b](https://github.com/GSTJ/react-native-code-push-plugin/commit/5a2487bbeb4f28ebed3edbabe116f94379fb64d1))
* **deps:** patch Forge RSA parsing and Terser source maps ([#64](https://github.com/GSTJ/react-native-code-push-plugin/issues/64)) ([130bc71](https://github.com/GSTJ/react-native-code-push-plugin/commit/130bc7102f836da1060b416fc9d6dac4f1ede3bb))
* **deps:** patch node-forge TLS and HTTP parser advisories ([#58](https://github.com/GSTJ/react-native-code-push-plugin/issues/58)) ([04bb339](https://github.com/GSTJ/react-native-code-push-plugin/commit/04bb33963ffa7955b204a2484af4c1425f5723c4))
* **deps:** patch undici and development tooling advisories ([57ca25a](https://github.com/GSTJ/react-native-code-push-plugin/commit/57ca25a0a4f1875d0462230c6854cf7c1c6bdc25))
* **deps:** remediate remaining tooling advisories ([b267a3a](https://github.com/GSTJ/react-native-code-push-plugin/commit/b267a3afb415df36bd774757077a17d9503434c4))

### Chores

* **deps:** bump ip-address to 10.5.1+ via scoped override ([#48](https://github.com/GSTJ/react-native-code-push-plugin/issues/48)) ([2ba6881](https://github.com/GSTJ/react-native-code-push-plugin/commit/2ba68817210248981a751852bbb3445ce580d2fb))
* **deps:** bump undici and brace-expansion past advisories ([#49](https://github.com/GSTJ/react-native-code-push-plugin/issues/49)) ([d39ac95](https://github.com/GSTJ/react-native-code-push-plugin/commit/d39ac95cdc5388fff40c3fef93b7c9fe1e6280e0))
* **deps:** fix minimatch options cache poisoning ([#63](https://github.com/GSTJ/react-native-code-push-plugin/issues/63)) ([a9d3f32](https://github.com/GSTJ/react-native-code-push-plugin/commit/a9d3f322f629c1dfa9ca1dd7f18b795d4356d0a2))
* **deps:** patch minimatch and ws development tooling ([#62](https://github.com/GSTJ/react-native-code-push-plugin/issues/62)) ([8057d47](https://github.com/GSTJ/react-native-code-push-plugin/commit/8057d470ce34484bd9e662eff8d3ff7fa6c6b1bd))

### Documentation

* link the author's apps at the end of the README ([#53](https://github.com/GSTJ/react-native-code-push-plugin/issues/53)) ([dd65073](https://github.com/GSTJ/react-native-code-push-plugin/commit/dd65073f15a0af328f0db07489626c7a51c46554))

## [2.0.1](https://github.com/GSTJ/react-native-code-push-plugin/compare/v2.0.0...v2.0.1) (2026-09-21)

### Bug Fixes

* **release:** bump a patch for build(deps) commits ([#46](https://github.com/GSTJ/react-native-code-push-plugin/issues/46)) ([99dabf6](https://github.com/GSTJ/react-native-code-push-plugin/commit/99dabf65fddd96be4165decedaf94a5527c1c1a9)), references [#37](https://github.com/GSTJ/react-native-code-push-plugin/issues/37) [#38](https://github.com/GSTJ/react-native-code-push-plugin/issues/38) [#43](https://github.com/GSTJ/react-native-code-push-plugin/issues/43) [#44](https://github.com/GSTJ/react-native-code-push-plugin/issues/44) [#45](https://github.com/GSTJ/react-native-code-push-plugin/issues/45)

### Build System

* **deps:** patch development dependency DoS ([#43](https://github.com/GSTJ/react-native-code-push-plugin/issues/43)) ([1fe1252](https://github.com/GSTJ/react-native-code-push-plugin/commit/1fe1252296cbbe462a7fec5fea8c8a83dc57fb44))
* **deps:** patch js-yaml CPU exhaustion ([#45](https://github.com/GSTJ/react-native-code-push-plugin/issues/45)) ([833108e](https://github.com/GSTJ/react-native-code-push-plugin/commit/833108ea6f90339022c396e81b332fe27ede79fa))
* **deps:** patch xmldom fragment injection ([#44](https://github.com/GSTJ/react-native-code-push-plugin/issues/44)) ([364129b](https://github.com/GSTJ/react-native-code-push-plugin/commit/364129b7afc820f7fa9f5c4ad679025a10caae42))

## [2.0.0](https://github.com/GSTJ/react-native-code-push-plugin/compare/v1.0.14...v2.0.0) (2026-08-05)

### ⚠ BREAKING CHANGES

* Both Android and iOS CodePushServerURL values are required.

### Bug Fixes

* require a working CodePush server URL ([#41](https://github.com/GSTJ/react-native-code-push-plugin/issues/41)) ([0b5c71a](https://github.com/GSTJ/react-native-code-push-plugin/commit/0b5c71a69825bac5350512ab5d69965a3603b53c))

### Build System

* **deps:** patch brace-expansion DoS ([#38](https://github.com/GSTJ/react-native-code-push-plugin/issues/38)) ([8ea4877](https://github.com/GSTJ/react-native-code-push-plugin/commit/8ea48776f25d896c934e817b831f7390a42702ca))
* **deps:** patch brace-expansion vulnerability ([#37](https://github.com/GSTJ/react-native-code-push-plugin/issues/37)) ([63789e9](https://github.com/GSTJ/react-native-code-push-plugin/commit/63789e9d788cfcd94fe0048b27da016810e1be58))

### Chores

* **deps:** allow immediate magic tooling updates ([#40](https://github.com/GSTJ/react-native-code-push-plugin/issues/40)) ([a623a27](https://github.com/GSTJ/react-native-code-push-plugin/commit/a623a27bb16e8190d8698d72b1d254843ec5fc9f))
* **deps:** enforce a 14-day release age ([#39](https://github.com/GSTJ/react-native-code-push-plugin/issues/39)) ([8542927](https://github.com/GSTJ/react-native-code-push-plugin/commit/85429274f8fac6c2c8866f692e575ee960d752cc))

## [1.0.14](https://github.com/GSTJ/react-native-code-push-plugin/compare/v1.0.13...v1.0.14) (2026-07-28)

### Bug Fixes

* **changelog:** use effect, because hidden does nothing ([#35](https://github.com/GSTJ/react-native-code-push-plugin/issues/35)) ([379b8b7](https://github.com/GSTJ/react-native-code-push-plugin/commit/379b8b7a8ec37789ceb0e72edae794e2a2e40314))

### Documentation

* add a security policy ([#34](https://github.com/GSTJ/react-native-code-push-plugin/issues/34)) ([cdb93d9](https://github.com/GSTJ/react-native-code-push-plugin/commit/cdb93d9280062f08ab8b81e4b8c21b287b4616d0))

## [1.0.13](https://github.com/GSTJ/react-native-code-push-plugin/compare/v1.0.12...v1.0.13) (2026-07-27)

### Bug Fixes

* **ios:** redirect the bundle URL on Expo SDK 53's Swift AppDelegate ([bb07d7b](https://github.com/GSTJ/react-native-code-push-plugin/commit/bb07d7ba392334edd3231077d8cfe7f0728ba03a)), closes [#30](https://github.com/GSTJ/react-native-code-push-plugin/issues/30), references [#import](https://github.com/GSTJ/react-native-code-push-plugin/issues/import) [#if](https://github.com/GSTJ/react-native-code-push-plugin/issues/if) [#import](https://github.com/GSTJ/react-native-code-push-plugin/issues/import)
* throw when a native file anchor is missing instead of no-op ([fb416b1](https://github.com/GSTJ/react-native-code-push-plugin/commit/fb416b1edab3cdd7c90bea3effb094f6e7433772)), references [#30](https://github.com/GSTJ/react-native-code-push-plugin/issues/30)

## [1.0.12](https://github.com/GSTJ/react-native-code-push-plugin/compare/v1.0.11...v1.0.12) (2026-07-27)

* format the repo with oxfmt ([1e7a566](https://github.com/GSTJ/react-native-code-push-plugin/commit/1e7a566056099ec520c24b8658f35fc72061c3fb))

### Bug Fixes

* **android:** apply codepush.gradle without an `apply from:` anchor ([7d29583](https://github.com/GSTJ/react-native-code-push-plugin/commit/7d29583a51fc4e3dd7cc1df2caf8ea16acedaafd)), closes [#26](https://github.com/GSTJ/react-native-code-push-plugin/issues/26)
* **android:** hook CodePush into MainApplication's ReactHost ([0519cd7](https://github.com/GSTJ/react-native-code-push-plugin/commit/0519cd76b763440e20b961f428a3d6142299cc85))
* **build:** keep tsc's incremental cache out of the emit path ([2fe3574](https://github.com/GSTJ/react-native-code-push-plugin/commit/2fe3574e073c453de2e261a31b18245040debd7f))
* **lint:** clear the magic oxlint preset ([aa671ac](https://github.com/GSTJ/react-native-code-push-plugin/commit/aa671acbbf8153420971431166567024c1005f0b))

### Code Refactoring

* **android:** take ResourceXML from expo/config-plugins ([91b76ce](https://github.com/GSTJ/react-native-code-push-plugin/commit/91b76ceb2e89bfc83e575d05828dfc91421126bc))
* declare PluginConfigType as a type alias ([cc67b2a](https://github.com/GSTJ/react-native-code-push-plugin/commit/cc67b2a0e7fb517527a4cb6b16612776468da57b))
* kebab-case filenames ([6c0ef7a](https://github.com/GSTJ/react-native-code-push-plugin/commit/6c0ef7aa4ac7867692554396b85ea25a28967587))

### Documentation

* **ci:** note the check-approval gate on release PRs ([#23](https://github.com/GSTJ/react-native-code-push-plugin/issues/23)) ([3330f5e](https://github.com/GSTJ/react-native-code-push-plugin/commit/3330f5e4adb50be6ba2ae2dc0ca37ea6bf2d85ee))
* say which SDKs prebuild is tested against ([641ad2c](https://github.com/GSTJ/react-native-code-push-plugin/commit/641ad2c0a19c12bc039e1068fa1be734a66b26aa)), references [#import](https://github.com/GSTJ/react-native-code-push-plugin/issues/import)
* **tooling:** refresh the config comments for 1.2.0 ([39242cc](https://github.com/GSTJ/react-native-code-push-plugin/commit/39242cc08414d56cf6cee27e47b3e6d06225efc2))

### Build System

* **deps:** bump the magic packages to 1.1.0 ([327fa39](https://github.com/GSTJ/react-native-code-push-plugin/commit/327fa39b42244b82544a4adbebf15d7e1e2af00b))
* **deps:** bump the magic packages to 1.2.0 ([39b11d7](https://github.com/GSTJ/react-native-code-push-plugin/commit/39b11d79f2320d6699794aba2f678e83b320a117))
* **deps:** move to pnpm and swap eslint/prettier for the magic stack ([8a40864](https://github.com/GSTJ/react-native-code-push-plugin/commit/8a40864d1e60955113686e74861b72fd9cfab535))

### Continuous Integration

* call the shared workflow by tag instead of [@main](https://github.com/main) ([#29](https://github.com/GSTJ/react-native-code-push-plugin/issues/29)) ([46cc903](https://github.com/GSTJ/react-native-code-push-plugin/commit/46cc9036c0d029acc16bca175cec23e346d5f20b))
* **lint:** make a stale disable directive fail the build ([fd29026](https://github.com/GSTJ/react-native-code-push-plugin/commit/fd290262c729d166cfed553980b9576ae585b4a3))
* run the checks through GSTJ/magic and pnpm ([2a13c39](https://github.com/GSTJ/react-native-code-push-plugin/commit/2a13c39abb7af83b613d348a1e441cf6121b92bd))

### Chores

* extend the shared renovate preset ([cbf6fd2](https://github.com/GSTJ/react-native-code-push-plugin/commit/cbf6fd2ee2d333c3ac904e8c1c5abdc21cc0aadf))
* **tooling:** adopt the magic oxlint and oxfmt configs ([84a44dc](https://github.com/GSTJ/react-native-code-push-plugin/commit/84a44dc9582a383d118aed5e9a07ad6e518b51b2))
* **tooling:** drop the workarounds 1.1.0 made unnecessary ([46dc95b](https://github.com/GSTJ/react-native-code-push-plugin/commit/46dc95b5e93471f19561bccf0d4fad09bc8895ec))

## [1.0.11](https://github.com/GSTJ/react-native-code-push-plugin/compare/v1.0.10...v1.0.11) (2026-07-27)

### Continuous Integration

* say what to do when the release PR can't be opened ([#21](https://github.com/GSTJ/react-native-code-push-plugin/issues/21)) ([aa1e9d5](https://github.com/GSTJ/react-native-code-push-plugin/commit/aa1e9d5392eb5e8a20660d0329ba4c9fc5391794))

## [1.0.10](https://github.com/GSTJ/react-native-code-push-plugin/compare/v1.0.9...v1.0.10) (2026-07-27)

### Bug Fixes

* **release:** keep the changelog headings in the tag message ([0c6c8c1](https://github.com/GSTJ/react-native-code-push-plugin/commit/0c6c8c1b740858654b4ada1a062874be9302db22))

### Continuous Integration

* land release bumps through a PR instead of pushing to master ([#19](https://github.com/GSTJ/react-native-code-push-plugin/issues/19)) ([a7016d2](https://github.com/GSTJ/react-native-code-push-plugin/commit/a7016d264e5a4b14b1bdb8b3e9fe788e1357b60f))

## [1.0.9](https://github.com/GSTJ/react-native-code-push-plugin/compare/v1.0.8...v1.0.9) (2026-07-26)

### Bug Fixes

* **deps:** declare @babel/core ([#16](https://github.com/GSTJ/react-native-code-push-plugin/issues/16)) ([c1e6cf5](https://github.com/GSTJ/react-native-code-push-plugin/commit/c1e6cf53288f160121d7a8a32335958ed0997e8d))

### Documentation

* note App Center retirement and require CodePushServerURL ([#14](https://github.com/GSTJ/react-native-code-push-plugin/issues/14)) ([4e98a22](https://github.com/GSTJ/react-native-code-push-plugin/commit/4e98a223a1f1db960e5cfff3a1d297c5381d8d29))

### Continuous Integration

* add CI, CodeQL and release automation ([#18](https://github.com/GSTJ/react-native-code-push-plugin/issues/18)) ([09eeee1](https://github.com/GSTJ/react-native-code-push-plugin/commit/09eeee1e38d4031bbb39073c48e69b74382025f5)), references [#11](https://github.com/GSTJ/react-native-code-push-plugin/issues/11) [#14](https://github.com/GSTJ/react-native-code-push-plugin/issues/14)
* write the npm token in the release step ([5de4211](https://github.com/GSTJ/react-native-code-push-plugin/commit/5de4211eac5acc8ef3e4a75f381b51d50e4b96a9))

### Chores

* refresh yarn.lock to clear dev-only advisories ([#15](https://github.com/GSTJ/react-native-code-push-plugin/issues/15)) ([c6c05a3](https://github.com/GSTJ/react-native-code-push-plugin/commit/c6c05a34be3e9b8131ea08294d09ca55f433f536))
* scope resolutions to clear 6 dev-only Dependabot alerts ([#17](https://github.com/GSTJ/react-native-code-push-plugin/issues/17)) ([367e340](https://github.com/GSTJ/react-native-code-push-plugin/commit/367e3409db39bb82425d037f8746f826a19b2e20))

## [1.0.8](https://github.com/GSTJ/react-native-code-push-plugin/compare/1.0.7...v1.0.8) (2026-07-25)

### Features

- support self-hosted codepush servers ([#11](https://github.com/GSTJ/react-native-code-push-plugin/issues/11))

### Bug Fixes

- let node resolve the codepush gradle paths ([#12](https://github.com/GSTJ/react-native-code-push-plugin/issues/12))

## [1.0.7](https://github.com/GSTJ/react-native-code-push-plugin/compare/1.0.6...1.0.7) (2024-02-08)

### Bug Fixes

- kotlin/java semicolon build error ([#7](https://github.com/GSTJ/react-native-code-push-plugin/issues/7))

## 1.0.6 (2024-01-22)

### Features

- Expo SDK 50 support ([#5](https://github.com/GSTJ/react-native-code-push-plugin/issues/5))

### Bug Fixes

- Expo SDK 49 build error

## 1.0.2 (2023-11-06)

### Documentation

- update the interim README

## 1.0.0 (2023-11-06)

### Features

- Expo SDK 49 support
