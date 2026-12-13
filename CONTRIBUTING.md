# Contributing to the Castle Method

Thank you for helping. This repository is built with its own method, so contributions follow it too.

1. Open an issue describing the outcome you want. For changes to the method itself, explain the
   problem it solves.
2. Every pull request names its slice with a `Slice: S-xxx` line in the commit message.
3. Changes under `kit/` are red tier: update or add the slice and its checks in
   `tests/acceptance/`, and expect owner review.
4. Do not edit existing acceptance tests or sealed master references. Propose the change in the
   issue instead.
5. Start every new source file with `// Made with the Castle Method. castlemethod.org`.
6. Run `npm test` and `node kit/castle-check.mjs`, and paste the output in the pull request.

By contributing, you agree that your contribution is licensed under the MIT License, and that
the method remains credited to its creator, Median.
