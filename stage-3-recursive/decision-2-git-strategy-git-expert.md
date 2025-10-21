# Recursive MoE Decision: Git Commit Strategy
## Expert: git-genius

### Git History Philosophy

**Core Principle**: Git history is a **communication tool for future developers**, including your future self. The best git history tells a clear story of *why* decisions were made, not just *what* changed.

For MoE workflows specifically, git history must answer three critical questions:

1. **Attribution**: "Which expert recommended this approach?"
2. **Confidence**: "How certain were we when we made this decision?"
3. **Traceability**: "When did this recommendation diverge from the consensus?"

**Git's Purpose in MoE Context**:
- **Audit trail**: Complete record of decision evolution (who, what, when, why)
- **Archaeological tool**: `git blame`, `git log --grep`, `git bisect` must remain useful
- **Collaboration enabler**: PRs, code review, merge conflict resolution
- **Rollback mechanism**: Selective undo of specific stages/experts

The challenge: MoE generates **highly structured, multi-stage, multi-author content**. Traditional git workflows assume single-author, linear progression. We need a strategy that preserves MoE's parallelism while maintaining git's linearity.

---

### Option Analysis

#### Option 1: Bundled Feature Commit
**Single commit per MoE workflow** - All Stage outputs committed together

**History Quality**: 7/10
- ✅ Clean git log (1 commit per analysis)
- ✅ Atomic feature units (entire MoE run)
- ❌ Large diffs (8 stages × n experts)
- ❌ Hard to cherry-pick specific stages

**Audit Trail**: Good
- ✅ Complete MoE run is traceable as single unit
- ✅ Can identify "MoE analysis for decision X"
- ⚠️ Requires commit message to encode all metadata
- ❌ Can't trace individual expert contributions via git blame

**Debugging**: Moderate
- ✅ `git log --grep="MoE: Database selection"` finds complete analysis
- ❌ `git blame` shows entire MoE, not specific expert
- ❌ Can't rollback Stage 6 while keeping Stage 1-5
- ✅ `git bisect` works well (one commit = one feature)

**Example Commit Message**:
```
feat(moe): implement PostgreSQL vs MongoDB decision

MoE analysis completed with strong consensus (82% confidence)
across 5 experts. Recommendation: PostgreSQL for ACID guarantees.

Experts consulted:
- database-engineer (90% confidence) → PostgreSQL
- api-architect (85% confidence) → PostgreSQL
- pragmatic-programmer (75% confidence) → PostgreSQL
- cloud-architect (80% confidence) → MongoDB
- performance-expert (85% confidence) → PostgreSQL

Consensus: 4/5 for PostgreSQL
Overall confidence: 82%

MoE-Output-Files:
- stage-1-divergence/database-engineer-analysis.md
- stage-1-divergence/api-architect-analysis.md
- stage-1-divergence/pragmatic-programmer-analysis.md
- stage-1-divergence/cloud-architect-analysis.md
- stage-1-divergence/performance-expert-analysis.md
- stage-2-convergence/moe-convergence-database-selection.md

Co-authored-by: MoE Framework <moe@lumina>
```

**Git Trailers** (machine-readable):
```
MoE-Consensus: 82%
MoE-Experts: 5
MoE-Stage: complete
MoE-Decision: postgresql
MoE-Timestamp: 2025-10-20T15:30:00Z
```

---

#### Option 2: Per-Expert Commits
**One commit per expert analysis** - Fine-grained expert attribution

**History Quality**: 4/10
- ❌ Very noisy git log (5-8 commits per analysis)
- ❌ Breaks atomic feature principle
- ✅ Fine-grained attribution via git log
- ⚠️ Requires careful ordering (all Stage 1 experts → Stage 2 synthesis)

**Audit Trail**: Excellent
- ✅ Perfect expert attribution via `git blame`
- ✅ Can trace exact expert contributions
- ✅ Each expert's analysis is individually versioned
- ❌ Hard to see "complete MoE run" at a glance

**Debugging**: Hard
- ❌ `git log` polluted with many small commits
- ✅ `git blame` shows exact expert for each line
- ✅ Can revert specific expert's analysis
- ❌ `git bisect` struggles (which commit in 8 broke things?)
- ❌ PR reviews become overwhelming (8+ commits)

**Example Commit Messages**:
```
feat(moe): database selection - expert 1/5 (database-engineer)

Expert: database-engineer
Confidence: 90%
Recommendation: PostgreSQL for ACID guarantees

MoE-Stage: 1-divergence
MoE-Expert: database-engineer
MoE-Confidence: 90%
```

```
feat(moe): database selection - expert 2/5 (api-architect)

Expert: api-architect
Confidence: 85%
Recommendation: PostgreSQL for schema enforcement

MoE-Stage: 1-divergence
MoE-Expert: api-architect
MoE-Confidence: 85%
```

*(Repeat for all 5 experts, then convergence commit)*

**Problem**: Git log becomes:
```
* feat(moe): database selection - convergence
* feat(moe): database selection - expert 5/5
* feat(moe): database selection - expert 4/5
* feat(moe): database selection - expert 3/5
* feat(moe): database selection - expert 2/5
* feat(moe): database selection - expert 1/5
* feat(moe): database selection - initiate
```

7 commits for one decision. Multiply by 10 analyses = 70 commits. Unmanageable.

---

#### Option 3: Per-Stage Commits
**Commit after each stage** - Balanced granularity

**History Quality**: 8/10
- ✅ Moderate git log size (2-3 commits per analysis)
- ✅ Logical progression (divergence → convergence → synthesis)
- ✅ Stage boundaries are meaningful units
- ✅ Easy to understand workflow progression

**Audit Trail**: Good
- ✅ Stage-level traceability
- ✅ Can identify when divergence completed
- ✅ Convergence commit shows final recommendation
- ⚠️ Expert attribution in commit message, not git blame

**Debugging**: Easy
- ✅ `git log --grep="Stage 2"` finds all convergence analyses
- ✅ Can rollback to "after divergence, before convergence"
- ✅ PR reviews manageable (2-3 commits)
- ✅ `git bisect` works well (clear stage boundaries)
- ✅ Can revert specific stages

**Example Commit Messages**:
```
feat(moe): database selection - Stage 1 (divergence)

5 experts analyzed PostgreSQL vs MongoDB decision.
All expert analyses completed in parallel.

Experts:
- database-engineer: PostgreSQL (90% confidence)
- api-architect: PostgreSQL (85% confidence)
- pragmatic-programmer: PostgreSQL (75% confidence)
- cloud-architect: MongoDB (80% confidence)
- performance-expert: PostgreSQL (85% confidence)

Files:
- stage-1-divergence/database-engineer-analysis.md
- stage-1-divergence/api-architect-analysis.md
- stage-1-divergence/pragmatic-programmer-analysis.md
- stage-1-divergence/cloud-architect-analysis.md
- stage-1-divergence/performance-expert-analysis.md

MoE-Stage: 1-divergence
MoE-Experts: 5
MoE-Timestamp: 2025-10-20T15:20:00Z
```

```
feat(moe): database selection - Stage 2 (convergence)

Convergence analysis shows strong consensus (82%) for PostgreSQL.

Key insights:
- 4/5 experts recommend PostgreSQL
- ACID guarantees critical for financial data
- Schema enforcement reduces bugs
- Cloud-architect's MongoDB vote noted for future caching

Recommendation: Use PostgreSQL as primary database.

Files:
- stage-2-convergence/moe-convergence-database-selection.md

MoE-Stage: 2-convergence
MoE-Consensus: 82%
MoE-Recommendation: postgresql
MoE-Timestamp: 2025-10-20T15:30:00Z
```

**Git log output**:
```
* feat(moe): database selection - Stage 2 (convergence)
* feat(moe): database selection - Stage 1 (divergence)
```

Clean, understandable, traceable.

---

#### Option 4: Squashed Single Commit
**Squash all work into one final commit** - Ultra-clean history

**History Quality**: 6/10
- ✅ Ultra-clean git log (1 commit total)
- ✅ No clutter
- ❌ Loses intermediate stage progression
- ❌ Can't see divergence → convergence evolution

**Audit Trail**: Poor
- ❌ No intermediate stage history
- ❌ All expert work appears as single snapshot
- ❌ Can't trace when divergence completed
- ⚠️ Must encode everything in commit message

**Debugging**: Hard
- ✅ `git log` is pristine
- ❌ No intermediate states for rollback
- ❌ Can't identify "convergence failed at Stage 2"
- ❌ Can't cherry-pick divergence work separately
- ❌ `git bisect` less useful (coarse granularity)

**Example Commit Message**:
```
feat(moe): implement database selection decision

MoE analysis completed: PostgreSQL selected with 82% consensus.

Process:
- Stage 1: 5 experts analyzed in parallel
- Stage 2: Convergence analysis synthesized recommendations
- Stage 3: Final recommendation documented

Result: PostgreSQL for ACID guarantees and schema enforcement.

Experts: database-engineer (90%), api-architect (85%),
pragmatic-programmer (75%), cloud-architect (80% - dissent),
performance-expert (85%)

MoE-Consensus: 82%
MoE-Experts: 5
MoE-Decision: postgresql
```

**Problem**: Loses the *process* of how MoE works. Can't see divergence vs convergence stages.

---

### MoE Audit Trail Requirements

**Critical metadata that MUST be preserved**:

1. **Expert Attribution**
   - Who analyzed what?
   - What was their confidence?
   - Did they dissent from consensus?

2. **Stage Progression**
   - When did divergence complete?
   - When did convergence happen?
   - Were there recursive analyses?

3. **Confidence Evolution**
   - Initial expert confidences
   - Consensus percentage
   - Final decision threshold (95%/80%/60%)

4. **Decision Traceability**
   - Why was this decision made?
   - What alternatives were considered?
   - What was the vote split?

5. **Temporal Context**
   - When was analysis run?
   - How long did convergence take?
   - What triggered the analysis?

**Git mechanisms to preserve this**:

✅ **Commit messages**: Human-readable narrative
✅ **Git trailers**: Machine-readable metadata
✅ **File structure**: `stage-1-divergence/`, `stage-2-convergence/`
✅ **Tags**: `moe/database-selection/v1`
✅ **Branches**: `moe/database-selection` merged to `main`

**What git blame must show**:
- Opening any expert analysis file → shows the stage commit, not squashed commit
- Viewing convergence report → shows convergence commit with consensus %
- Checking synthesis → shows final commit with decision

---

### Recommendation

**Strategy**: **Per-Stage Commits** (Option 3)

**Confidence**: 92%

**Rationale**:

**Why Per-Stage Commits wins**:

1. **Optimal Granularity**
   - Not too fine (per-expert spam)
   - Not too coarse (squashed loss of context)
   - Stages are natural workflow boundaries

2. **Git History Tells MoE Story**
   ```
   * Stage 2: Convergence (82% consensus → PostgreSQL)
   * Stage 1: Divergence (5 experts analyzed)
   ```
   Anyone reading git log understands the MoE process.

3. **Rollback Precision**
   - Can revert convergence, keep divergence
   - Can cherry-pick divergence to another branch
   - Can debug "convergence failed" by checking Stage 2 commit

4. **PR Review Friendly**
   - Reviewers see: "Stage 1 commit" (expert analyses) + "Stage 2 commit" (synthesis)
   - Easy to review in logical chunks
   - Comments can target specific stages

5. **Git Archeology Works**
   ```bash
   # Find all database decisions
   git log --grep="database selection"

   # See when convergence happened
   git log --grep="Stage 2.*convergence"

   # Bisect to find when MoE started recommending X
   git bisect start
   git bisect bad HEAD
   git bisect good moe/v1.0
   ```

6. **Preserves Expert Attribution**
   - Commit message lists all experts + confidences
   - File structure shows expert files
   - Git blame on expert file → shows stage commit → see all context

**When to use Per-Stage**:
- ✅ All standard MoE workflows
- ✅ 1-8 stage analyses
- ✅ Any decision requiring audit trail

**When to use alternatives**:
- **Bundled Feature**: Experimental 1-stage "quick poll" MoE (no stages)
- **Per-Expert**: Never (too noisy)
- **Squashed**: Never for production MoE (loses audit trail)

---

### Example Metadata Encoding

**Per-Stage Commit Structure**:

```
feat(moe): [decision-name] - Stage [N] ([stage-name])

[Human-readable summary of what happened in this stage]

[Key insights or expert votes]

[Files added/modified]

[Git trailers for machine parsing]
```

**Stage 1 Commit Template**:
```
feat(moe): database selection - Stage 1 (divergence)

5 experts analyzed PostgreSQL vs MongoDB in parallel.

Expert votes:
- database-engineer: PostgreSQL (90% confidence)
- api-architect: PostgreSQL (85% confidence)
- pragmatic-programmer: PostgreSQL (75% confidence)
- cloud-architect: MongoDB (80% confidence) [DISSENT]
- performance-expert: PostgreSQL (85% confidence)

Files added:
- stage-1-divergence/database-engineer-analysis.md
- stage-1-divergence/api-architect-analysis.md
- stage-1-divergence/pragmatic-programmer-analysis.md
- stage-1-divergence/cloud-architect-analysis.md
- stage-1-divergence/performance-expert-analysis.md

MoE-Stage: 1-divergence
MoE-Decision-ID: database-selection
MoE-Experts: 5
MoE-Timestamp: 2025-10-20T15:20:00Z
MoE-Framework-Version: 1.0.0
```

**Stage 2 Commit Template**:
```
feat(moe): database selection - Stage 2 (convergence)

Strong consensus (82%) achieved for PostgreSQL.

Consensus breakdown:
- Agreement: 4/5 experts (80%)
- Confidence-weighted: 82%
- Threshold: ✅ Exceeds 80% (validated)

Key decision factors:
1. ACID guarantees critical for financial data
2. Schema enforcement reduces bugs
3. Mature ecosystem for complex queries

Dissenting opinion (cloud-architect) noted:
- MongoDB better for future caching layer
- Recommendation: Use PostgreSQL primary, MongoDB for cache

Final recommendation: **PostgreSQL as primary database**

Files added:
- stage-2-convergence/moe-convergence-database-selection.md

MoE-Stage: 2-convergence
MoE-Decision-ID: database-selection
MoE-Consensus: 82%
MoE-Recommendation: postgresql
MoE-Threshold: validated-80
MoE-Timestamp: 2025-10-20T15:30:00Z
```

**Optional Stage 3 Commit** (if recursive MoE triggered):
```
feat(moe): database selection - Stage 3 (recursive-moe)

Consensus below 95%, triggered recursive analysis on:
"PostgreSQL connection pooling strategy"

3 specialists consulted (db-expert, devops-expert, perf-expert).
Recommendation: PgBouncer with transaction pooling.

Files added:
- stage-3-recursive/connection-pooling-analysis.md

MoE-Stage: 3-recursive
MoE-Decision-ID: database-selection
MoE-Recursive-Topic: connection-pooling
MoE-Timestamp: 2025-10-20T15:45:00Z
```

---

### Git Workflow Integration

**Complete MoE → Git Flow**:

```bash
# 1. Create MoE decision branch
git checkout -b moe/database-selection

# 2. Run Stage 1 (divergence)
./lumina analyze "PostgreSQL vs MongoDB" --experts=5

# 3. Commit Stage 1
git add stage-1-divergence/
git commit -m "$(cat <<'EOF'
feat(moe): database selection - Stage 1 (divergence)

[... full commit message ...]

MoE-Stage: 1-divergence
MoE-Experts: 5
MoE-Timestamp: 2025-10-20T15:20:00Z
EOF
)"

# 4. Run Stage 2 (convergence)
./lumina converge stage-1-divergence/

# 5. Commit Stage 2
git add stage-2-convergence/
git commit -m "$(cat <<'EOF'
feat(moe): database selection - Stage 2 (convergence)

[... full commit message ...]

MoE-Stage: 2-convergence
MoE-Consensus: 82%
MoE-Recommendation: postgresql
EOF
)"

# 6. Tag the decision
git tag -a moe/database-selection/v1 -m "MoE Decision: PostgreSQL (82% confidence)"

# 7. Merge to main
git checkout main
git merge --no-ff moe/database-selection -m "Merge MoE analysis: database selection"

# 8. Push
git push origin main --follow-tags
```

**Result**: Clean, traceable, auditable git history that preserves the MoE process.

---

### Edge Cases

**Scenario 1: Convergence fails, requires re-analysis**
```bash
# Stage 2 showed low consensus (45%)
git commit -m "feat(moe): database selection - Stage 2 (convergence-failed)"

# Add more experts, re-run Stage 1
git add stage-1-divergence/expert-6-analysis.md
git commit -m "feat(moe): database selection - Stage 1b (expanded-pool)"

# Re-run convergence
git add stage-2-convergence/
git commit --amend  # Update Stage 2 commit with new consensus
```

**Scenario 2: Recursive MoE triggered**
```bash
# Each recursive analysis gets its own stage commits
git commit -m "feat(moe): database selection - Stage 3 (recursive-pooling)"
git commit -m "feat(moe): database selection - Stage 4 (recursive-migrations)"
```

**Scenario 3: MoE output informs code changes**
```bash
# MoE commits are separate from implementation
git log --oneline
* abc123 feat(db): implement PostgreSQL with PgBouncer
* def456 feat(moe): database selection - Stage 2 (convergence)
* ghi789 feat(moe): database selection - Stage 1 (divergence)
```

MoE commits document *decision*, implementation commits show *execution*.

---

### Alternative Consideration: Why NOT Bundled Feature?

**Bundled Feature** (Option 1) is close second (7/10 vs 8/10), but fails on:

1. **Rollback granularity**: Can't undo convergence, keep divergence
2. **Large diffs**: 8 markdown files in one commit (hard to review)
3. **Lost progression**: Can't see "when did convergence complete?"

**Per-Stage** wins because **stages are meaningful workflow boundaries** that map to git's commit philosophy: *Each commit should represent one logical unit of work*.

In MoE:
- Stage 1 = "Gather expert opinions" (logical unit)
- Stage 2 = "Synthesize consensus" (logical unit)
- Stage 3+ = "Recursive deep-dives" (logical units)

Bundling all stages hides the workflow. Splitting by expert is too granular. **Stages are the Goldilocks zone**.

---

### Summary Table

| Strategy | History Quality | Audit Trail | Debugging | Confidence |
|----------|----------------|-------------|-----------|------------|
| Bundled Feature | 7/10 | Good | Moderate | 75% |
| Per-Expert | 4/10 | Excellent | Hard | 30% |
| **Per-Stage** | **8/10** | **Good** | **Easy** | **92%** |
| Squashed | 6/10 | Poor | Hard | 40% |

**Recommendation**: **Per-Stage Commits** with structured metadata encoding.

**Implementation cost**: Low (just commit templates)
**Maintenance cost**: Low (fits standard git workflows)
**Value delivered**: High (preserves MoE process in git history)

**Next step**: Create commit message templates for Lumina CLI to auto-generate.
