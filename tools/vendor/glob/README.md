Private CommonJS adapter for the glob 7 API used by rimraf 3 through ESLint. glob 7 has no release that fixes GHSA-c6wh-w8c3-cv3g. The adapter delegates to patched glob 14.0.6 while preserving the callable callback entrypoint, sync matching, sorted results, nonull, and braces counting as magic.

This package is development tooling and is excluded from the published plugin. Bump its version when its source changes so cached installs pick up the adapter.
