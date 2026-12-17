# Changelog

## [Unreleased]

### Fixed, 2026-12-17

- [W] The page no longer says "Nothing was sent" when a later group fails after an earlier one went out; it names the groups already sent (`tests/sweep.offline.test.mjs`).
- [W] An NFD name with no verified address gets a plain message in the page and in `scan.py`, not a TypeError or KeyError.
- [W] `group.py` builds no group when every token in it was skipped; that group of begin and end alone could only fail at the guard.

### Added, 2026-12-17

- [W] `tests/test_scan.py` and `tests/sweep.offline.test.mjs`: tests that need neither network nor SDKs (4 and 5 passed).
- [R] CI on Ubuntu and Windows for the Python and Node tests; Dependabot for pip, npm and actions.

### Added, 2026-12-16

- [W] An MIT `LICENSE` file, so the public code may be reused; README's Licence section says so.

### Changed, 2026-12-14

- [R] README and page say the page offers every token with a Tinyman ALGO pool, not only dust.
- [R] README and page say "spendable ALGO" where the contract checks spendable ALGO.
- [R] README names the tests by their full names.
- [R] README commands use forward slashes, so Git Bash can read them.
- [R] README serves the page to this computer only, so other machines cannot fetch `.env`.
- [R] README says what is needed to run, how to make `.env`, which guard the page test uses, and that there is no licence file.
- [R] README lists `PROOF.idm` and its test.
- [R] `package.json` description mentions the wallet library that only the page loads.
