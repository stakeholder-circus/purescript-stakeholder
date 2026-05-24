# First push families

This local tranche ports the deterministic family-focus contract into a compiled PureScript catalog with a Node CLI runner.

| Family group | PureScript path | Source reference | Parity class |
| --- | --- | --- | --- |
| classic-six | `src/Main.purs` | current deterministic CLI family registry and smoke-contract shape | dedicated |
| modern-core | `src/Main.purs` | current deterministic CLI family registry and smoke-contract shape | dedicated |
| later families | `src/Main.purs` | grouped fallback policy in current deterministic repos | grouped fallback |
| CLI contract | `src/Main.purs`, `bin/stakeholder.mjs`, `tests/test_cli.sh` | small-tranche smoke contract | deterministic |
| experimental provider | `bin/stakeholder.mjs`, `tests/test_cli.sh` | fail-fast provider policy in current deterministic repos | explicit fail-fast |

Rust and Java remain canonical behavioral anchors; this PureScript tranche is local-only and native-validated.
