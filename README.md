[![Coverage Status](https://coveralls.io/repos/github/aaponi/softwareDesignCIassignment/badge.svg?branch=main)](https://coveralls.io/github/aaponi/softwareDesignCIassignment?branch=main)


This repository contains the unit tests for the ten functions selected in the test plan
(part 1): `toNumber`, `ceil`, `chunk`, `isEmpty`, `add`, `reduce`, `filter`, `get`, `clamp`, `toInteger`.
The library under test is the course library <https://github.com/otula/COMP.SE.200-2024-2025-1>.

## Layout

```
src/                  the utility library under test
test/unit/            test suites (*.test.js)
test/helpers/         generates synthetic test data
.github/workflows/    GitHub Actions workflow (ci.yml)
.c8rc.json etc.	      config files
```

## Run the tests locally

Requirements: Git and Node.js 20.19 or newer

```
npm ci                 # install the exact package versions from package-lock.json
npm test               # run all tests (console output)
npm run coverage       # tests under c8: console report, coverage/index.html, coverage/lcov.info, reports/test-report.html
npm run coverage:money # second gate: lines >= 95 % for add, ceil, reduce and toNumber (run after npm run coverage)
npm run coverage:all   # informational coverage of the whole library (not a quality gate)
```

Open `coverage/index.html` for the coverage report and `reports/test-report.html` for the test report.
`npm run coverage` exits with an error if a test fails or a threshold in `.c8rc.json` is missed
(per selected file: lines >= 90 %, branches >= 80 %, functions = 100 %)

## Test suites and ids

| Suite prefix | Meaning |
|---|---|
| `[Phase 1 plan] chunk`, `[Phase 1 plan] ceil` | Exactly the cases of the submitted plan, section 4.2 (`UT-CHUNK-01` to `10`, `UT-CEIL-01` to `08`) |
| `[AI-generated] chunk`, `[AI-generated] ceil` | Generated with an AI tool and reviewed (`AI-CHUNK-*`, `AI-CEIL-*`) |
| `[Phase 2 added] <function>` | Designed during implementation for the other eight functions (`UT-TONUMBER`, `UT-ISEMPTY`, `UT-ADD`, `UT-REDUCE`, `UT-FILTER`, `UT-GET`, `UT-CLAMP`, `UT-TOINTEGER`) |

## Continuous integration

`.github/workflows/ci.yml` runs on every push and pull request on Node.js 20 and 22: check out, install Node and packages
(`npm ci`), run `npm run coverage`, check the stricter threshold for the money-related files, upload the HTML test report as an
artifact, and (Node 22 only) send `coverage/lcov.info` to Coveralls with the official action. 
