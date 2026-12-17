---
name: git-branch-and-merge
description: Branch, commit, push and fast-forward merge in this repository on Windows, including when git and gh are portable installs.
---

# Git branch and merge

The git repository root is the folder that contains `package.json` and `.github/`. Run git from there. If `git` or `gh` is not on PATH, the per-user portable installs can be added for the current command:
```powershell
$b="$env:LOCALAPPDATA\Programs"; $env:Path="$b\MinGit\cmd;$b\gh\bin;$env:Path"; $env:GIT_TERMINAL_PROMPT='0'
```

1. New work: `git switch main`, then `git switch -c feature/<name>`.
2. Commit only when the user asks. Stage with `git add -A`, check `git status --short`, and make sure `.env` and `snapshots/win32/` are not included.
3. Commit message ends with the trailer:
   `Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>`
4. Push: `git push -u origin feature/<name>`. Authentication uses the gh credential helper (set up once with `gh auth setup-git`).
5. Merge locally when asked: `git switch main; git merge --ff-only feature/<name>; git push origin main`.
6. Verify with `git ls-remote --heads origin` and `git status -sb`.

Notes: git writes progress to stderr, so PowerShell shows a NativeCommandError banner even on success; read the actual text. Never force-push. Never merge or push without being asked.
