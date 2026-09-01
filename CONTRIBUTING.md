# Contributing Guide - Linpack Club Website

This is how we work on this repo. Follow it for every change, no exceptions - `main` is protected, so all code goes in through a pull request (PR).

---

## 1. Before You Start

1. Clone the repo (only once):
   ```bash
   git clone https://github.com/LinpackClub/Linpack-website.git
   cd Linpack-website
   ```
2. Always pull the latest `main` before starting new work:
   ```bash
   git checkout main
   git pull origin main
   ```

---

## 2. Branch Naming

Never commit directly to `main`. Create a new branch for every task/feature.

**Format:** `type/your-name-short-description`

| Type | Use for |
|---|---|
| `feature/` | New feature or page |
| `fix/` | Bug fix |
| `ui/` | Styling/UI-only changes |
| `chore/` | Config, docs, cleanup, non-feature work |

**Examples:**
```bash
git checkout -b feature/neeraj-event-calendar-ui
git checkout -b fix/palak-attendance-checkin-bug
git checkout -b ui/mohit-navbar-redesign
git checkout -b chore/hanish-update-readme
```

Keep it lowercase, hyphen-separated, no spaces.

---

## 3. Making Commits

**Commit often, in small logical chunks** - not one giant commit at the end.

**Format:**
```
type: short description in present tense
```

| Type | Meaning |
|---|---|
| `feat` | New feature |
| `fix` | Bug fix |
| `style` | CSS/UI only, no logic change |
| `refactor` | Code restructure, no behavior change |
| `docs` | Documentation |
| `chore` | Config, deps, misc |

**Examples:**
```bash
git add .
git commit -m "feat: add calendar grid component"
git commit -m "fix: correct timezone offset in event dates"
git commit -m "style: adjust spacing on chatbot input"
```

**Rules:**
- One logical change per commit (don't mix a bug fix with a new feature in the same commit)
- Write commit messages in present tense ("add", not "added")
- No commit messages like `"update"`, `"fix stuff"`, `"asdf"` - be specific

---

## 4. Pushing Your Branch

```bash
git push origin feature/neeraj-event-calendar-ui
```

First push on a new branch, Git will give you the exact command - just copy-paste it if `git push` alone errors out.

---

## 5. Opening a Pull Request (PR)

1. Go to the repo on GitHub - you'll see a banner "Compare & pull request" for your branch. Click it.
   (Or: Pull Requests tab → New Pull Request → select your branch)
2. **Base:** `main` ← **Compare:** your branch
3. Fill in the PR:
   - **Title:** same style as commit messages, e.g. `feat: event calendar UI`
   - **Description:** what you built, what's left to do (if anything), how to test it, and a screenshot/GIF if it's UI work
4. Assign the tech co-lead (me) as reviewer
5. Submit

**PR checklist before you open it:**
- [ ] Code runs locally with no errors
- [ ] No `console.log` / debug leftovers
- [ ] No unrelated files changed
- [ ] Pulled latest `main` and merged/rebased if it's behind

---

## 6. After Review

- If changes are requested: make them on the **same branch**, commit, and push - the PR updates automatically. Don't open a new PR.
- Once approved, the PR gets merged into `main` by the reviewer.
- After merging, delete your branch (GitHub will prompt you) and start your next task from a fresh `main`:
  ```bash
  git checkout main
  git pull origin main
  git checkout -b feature/next-task-name
  ```

---

## 7. If Your Branch Falls Behind `main`

If `main` has moved on while you were working:
```bash
git checkout main
git pull origin main
git checkout feature/your-branch
git merge main
```
Fix any conflicts it flags, commit, and push again.

---

## Quick Reference

```bash
# Start new work
git checkout main
git pull origin main
git checkout -b feature/your-task

# While working
git add .
git commit -m "feat: what you did"
git push origin feature/your-task

# Then open a PR on GitHub → main
```

**Golden rule:** small branches, small PRs, clear messages. Easier to review, easier to fix if something breaks.
