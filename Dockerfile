# Docker validation is intentionally deferred for this M1-safe local PureScript tranche.
# The native validation lane uses Homebrew PureScript plus local Node on macOS.
FROM alpine:3.20
CMD ["sh", "-c", "echo 'Docker validation deferred for purescript-stakeholder'; exit 1"]
