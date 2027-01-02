# Before publishing

This repository is for public examples. Use fictional inputs. Keep commercial code, supplier prices, buyer records, email, drawings and recordings in a separate private workspace.

## Enable the local check

In a **fresh clone** with Node.js 24, first check whether you already use a hook manager. If so, add the guard command to that manager instead of replacing it.

~~~sh
git config --get core.hooksPath
git config --local core.hooksPath .githooks
git hook run pre-commit
~~~

The hook reads the staged Git blobs. Editing the working copy after staging does not change what gets checked. Run the controls or inspect the complete index without making a commit.

~~~sh
node .github/test-guard.cjs
node .github/public-guard.cjs --all
~~~

The guard rejects sensitive paths, unreviewed media and exports, private-key headers, common token patterns, credential assignments, unexpected binary files, symbolic links and submodules. Existing public data fixtures, if any, are pinned by path and exact Git blob ID. A change to a fixture requires a fresh review. Never add a private file to the exceptions.

When [Gitleaks](https://github.com/gitleaks/gitleaks) is on your PATH, the hook runs a second scan of staged changes. CI also scans all fetched Git history using a checksum-verified release. It reports a failure without printing the matching secret. Run Gitleaks locally with redaction to investigate.

~~~sh
gitleaks git --redact=100 --log-opts=--all .
~~~

## What the checks can and cannot do

The local hook must be enabled for each new clone. Web edits, API pushes and clients that skip Git hooks can reach GitHub before CI runs. A failed check cannot recall an exposed credential. Revoke or rotate it immediately and coordinate cleanup. Avoid posting matching lines, file contents or tokens in an issue.

Patterns cannot identify every business rule hidden in ordinary source code. Review the staged diff locally before publishing. Keep generated customer documents and proprietary implementations outside this checkout.

## Routine checks

The [public health workflow](workflows/public-health.yml) runs on pushes, pull requests targeting main, weekly and on manual dispatch. Its token only has read access to repository contents. The README badge follows main. A passing badge applies to the work actually performed in that workflow.

本機檢查只讀 Git 暫存區。每份新複本需要另行啟用。網頁或 API 直接提交時，遠端檢查會在推送後才執行。請只提交虛構資料，發現金鑰外洩時應立即停用並換發。
