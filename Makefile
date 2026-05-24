PURS ?= purs
NODE ?= node

.PHONY: all compiler-proof build test clean

all: build

compiler-proof:
	$(PURS) --version
	$(NODE) --version

build:
	$(PURS) compile src/Main.purs -o output

test: build
	NODE=$(NODE) BIN=bin/stakeholder.mjs tests/test_cli.sh

clean:
	rm -rf output
