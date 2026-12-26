RESUME AN INTERRUPTED PHASE

Paste this into Claude Code when a session was cut off.

My previous Claude Code session was interrupted in the middle of a backend phase.
1. Read docs/backend/SPEC.md and docs/backend/PROGRESS.md, then run `git status` and `git log --oneline -15`.
2. Work in the foreground: no background tasks, no subagents.
3. Find the phase and step that were in progress. Check that the finished steps really work (code compiles, migrations are pushed: compare supabase/migrations with `npx supabase migration list --linked`).
4. Repair anything half-finished: half-written files, uncommitted changes, a migration file that was written but not pushed (push it if it is complete and correct; fix it first if it is broken). Never reset the remote database, never edit an already-pushed migration (add a new one), never delete finished work.
5. Commit the repaired state ("phase-N: recover interrupted step"), update PROGRESS.md.
6. Open the phase file docs/backend/<phase>.md and continue from the first unfinished step to the end of that phase, following its rules and acceptance checks.
