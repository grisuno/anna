export PATH := $(HOME)/.foundry/bin:$(PATH)

.PHONY: install test contracts-test cli-test node-test build demo mutants e2e typecheck no-rce package

install:
	python3 -m venv .venv
	.venv/bin/pip install -e "cli[chain,crypto,test]"
	npm install

no-rce:
	.venv/bin/python scripts/check_no_rce.py

package:
	.venv/bin/python -m build cli

contracts-test:
	cd contracts && forge test

cli-test:
	.venv/bin/python -m pytest cli

node-test:
	npm run test --workspaces --if-present

typecheck:
	npm run typecheck --workspaces --if-present

test: no-rce contracts-test cli-test node-test

build:
	npm run build --workspaces --if-present

demo:
	scripts/demo_f0.sh

mutants:
	.venv/bin/python scripts/mutants.py

e2e:
	scripts/e2e_local.sh

e2e-browser:
	scripts/e2e_browser.sh

interop:
	scripts/interop_crypto.sh
	scripts/interop_torrent.sh
