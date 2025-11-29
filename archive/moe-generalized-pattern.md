# MoE Generalized Pattern: moe::(||):sample^n

**Formula**: `moe::(||):sample^n` → Full SDLC Pipeline

**Where**:
- `moe` = Mixture of Experts methodology
- `(||)` = Parallel execution (concurrent, not sequential)
- `sample^n` = Dynamic expert sampling (n = problem-dependent)
- `→` = Flows into complete software development lifecycle

---

## Critical Understanding

**What the Lumina example demonstrated**: A **single instance** of the MoE pattern

**What we're actually building**: A **generalized framework** where:
- **n is variable** (not always 5 experts)
- **Expert types vary** (not fixed set of architects/UX/etc)
- **Applicable to ANY task** (not just architecture decisions)
- **Integrates with full SDLC** (design → dev → test → deploy)

---

## The Complete MoE Pipeline

```
┌─────────────────────────────────────────────────────────────────┐
│                  MoE::(||):SAMPLE^N PIPELINE                    │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  INPUT: <task>                                                  │
│     │                                                           │
│     ↓                                                           │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ Stage 0: PRE-ANALYSIS (Mercurio Synthesis)             │   │
│  │                                                         │   │
│  │  mercurio-orchestrator:                                │   │
│  │  - Understand task holistically                        │   │
│  │  - Identify required perspectives                      │   │
│  │  - Determine optimal n (number of experts)             │   │
│  │  - Select expert types dynamically                     │   │
│  │  - Define success criteria                             │   │
│  │                                                         │   │
│  │  Output: preliminary-synthesis.md                      │   │
│  └──────────────────┬──────────────────────────────────────┘   │
│                     │                                           │
│                     ↓                                           │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ Stage 1: DIVERGENCE (Parallel Expert Analysis)         │   │
│  │                                                         │   │
│  │  Launch n experts in parallel (||):                    │   │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────┐ ... ┌──────┐ │   │
│  │  │ Expert 1 │ │ Expert 2 │ │ Expert 3 │     │Expert│ │   │
│  │  │  (Type)  │ │  (Type)  │ │  (Type)  │     │  n   │ │   │
│  │  └────┬─────┘ └────┬─────┘ └────┬─────┘     └──┬───┘ │   │
│  │       │            │            │               │      │   │
│  │       └────────────┴────────────┴───────────────┘      │   │
│  │                          │                             │   │
│  │  Each produces: expert-{type}-analysis.md             │   │
│  └──────────────────┬──────────────────────────────────────┘   │
│                     │                                           │
│                     ↓                                           │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ Stage 2: CONVERGENCE (Synthesis)                       │   │
│  │                                                         │   │
│  │  Analyze expert reports:                               │   │
│  │  - Unanimous consensus (n/n)                           │   │
│  │  - Strong consensus (≥80%)                             │   │
│  │  - Divergent opinions                                  │   │
│  │  - Weighted voting                                     │   │
│  │  - Confidence scoring                                  │   │
│  │                                                         │   │
│  │  Output: moe-convergence-{task}.md                     │   │
│  └──────────────────┬──────────────────────────────────────┘   │
│                     │                                           │
│                     ↓                                           │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ Stage 3: SPECIFICATION (Design Synthesis)              │   │
│  │                                                         │   │
│  │  From converged recommendations:                       │   │
│  │  - Technical specifications                            │   │
│  │  - Architecture diagrams                               │   │
│  │  - API designs                                         │   │
│  │  - Database schemas                                    │   │
│  │  - Component breakdown                                 │   │
│  │                                                         │   │
│  │  Output: specification.md, architecture.md             │   │
│  └──────────────────┬──────────────────────────────────────┘   │
│                     │                                           │
│                     ↓                                           │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ Stage 4: PLANNING (Development/Research Plan)          │   │
│  │                                                         │   │
│  │  Create actionable plan:                               │   │
│  │  - Task breakdown (work packages)                      │   │
│  │  - Dependencies mapping                                │   │
│  │  - Resource allocation                                 │   │
│  │  - Timeline estimates                                  │   │
│  │  - Risk mitigation strategies                          │   │
│  │                                                         │   │
│  │  Output: development-plan.md                           │   │
│  └──────────────────┬──────────────────────────────────────┘   │
│                     │                                           │
│                     ↓                                           │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ Stage 5: TDD + LINEAR TRACKING (Parallel)              │   │
│  │                                                         │   │
│  │  Test-Driven Development:                              │   │
│  │  ┌─────────────────────────────────────────────────┐   │   │
│  │  │ 1. Write failing tests                          │   │   │
│  │  │ 2. Implement minimum code to pass               │   │   │
│  │  │ 3. Refactor while keeping tests green           │   │   │
│  │  └─────────────────────────────────────────────────┘   │   │
│  │                                                         │   │
│  │  Linear Project Management (||):                       │   │
│  │  ┌─────────────────────────────────────────────────┐   │   │
│  │  │ - Create project in Linear                      │   │   │
│  │  │ - Generate issues from plan                     │   │   │
│  │  │ - Track progress in real-time                   │   │   │
│  │  │ - Update status as tests pass                   │   │   │
│  │  └─────────────────────────────────────────────────┘   │   │
│  │                                                         │   │
│  │  Output: test-suite/, linear-project-URL              │   │
│  └──────────────────┬──────────────────────────────────────┘   │
│                     │                                           │
│                     ↓                                           │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ Stage 6: IMPLEMENTATION                                │   │
│  │                                                         │   │
│  │  Build according to specs:                             │   │
│  │  - Follow TDD cycle                                    │   │
│  │  - Implement features incrementally                    │   │
│  │  - Update Linear issues                                │   │
│  │  - Document as you go                                  │   │
│  │  - Code reviews (can use MoE for critical code)       │   │
│  │                                                         │   │
│  │  Output: source-code/, docs/                           │   │
│  └──────────────────┬──────────────────────────────────────┘   │
│                     │                                           │
│                     ↓                                           │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ Stage 7: TESTING                                       │   │
│  │                                                         │   │
│  │  Comprehensive testing:                                │   │
│  │  - Unit tests (already written in TDD)                │   │
│  │  - Integration tests                                   │   │
│  │  - End-to-end tests                                    │   │
│  │  - Performance benchmarks                              │   │
│  │  - Security audits                                     │   │
│  │                                                         │   │
│  │  Output: test-reports/, coverage-reports/              │   │
│  └──────────────────┬──────────────────────────────────────┘   │
│                     │                                           │
│                     ↓                                           │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ Stage 8: GIT WORKFLOW + FINAL COMMIT                   │   │
│  │                                                         │   │
│  │  Professional git workflow:                            │   │
│  │  1. Review all changes                                 │   │
│  │  2. Stage files strategically                          │   │
│  │  3. Write comprehensive commit message                 │   │
│  │  4. Push to remote                                     │   │
│  │  5. Create pull request (if team)                     │   │
│  │  6. Update Linear to "Done"                            │   │
│  │                                                         │   │
│  │  Commit format:                                        │   │
│  │  ```                                                   │   │
│  │  feat(moe): Implement MoE pipeline for {task}         │   │
│  │                                                         │   │
│  │  - {n} experts analyzed in parallel                   │   │
│  │  - {confidence}% confidence in recommendations         │   │
│  │  - Unanimous consensus on {key decisions}             │   │
│  │  - Full SDLC: spec → dev → test → commit              │   │
│  │                                                         │   │
│  │  🤖 Generated with Claude Code                         │   │
│  │  Co-Authored-By: Claude <noreply@anthropic.com>       │   │
│  │  ```                                                   │   │
│  │                                                         │   │
│  │  Output: Git commit hash, PR URL                       │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│  OUTPUT: Completed task with full audit trail                  │
└─────────────────────────────────────────────────────────────────┘
```

---

## Dynamic Expert Sampling: sample^n

### Determining n (Number of Experts)

```python
def determine_n(task_complexity, stakes, certainty_needed):
    """
    Calculate optimal number of experts

    Rules:
    - Minimum n=3 (avoid tie-breakers)
    - Ideal n=5 (good balance)
    - Maximum n=8 (diminishing returns)
    """

    # Base on complexity
    if task_complexity == "simple":
        base_n = 3
    elif task_complexity == "moderate":
        base_n = 5
    else:  # complex
        base_n = 7

    # Adjust for stakes
    if stakes == "critical":
        base_n += 2

    # Adjust for needed certainty
    if certainty_needed >= 0.95:
        base_n += 1

    return min(max(base_n, 3), 8)
```

### Expert Type Selection (Dynamic)

```python
EXPERT_TYPES = {
    # Core agents (always available)
    "architecture": "project-orchestrator",
    "pragmatic": "practical-programmer",
    "ux": "frontend-architect",
    "holistic": "mercurio-orchestrator",
    "research": "deep-researcher",

    # Specialized agents (task-dependent)
    "api_design": "api-architect",
    "documentation": "docs-generator",
    "testing": "test-engineer",
    "deployment": "deployment-orchestrator",
    "git": "git-genius",
    "debugging": "debug-detective",
    "security": "claude-sdk-expert",  # can analyze security
    "platform": "wikijs-graphql-orchestrator",
    "performance": "general-purpose",  # configured for perf
}

def select_experts(task, n):
    """
    Dynamically select n experts based on task characteristics
    """

    # Mercurio always runs first for preliminary synthesis
    experts = ["mercurio-orchestrator"]

    # Analyze task to determine needed perspectives
    if "architecture" in task or "system design" in task:
        experts.append("project-orchestrator")

    if "api" in task or "endpoint" in task:
        experts.append("api-architect")

    if "ui" in task or "ux" in task or "interface" in task:
        experts.append("frontend-architect")

    if "practical" in task or "mvp" in task:
        experts.append("practical-programmer")

    if "test" in task or "quality" in task:
        experts.append("test-engineer")

    if "deploy" in task or "infrastructure" in task:
        experts.append("deployment-orchestrator")

    if "documentation" in task or "wiki" in task:
        experts.append("wikijs-graphql-orchestrator")

    # Add deep-researcher for comprehensive analysis
    if n > 5:
        experts.append("deep-researcher")

    # Fill remaining slots with general-purpose configured experts
    while len(experts) < n:
        experts.append("general-purpose")

    return experts[:n]
```

---

## Example Instantiations

### Example 1: Simple Task (n=3)

```bash
Task: "Add a new API endpoint for user profile updates"

Preliminary Synthesis (Mercurio):
- Complexity: Simple (CRUD operation)
- Stakes: Low-Medium
- Optimal n: 3

Selected Experts:
1. api-architect (API design perspective)
2. practical-programmer (implementation pragmatism)
3. test-engineer (quality assurance)

Pipeline:
mercurio → [3 experts ||] → convergence → spec → plan → TDD || Linear → impl → test → commit
```

### Example 2: Moderate Task (n=5)

```bash
Task: "Design authentication system for multi-tenant SaaS"

Preliminary Synthesis (Mercurio):
- Complexity: Moderate (security critical)
- Stakes: High (affects all users)
- Optimal n: 5

Selected Experts:
1. project-orchestrator (architecture)
2. api-architect (API design)
3. claude-sdk-expert (security patterns)
4. practical-programmer (pragmatism)
5. frontend-architect (auth UX flow)

Pipeline:
mercurio → [5 experts ||] → convergence → spec → plan → TDD || Linear → impl → test → commit
```

### Example 3: Complex Task (n=7)

```bash
Task: "Build next-generation markdown editor (Lumina)"

Preliminary Synthesis (Mercurio):
- Complexity: Very High (novel system)
- Stakes: Critical ($100k+ investment)
- Optimal n: 7

Selected Experts:
1. project-orchestrator (architecture)
2. practical-programmer (pragmatism)
3. frontend-architect (UX)
4. wikijs-graphql-orchestrator (platform comparison)
5. deep-researcher (industry analysis)
6. deployment-orchestrator (infrastructure)
7. mercurio-orchestrator (holistic synthesis)

Pipeline:
mercurio → [7 experts ||] → convergence → spec → plan → TDD || Linear → impl → test → commit

Result: 95% confidence, prevented $100k+ mistake
```

---

## Integration with Full SDLC

### Stage 0: Mercurio Pre-Analysis

**Purpose**: Understand task holistically before divergence

**Actions**:
- Analyze task across Mental/Physical/Spiritual planes
- Identify hidden assumptions
- Determine optimal n and expert types
- Define success criteria
- Set confidence thresholds

**Output**: `preliminary-synthesis.md`

```markdown
# Preliminary Synthesis: {Task}

## Task Analysis
- Complexity: {simple|moderate|complex}
- Stakes: {low|medium|high|critical}
- Uncertainty: {low|medium|high}

## Recommended Experts (n={n})
1. {expert-type-1} - {rationale}
2. {expert-type-2} - {rationale}
...

## Success Criteria
- Technical: {criteria}
- Business: {criteria}
- User: {criteria}

## Confidence Thresholds
- Execute immediately: ≥{threshold}%
- Prototype first: ≥{threshold}%
- Gather more data: <{threshold}%
```

### Stage 3: Specification Synthesis

**Purpose**: Convert converged recommendations into actionable specs

**Actions**:
- Distill technical requirements
- Create architecture diagrams
- Design API contracts
- Define database schemas
- Break down into components

**Output**: `specification.md`, `architecture.md`, `api-spec.yaml`

### Stage 4: Development Plan

**Purpose**: Create work breakdown structure

**Actions**:
- Break into implementable tasks
- Map dependencies
- Estimate effort
- Identify risks
- Allocate resources

**Output**: `development-plan.md`

```markdown
# Development Plan: {Task}

## Work Packages
1. WP1: {component} - {effort} - {assignee}
2. WP2: {component} - {effort} - {assignee}
...

## Dependencies
WP1 → WP2 → WP5
WP3 → WP4 → WP6

## Timeline
- Week 1: WP1, WP3
- Week 2: WP2, WP4
- Week 3: WP5, WP6

## Risks
- {risk}: {mitigation}
```

### Stage 5: TDD + Linear (Parallel)

**Purpose**: Test-driven development with project tracking

**TDD Cycle**:
```python
while not feature_complete:
    write_failing_test()  # Red
    implement_minimum()    # Green
    refactor()            # Refactor
    update_linear_issue() # Track progress
```

**Linear Integration**:
```bash
# Create Linear project
linear project create "MoE: {task}"

# Generate issues from plan
for work_package in development_plan:
    linear issue create \
        --title "{work_package}" \
        --description "From MoE convergence (${confidence}% confidence)" \
        --project "MoE: {task}" \
        --estimate {effort}
```

### Stage 8: Git Workflow

**Purpose**: Professional version control

**Workflow**:
```bash
# 1. Review changes
git status
git diff

# 2. Stage strategically
git add {files related to feature}

# 3. Commit with context
git commit -m "$(cat <<'EOF'
feat(moe): {task title}

MoE Analysis Results:
- Experts: {n} ({expert types})
- Confidence: {confidence}%
- Consensus: {key agreements}
- Divergence: {handled how}

Implementation:
- {key changes}
- Tests: {test coverage}%
- Docs: {what documented}

Linear: {project-url}
Issue: {issue-id}

🤖 Generated with Claude Code (MoE Pipeline)

Co-Authored-By: Claude <noreply@anthropic.com>
EOF
)"

# 4. Push
git push origin {branch}

# 5. Create PR (if team workflow)
gh pr create --title "feat(moe): {task}" --body "{summary}"

# 6. Update Linear
linear issue update {issue-id} --state "Done"
```

---

## Key Differences from Lumina Example

### Lumina Was:
- ❌ **Single instance** (5 specific experts)
- ❌ **Fixed expert types** (architecture, pragmatic, UX, platform, holistic)
- ❌ **Analysis only** (stopped at convergence)
- ❌ **No SDLC integration** (no implementation)

### MoE Pattern Is:
- ✅ **Generalized framework** (any task)
- ✅ **Dynamic expert selection** (sample^n based on task)
- ✅ **Full pipeline** (analysis → spec → dev → test → deploy)
- ✅ **SDLC integrated** (TDD, Linear, Git workflow)
- ✅ **Recursive** (can use MoE within MoE for critical decisions)

---

## Recursive MoE (Advanced)

For extremely critical decisions within the main task:

```bash
Main Task: Build distributed system

Stage 3 (Specification):
  Critical Decision: Choose consensus algorithm

  Trigger Nested MoE:
    mercurio → [consensus-experts^4 ||] → convergence → decision

  Result: Raft selected with 90% confidence

  Continue main pipeline with Raft in spec
```

---

## Usage Pattern

```bash
# Generic invocation
moe::(||):sample^n <task> [--n=auto|3|5|7] [--experts=auto|list]

# Examples:

# Let Mercurio determine everything (recommended)
moe::(||):sample^n "Design authentication system"

# Override n
moe::(||):sample^n "Add API endpoint" --n=3

# Specify expert types
moe::(||):sample^n "Refactor database" \
  --experts="project-orchestrator,practical-programmer,deep-researcher"

# Full pipeline with Linear tracking
moe::(||):sample^n "Build chat feature" \
  --n=5 \
  --linear \
  --tdd \
  --git-workflow
```

---

## Success Metrics

### Per-Task Metrics
- **Confidence achieved**: {percentage}%
- **Expert consensus**: {unanimous|strong|moderate|split}
- **Time to decision**: {hours|days}
- **Implementation time**: {days|weeks}
- **Test coverage**: {percentage}%
- **Deployment success**: {yes|no}

### Aggregate Metrics (Portfolio)
- **Average confidence**: Track over time
- **Decision quality**: % of good decisions
- **Time efficiency**: Analysis vs implementation ratio
- **ROI**: Value created vs cost

---

## Next Steps

1. ✅ **Generalized framework documented** (this file)
2. ⏭️ **Execute /orch + /wflw** to orchestrate this pattern
3. ⏭️ **Test with real task** (simple n=3 first)
4. ⏭️ **Validate full SDLC integration**
5. ⏭️ **Refine based on outcomes**

---

**End of Generalized Pattern Documentation**
