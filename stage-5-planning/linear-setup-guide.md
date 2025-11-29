# Linear Project Setup Guide
**MoE Pattern Implementation MVP**

**Created**: 2025-10-20 (Stage 5)
**MoE Confidence**: 88%

---

## Project Overview

**Name**: Lumina MoE Pattern - MVP
**Timeline**: 2 weeks (10 working days)
**Team**: 1 developer
**Confidence**: 88% (validated through recursive MoE)

---

## Manual Setup Instructions

### Step 1: Create Project

1. Open Linear → Projects
2. Click "New Project"
3. Fill in:
   - **Name**: `Lumina MoE Pattern - MVP`
   - **Description**: `Implement MoE orchestration framework with 88% confidence from recursive analysis`
   - **Target Date**: 2 weeks from start
   - **Status**: In Progress

### Step 2: Add Custom Fields (Optional)

- **MoE Confidence**: Number field (88)
- **MoE Experts**: Text field (5 experts)
- **Consensus**: Select (Unanimous/Strong/Moderate)

### Step 3: Create Labels

```
Labels to create:
- moe-mvp (blue)
- week-1 (green)
- week-2 (green)
- foundation (purple)
- core (purple)
- integration (purple)
- polish (purple)
- critical-path (red)
```

### Step 4: Create Epics

**Epic 1**: Foundation (Days 1-2)
**Epic 2**: Expert Execution (Days 3-4)
**Epic 3**: Convergence Synthesis (Days 5-7)
**Epic 4**: Integration (Days 8-9)
**Epic 5**: CLI & Git (Days 10-11)
**Epic 6**: Polish & Release (Days 12-14)

### Step 5: Create Issues (23 total)

---

## Issue List (Copy-Paste Ready)

### Epic 1: Foundation (Days 1-2)

**Issue 1.1**: Setup project structure
```
Title: Setup project structure
Description: Initialize Python project with pyproject.toml, directory structure, and dependencies
Labels: moe-mvp, week-1, foundation
Estimate: 1 point (2 hours)
Epic: Foundation
```

**Issue 1.2**: Implement Pydantic models
```
Title: Implement Pydantic models
Description: Create MoEResult, ExpertAnalysis, Convergence, ConfidenceScore models
Labels: moe-mvp, week-1, foundation, critical-path
Estimate: 2 points (4 hours)
Epic: Foundation
```

**Issue 1.3**: Create expert registry
```
Title: Create expert registry with hardcoded panels
Description: Implement expert_registry.py with 12 curated task types (validated at 85% confidence)
Labels: moe-mvp, week-1, foundation, critical-path
Estimate: 1 point (3 hours)
Epic: Foundation
```

**Issue 1.4**: Add configuration system
```
Title: Add configuration system (moe.yaml)
Description: YAML config loading, validation, defaults
Labels: moe-mvp, week-1, foundation
Estimate: 1 point (2 hours)
Epic: Foundation
```

---

### Epic 2: Expert Execution (Days 3-4)

**Issue 2.1**: Integrate Claude SDK
```
Title: Integrate Claude SDK
Description: Add anthropic library, API key management, basic prompt execution
Labels: moe-mvp, week-1, core, critical-path
Estimate: 2 points (4 hours)
Epic: Expert Execution
```

**Issue 2.2**: Implement async executor
```
Title: Implement async single expert executor
Description: Async function to execute one expert with prompt and context
Labels: moe-mvp, week-1, core, critical-path
Estimate: 2 points (4 hours)
Epic: Expert Execution
```

**Issue 2.3**: Add parallel execution
```
Title: Add parallel execution with asyncio.gather
Description: Execute n experts concurrently with progress tracking
Labels: moe-mvp, week-1, core, critical-path
Estimate: 3 points (6 hours)
Epic: Expert Execution
```

**Issue 2.4**: Error handling & retries
```
Title: Add error handling and retry logic
Description: Timeout management, exponential backoff, fallback experts
Labels: moe-mvp, week-1, core
Estimate: 2 points (4 hours)
Epic: Expert Execution
```

---

### Epic 3: Convergence Synthesis (Days 5-7)

**Issue 3.1**: Consensus detection algorithm
```
Title: Implement consensus detection
Description: Keyword extraction, matching, agreement matrix generation
Labels: moe-mvp, week-1, core, critical-path
Estimate: 3 points (6 hours)
Epic: Convergence Synthesis
```

**Issue 3.2**: Confidence scoring
```
Title: Implement confidence score calculation
Description: Weighted voting formula: Σ(Expert_Conf × Domain_Weight × Agreement) / n
Labels: moe-mvp, week-1, core, critical-path
Estimate: 2 points (4 hours)
Epic: Convergence Synthesis
```

**Issue 3.3**: Agreement matrix generation
```
Title: Create agreement matrix
Description: Visual matrix showing expert agreements/divergences
Labels: moe-mvp, week-1, core
Estimate: 1 point (3 hours)
Epic: Convergence Synthesis
```

**Issue 3.4**: Report formatting
```
Title: Format convergence reports (Markdown)
Description: Template-based markdown report generation
Labels: moe-mvp, week-1, core
Estimate: 2 points (4 hours)
Epic: Convergence Synthesis
```

---

### Epic 4: Integration (Days 8-9)

**Issue 4.1**: Main orchestrator
```
Title: Implement main orchestrator (run_moe_analysis)
Description: Coordinate Stage 0 → Stage 1 → Stage 2 workflow
Labels: moe-mvp, week-2, integration, critical-path
Estimate: 3 points (6 hours)
Epic: Integration
```

**Issue 4.2**: End-to-end workflow
```
Title: End-to-end workflow testing
Description: Complete MoE analysis from task input to convergence output
Labels: moe-mvp, week-2, integration, critical-path
Estimate: 2 points (4 hours)
Epic: Integration
```

**Issue 4.3**: Performance tracking
```
Title: Add performance tracking
Description: Measure and log time, tokens, cost per analysis
Labels: moe-mvp, week-2, integration
Estimate: 1 point (2 hours)
Epic: Integration
```

---

### Epic 5: CLI & Git (Days 10-11)

**Issue 5.1**: Git automation
```
Title: Per-stage git commits (validated at 91% confidence)
Description: Automated per-stage commits with MoE metadata format
Labels: moe-mvp, week-2, integration
Estimate: 2 points (4 hours)
Epic: CLI & Git
```

**Issue 5.2**: CLI interface
```
Title: Build CLI with argparse/typer
Description: Command-line interface with subcommands: analyze, config, version
Labels: moe-mvp, week-2, integration
Estimate: 2 points (4 hours)
Epic: CLI & Git
```

**Issue 5.3**: Example workflows
```
Title: Create example workflows
Description: 3+ example analyses with different task types
Labels: moe-mvp, week-2, integration
Estimate: 1 point (2 hours)
Epic: CLI & Git
```

---

### Epic 6: Polish & Release (Days 12-14)

**Issue 6.1**: User documentation
```
Title: Write README and usage guide
Description: Comprehensive user docs with examples
Labels: moe-mvp, week-2, polish
Estimate: 2 points (4 hours)
Epic: Polish & Release
```

**Issue 6.2**: Code documentation
```
Title: Add docstrings and API docs
Description: Complete docstring coverage, generate API docs
Labels: moe-mvp, week-2, polish
Estimate: 2 points (4 hours)
Epic: Polish & Release
```

**Issue 6.3**: Performance optimization
```
Title: Performance optimization
Description: Profile and optimize to meet <10min, <$1, <1GB targets
Labels: moe-mvp, week-2, polish
Estimate: 2 points (4 hours)
Epic: Polish & Release
```

**Issue 6.4**: Code quality
```
Title: Code quality (lint, type check, format)
Description: Black, ruff, mypy passes with zero errors
Labels: moe-mvp, week-2, polish
Estimate: 1 point (2 hours)
Epic: Polish & Release
```

**Issue 6.5**: MVP validation
```
Title: Run 3+ real MoE analyses for validation
Description: Execute on real decisions, collect metrics, validate targets
Labels: moe-mvp, week-2, polish, critical-path
Estimate: 3 points (6 hours)
Epic: Polish & Release
```

**Issue 6.6**: Bug fixes
```
Title: Bug triage and fixes
Description: Address any bugs found during validation
Labels: moe-mvp, week-2, polish
Estimate: 2 points (4 hours)
Epic: Polish & Release
```

**Issue 6.7**: MVP release prep
```
Title: Prepare MVP v1.0 release
Description: Git tag, changelog, release notes
Labels: moe-mvp, week-2, polish
Estimate: 1 point (2 hours)
Epic: Polish & Release
```

---

## Quick Import (JSON Format)

For bulk import, save this JSON and use Linear's import feature:

```json
{
  "project": {
    "name": "Lumina MoE Pattern - MVP",
    "description": "Implement MoE orchestration framework (88% confidence)",
    "targetDate": "2025-01-23"
  },
  "issues": [
    {
      "title": "Setup project structure",
      "description": "Initialize Python project with pyproject.toml, directory structure, and dependencies",
      "estimate": 1,
      "labels": ["moe-mvp", "week-1", "foundation"]
    },
    {
      "title": "Implement Pydantic models",
      "description": "Create MoEResult, ExpertAnalysis, Convergence, ConfidenceScore models",
      "estimate": 2,
      "labels": ["moe-mvp", "week-1", "foundation", "critical-path"]
    },
    {
      "title": "Create expert registry with hardcoded panels",
      "description": "Implement expert_registry.py with 12 curated task types (validated at 85% confidence)",
      "estimate": 1,
      "labels": ["moe-mvp", "week-1", "foundation", "critical-path"]
    },
    {
      "title": "Add configuration system (moe.yaml)",
      "description": "YAML config loading, validation, defaults",
      "estimate": 1,
      "labels": ["moe-mvp", "week-1", "foundation"]
    },
    {
      "title": "Integrate Claude SDK",
      "description": "Add anthropic library, API key management, basic prompt execution",
      "estimate": 2,
      "labels": ["moe-mvp", "week-1", "core", "critical-path"]
    },
    {
      "title": "Implement async single expert executor",
      "description": "Async function to execute one expert with prompt and context",
      "estimate": 2,
      "labels": ["moe-mvp", "week-1", "core", "critical-path"]
    },
    {
      "title": "Add parallel execution with asyncio.gather",
      "description": "Execute n experts concurrently with progress tracking",
      "estimate": 3,
      "labels": ["moe-mvp", "week-1", "core", "critical-path"]
    },
    {
      "title": "Add error handling and retry logic",
      "description": "Timeout management, exponential backoff, fallback experts",
      "estimate": 2,
      "labels": ["moe-mvp", "week-1", "core"]
    },
    {
      "title": "Implement consensus detection",
      "description": "Keyword extraction, matching, agreement matrix generation",
      "estimate": 3,
      "labels": ["moe-mvp", "week-1", "core", "critical-path"]
    },
    {
      "title": "Implement confidence score calculation",
      "description": "Weighted voting formula: Σ(Expert_Conf × Domain_Weight × Agreement) / n",
      "estimate": 2,
      "labels": ["moe-mvp", "week-1", "core", "critical-path"]
    },
    {
      "title": "Create agreement matrix",
      "description": "Visual matrix showing expert agreements/divergences",
      "estimate": 1,
      "labels": ["moe-mvp", "week-1", "core"]
    },
    {
      "title": "Format convergence reports (Markdown)",
      "description": "Template-based markdown report generation",
      "estimate": 2,
      "labels": ["moe-mvp", "week-1", "core"]
    },
    {
      "title": "Implement main orchestrator (run_moe_analysis)",
      "description": "Coordinate Stage 0 → Stage 1 → Stage 2 workflow",
      "estimate": 3,
      "labels": ["moe-mvp", "week-2", "integration", "critical-path"]
    },
    {
      "title": "End-to-end workflow testing",
      "description": "Complete MoE analysis from task input to convergence output",
      "estimate": 2,
      "labels": ["moe-mvp", "week-2", "integration", "critical-path"]
    },
    {
      "title": "Add performance tracking",
      "description": "Measure and log time, tokens, cost per analysis",
      "estimate": 1,
      "labels": ["moe-mvp", "week-2", "integration"]
    },
    {
      "title": "Per-stage git commits (validated at 91% confidence)",
      "description": "Automated per-stage commits with MoE metadata format",
      "estimate": 2,
      "labels": ["moe-mvp", "week-2", "integration"]
    },
    {
      "title": "Build CLI with argparse/typer",
      "description": "Command-line interface with subcommands: analyze, config, version",
      "estimate": 2,
      "labels": ["moe-mvp", "week-2", "integration"]
    },
    {
      "title": "Create example workflows",
      "description": "3+ example analyses with different task types",
      "estimate": 1,
      "labels": ["moe-mvp", "week-2", "integration"]
    },
    {
      "title": "Write README and usage guide",
      "description": "Comprehensive user docs with examples",
      "estimate": 2,
      "labels": ["moe-mvp", "week-2", "polish"]
    },
    {
      "title": "Add docstrings and API docs",
      "description": "Complete docstring coverage, generate API docs",
      "estimate": 2,
      "labels": ["moe-mvp", "week-2", "polish"]
    },
    {
      "title": "Performance optimization",
      "description": "Profile and optimize to meet <10min, <$1, <1GB targets",
      "estimate": 2,
      "labels": ["moe-mvp", "week-2", "polish"]
    },
    {
      "title": "Code quality (lint, type check, format)",
      "description": "Black, ruff, mypy passes with zero errors",
      "estimate": 1,
      "labels": ["moe-mvp", "week-2", "polish"]
    },
    {
      "title": "Run 3+ real MoE analyses for validation",
      "description": "Execute on real decisions, collect metrics, validate targets",
      "estimate": 3,
      "labels": ["moe-mvp", "week-2", "polish", "critical-path"]
    },
    {
      "title": "Bug triage and fixes",
      "description": "Address any bugs found during validation",
      "estimate": 2,
      "labels": ["moe-mvp", "week-2", "polish"]
    },
    {
      "title": "Prepare MVP v1.0 release",
      "description": "Git tag, changelog, release notes",
      "estimate": 1,
      "labels": ["moe-mvp", "week-2", "polish"]
    }
  ]
}
```

---

## Success Criteria

### Week 1 Complete (Day 7)
- ✅ All core modules implemented
- ✅ Unit tests ≥80% coverage
- ✅ Can execute parallel expert analyses

### Week 2 Complete (Day 14)
- ✅ Full MoE workflow (Stages 0-2) functional
- ✅ CLI tool working
- ✅ 3+ successful real analyses
- ✅ Documentation complete
- ✅ Performance targets met

### MVP Release Criteria
- ✅ All 23 issues closed
- ✅ All tests passing (≥85% coverage)
- ✅ Performance: <10 min, <$1, <1GB
- ✅ Ready for v1.0 tag

---

## Notes

- **MoE Confidence**: 88% (validated through recursive analysis)
- **Critical Path Issues**: Marked with `critical-path` label (8 issues)
- **Total Effort**: 80 developer-hours (10 working days)
- **Validated Decisions**: Expert selection (85%), Git strategy (91%)

---

**Linear Project URL**: _To be filled after creation_

**Created**: Stage 5 of Lumina MoE Pattern Implementation
**Next Step**: Begin Day 1 implementation
