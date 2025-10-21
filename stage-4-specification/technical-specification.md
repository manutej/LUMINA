# MoE Pattern Implementation: Technical Specification

**Version**: 1.0 (MVP)
**Date**: 2025-10-20
**Status**: Ready for Implementation
**Overall Confidence**: 88%

---

## Executive Summary

This specification defines a **Mixture of Experts (MoE) Pattern Implementation MVP** that orchestrates multiple AI experts in parallel to make better, faster decisions with confidence scores. The system implements Stages 0-2 of the full MoE pattern (task analysis, parallel expert execution, convergence synthesis) and delivers immediate value in 2 weeks.

**Core Value Proposition**: Transform complex decisions from sequential manual expert consultation (45-60 minutes) to parallel automated analysis with confidence scoring (5-10 minutes), while improving decision quality through collective intelligence.

**Key Design Principles**:
- Start simple, scale gradually (validated by recursive MoE at 88% confidence)
- Human-in-the-loop always (unanimous expert consensus)
- Parallel execution critical (100% expert agreement)
- Progressive enhancement over premature optimization

**MVP Scope** (Weeks 1-2):
- Orchestrate 3-5 experts in parallel using Claude API
- Generate convergence reports with confidence scores
- Implement Phase 1 expert selection (hardcoded panels)
- Create per-stage git commits with MoE metadata
- Deliver simple CLI interface

**Out of Scope** (Future):
- Full SDLC automation (Stages 3-8)
- Linear integration
- Dynamic expert selection (Phases 2-3)
- Web UI
- Advanced learning systems

---

## System Architecture

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLI Interface                           │
│                     (moe-analyze <task>)                        │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         ↓
┌─────────────────────────────────────────────────────────────────┐
│                    MoE Orchestrator                             │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐        │
│  │ Task Analyzer│→ │Expert Selector│→ │Stage Manager │        │
│  └──────────────┘  └──────────────┘  └──────────────┘        │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         ↓
┌─────────────────────────────────────────────────────────────────┐
│                   Parallel Executor                             │
│              (asyncio concurrent execution)                     │
│                                                                 │
│  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────────┐         │
│  │Expert 1 │  │Expert 2 │  │Expert 3 │  │Expert n │         │
│  │(Claude) │  │(Claude) │  │(Claude) │  │(Claude) │         │
│  └────┬────┘  └────┬────┘  └────┬────┘  └────┬────┘         │
└───────┼───────────┼────────────┼─────────────┼────────────────┘
        │           │            │             │
        └───────────┴────────────┴─────────────┘
                         │
                         ↓
┌─────────────────────────────────────────────────────────────────┐
│                  Convergence Synthesizer                        │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐        │
│  │  Consensus   │→ │  Confidence  │→ │   Report     │        │
│  │  Detection   │  │  Scoring     │  │  Generation  │        │
│  └──────────────┘  └──────────────┘  └──────────────┘        │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         ↓
┌─────────────────────────────────────────────────────────────────┐
│                    Output Layer                                 │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐        │
│  │   Markdown   │  │ Git Commit   │  │   Metadata   │        │
│  │   Reports    │  │  (per-stage) │  │    (JSON)    │        │
│  └──────────────┘  └──────────────┘  └──────────────┘        │
└─────────────────────────────────────────────────────────────────┘
```

### Data Flow

```
1. User Input → Task Analysis (Stage 0)
   ↓
2. Expert Selection (hardcoded panels)
   ↓
3. Parallel Expert Execution (Stage 1)
   ├─→ Expert 1 → Analysis 1
   ├─→ Expert 2 → Analysis 2
   ├─→ Expert 3 → Analysis 3
   ├─→ Expert 4 → Analysis 4
   └─→ Expert 5 → Analysis 5
   ↓
4. Convergence Synthesis (Stage 2)
   ├─→ Consensus Detection
   ├─→ Confidence Scoring
   └─→ Recommendation Synthesis
   ↓
5. Output Generation
   ├─→ Markdown Report (human-readable)
   ├─→ JSON Metadata (machine-readable)
   └─→ Git Commit (per-stage tracking)
```

### Component Interaction

```mermaid
sequenceDiagram
    participant CLI
    participant Orchestrator
    participant ExpertRegistry
    participant Executor
    participant ClaudeAPI
    participant Synthesizer
    participant GitIntegration

    CLI->>Orchestrator: run_moe_analysis(task)
    Orchestrator->>ExpertRegistry: select_experts(task_type)
    ExpertRegistry-->>Orchestrator: expert_panel[5]

    Orchestrator->>Executor: execute_experts_parallel(experts, prompt)
    loop For each expert
        Executor->>ClaudeAPI: messages.create(expert_prompt)
        ClaudeAPI-->>Executor: expert_analysis
    end
    Executor-->>Orchestrator: analyses[5]

    Orchestrator->>Synthesizer: synthesize_convergence(analyses)
    Synthesizer-->>Orchestrator: convergence_report

    Orchestrator->>GitIntegration: commit_stage(stage, report)
    GitIntegration-->>Orchestrator: commit_sha

    Orchestrator-->>CLI: MoEResult
```

---

## API Design

### Core Functions

#### 1. Main Orchestrator API

```python
from pathlib import Path
from typing import List, Optional, Dict, Any
from dataclasses import dataclass
from enum import Enum

class MoEStage(Enum):
    """MoE workflow stages"""
    STAGE_0_TASK_ANALYSIS = 0
    STAGE_1_EXPERT_DIVERGENCE = 1
    STAGE_2_CONVERGENCE = 2
    # Future: STAGE_3-8 for full SDLC

@dataclass
class MoEConfig:
    """Configuration for MoE analysis"""
    max_experts: int = 5
    timeout_seconds: int = 300
    token_budget_per_expert: int = 20000
    parallel_execution: bool = True
    auto_commit: bool = True
    commit_per_stage: bool = True

@dataclass
class MoEResult:
    """Result of MoE analysis"""
    task: str
    task_type: str
    experts_used: List[str]
    analyses: List['ExpertAnalysis']
    convergence: 'Convergence'
    confidence: float
    recommendations: List['Recommendation']
    metadata: Dict[str, Any]
    output_files: List[Path]
    git_commits: List[str]
    execution_time_seconds: float
    total_tokens_used: int

def run_moe_analysis(
    task: str,
    task_type: Optional[str] = None,
    expert_panel: Optional[List[str]] = None,
    output_dir: Path = Path("."),
    config: Optional[MoEConfig] = None
) -> MoEResult:
    """
    Run complete MoE analysis (Stages 0-2).

    Args:
        task: The decision/question to analyze
        task_type: Optional task classification (e.g., "architecture", "implementation")
                  If None, will be auto-detected in Stage 0
        expert_panel: Optional explicit expert list. If None, selected based on task_type
        output_dir: Directory for output files (default: current directory)
        config: Optional configuration overrides

    Returns:
        MoEResult with convergence analysis, confidence scores, and recommendations

    Raises:
        ValueError: If task is empty or invalid
        ExpertExecutionError: If all experts fail to respond
        ConvergenceError: If synthesis cannot reach minimum confidence threshold

    Example:
        >>> result = run_moe_analysis(
        ...     task="Should we use PostgreSQL or MongoDB for our API?",
        ...     task_type="architecture"
        ... )
        >>> print(f"Confidence: {result.confidence}%")
        >>> print(f"Recommendation: {result.convergence.primary_recommendation}")
    """
    pass
```

#### 2. Expert Execution

```python
from anthropic import AsyncAnthropic
from anthropic.types import Message

@dataclass
class ExpertAnalysis:
    """Single expert's analysis"""
    expert_name: str
    expert_role: str
    analysis: str
    confidence: float
    key_points: List[str]
    recommendations: List[str]
    tokens_used: int
    execution_time_seconds: float
    raw_response: Message

async def execute_expert(
    expert_name: str,
    prompt: str,
    context: Dict[str, Any],
    client: AsyncAnthropic,
    timeout_seconds: int = 300,
    max_tokens: int = 20000
) -> ExpertAnalysis:
    """
    Execute single expert analysis.

    Args:
        expert_name: Name of the expert agent (from ~/.claude/agents/)
        prompt: The analysis prompt/question
        context: Additional context (task details, constraints, etc.)
        client: Anthropic async client
        timeout_seconds: Execution timeout
        max_tokens: Token budget for this expert

    Returns:
        ExpertAnalysis with response and metadata

    Raises:
        ExpertTimeoutError: If execution exceeds timeout
        ExpertAPIError: If API call fails

    Example:
        >>> client = AsyncAnthropic(api_key=os.getenv("ANTHROPIC_API_KEY"))
        >>> analysis = await execute_expert(
        ...     expert_name="practical-programmer",
        ...     prompt="Evaluate database options...",
        ...     context={"budget": "$10k/month"},
        ...     client=client
        ... )
    """
    pass

async def execute_experts_parallel(
    experts: List[str],
    prompt: str,
    context: Dict[str, Any],
    client: AsyncAnthropic,
    timeout_seconds: int = 300
) -> List[ExpertAnalysis]:
    """
    Execute multiple experts in parallel.

    Args:
        experts: List of expert names
        prompt: Analysis prompt
        context: Shared context
        client: Anthropic async client
        timeout_seconds: Per-expert timeout

    Returns:
        List of ExpertAnalysis in same order as input experts

    Example:
        >>> analyses = await execute_experts_parallel(
        ...     experts=["practical-programmer", "api-architect", "project-orchestrator"],
        ...     prompt="Should we use REST or GraphQL?",
        ...     context={"team_size": 5},
        ...     client=client
        ... )
    """
    # Create tasks for all experts
    tasks = [
        execute_expert(expert, prompt, context, client, timeout_seconds)
        for expert in experts
    ]

    # Execute in parallel with asyncio.gather
    results = await asyncio.gather(*tasks, return_exceptions=True)

    # Handle failures with fallback logic
    analyses = []
    for expert, result in zip(experts, results):
        if isinstance(result, Exception):
            # Log error, use fallback expert or skip
            logger.error(f"Expert {expert} failed: {result}")
            # Optionally retry with fallback
        else:
            analyses.append(result)

    return analyses
```

#### 3. Convergence Synthesis

```python
from typing import Tuple, Counter

@dataclass
class Convergence:
    """Convergence analysis result"""
    consensus_level: str  # "unanimous", "strong", "moderate", "weak"
    overall_confidence: float
    confidence_by_domain: Dict[str, float]
    consensus_matrix: Dict[str, List[str]]  # decision → agreeing experts
    voting_matrix: Dict[str, Dict[str, str]]  # decision → expert → vote
    primary_recommendation: str
    alternative_recommendations: List[str]
    critical_decisions: List['CriticalDecision']
    agreement_factors: Dict[Tuple[str, str], float]  # (expert1, expert2) → agreement

@dataclass
class CriticalDecision:
    """Decision requiring attention"""
    decision: str
    confidence: float
    expert_votes: Dict[str, str]
    consensus_level: str
    recommendation: str
    requires_recursive_moe: bool

def synthesize_convergence(
    analyses: List[ExpertAnalysis],
    task: str,
    confidence_thresholds: Optional[Dict[str, float]] = None
) -> Convergence:
    """
    Synthesize convergence from multiple expert analyses.

    Args:
        analyses: List of expert analyses
        task: Original task description
        confidence_thresholds: Optional custom thresholds
            Default: {"unanimous": 0.95, "strong": 0.80, "moderate": 0.60}

    Returns:
        Convergence with consensus detection and confidence scoring

    Algorithm:
        1. Extract key decisions from each analysis
        2. Build consensus matrix (which experts agree on what)
        3. Calculate agreement factors between expert pairs
        4. Compute overall confidence using weighted voting
        5. Identify critical decisions with low consensus
        6. Generate primary and alternative recommendations

    Example:
        >>> convergence = synthesize_convergence(
        ...     analyses=[analysis1, analysis2, analysis3],
        ...     task="Database selection"
        ... )
        >>> print(convergence.consensus_level)  # "strong"
        >>> print(convergence.overall_confidence)  # 0.85
    """
    pass

def calculate_overall_confidence(
    analyses: List[ExpertAnalysis],
    consensus_factor: float,
    domain_weights: Optional[Dict[str, float]] = None
) -> float:
    """
    Calculate overall confidence score.

    Formula (from MoE convergence):
        Overall = Σ(Expert_Confidence × Domain_Weight × Agreement_Factor) / n × Consensus_Factor

    Args:
        analyses: Expert analyses with individual confidence scores
        consensus_factor: Multiplier based on agreement level (0.9-1.0)
        domain_weights: Optional weights per expert domain (default: all 1.0)

    Returns:
        Overall confidence score (0.0-1.0)

    Example:
        >>> confidence = calculate_overall_confidence(
        ...     analyses=analyses,
        ...     consensus_factor=0.9,  # strong but not unanimous
        ...     domain_weights={"architecture": 1.2, "implementation": 1.0}
        ... )
    """
    if not domain_weights:
        domain_weights = {analysis.expert_name: 1.0 for analysis in analyses}

    weighted_sum = sum(
        analysis.confidence * domain_weights.get(analysis.expert_role, 1.0)
        for analysis in analyses
    )

    return (weighted_sum / len(analyses)) * consensus_factor
```

#### 4. Expert Selection (Phase 1)

```python
from typing import Dict, List

class ExpertRegistry:
    """Registry for expert selection"""

    # Phase 1: Hardcoded expert panels (validated by recursive MoE)
    EXPERT_PANELS: Dict[str, List[str]] = {
        "architecture": [
            "project-orchestrator",
            "api-architect",
            "practical-programmer"
        ],
        "implementation": [
            "practical-programmer",
            "test-engineer",
            "deployment-orchestrator"
        ],
        "research": [
            "deep-researcher",
            "mercurio-orchestrator",
            "practical-programmer"
        ],
        "database": [
            "api-architect",
            "practical-programmer",
            "postgresql-database-expert"
        ],
        "deployment": [
            "deployment-orchestrator",
            "devops-specialist",
            "practical-programmer"
        ],
        "testing": [
            "test-engineer",
            "practical-programmer",
            "quality-architect"
        ],
        "api-design": [
            "api-architect",
            "practical-programmer",
            "rest-api-specialist"
        ]
    }

    DEFAULT_PANEL: List[str] = [
        "practical-programmer",
        "mercurio-orchestrator",
        "deep-researcher"
    ]

    @classmethod
    def select_experts(
        cls,
        task_type: str,
        max_experts: int = 5
    ) -> List[str]:
        """
        Select experts for given task type (Phase 1: hardcoded).

        Args:
            task_type: Type of task (e.g., "architecture", "implementation")
            max_experts: Maximum number of experts (default: 5)

        Returns:
            List of expert names

        Example:
            >>> experts = ExpertRegistry.select_experts("architecture")
            >>> # Returns: ["project-orchestrator", "api-architect", "practical-programmer"]
        """
        panel = cls.EXPERT_PANELS.get(task_type, cls.DEFAULT_PANEL)
        return panel[:max_experts]

    @classmethod
    def get_available_task_types(cls) -> List[str]:
        """Get all available task types with curated panels."""
        return list(cls.EXPERT_PANELS.keys())
```

#### 5. Git Integration

```python
from git import Repo
from pathlib import Path
from datetime import datetime

@dataclass
class GitCommitMetadata:
    """Metadata for MoE git commits"""
    stage: int
    stage_name: str
    task: str
    experts: List[str]
    confidence: float
    consensus: str
    workflow_id: str
    linear_url: Optional[str] = None

def commit_stage(
    repo_path: Path,
    stage: int,
    stage_name: str,
    metadata: GitCommitMetadata,
    files_to_add: List[Path]
) -> str:
    """
    Commit MoE stage with standardized metadata.

    Args:
        repo_path: Path to git repository
        stage: Stage number (0-8)
        stage_name: Human-readable stage name
        metadata: Commit metadata
        files_to_add: Files to include in commit

    Returns:
        Commit SHA

    Commit Format (validated by recursive MoE at 91% confidence):
        feat(moe): <task> - Stage <N> (<stage-name>) [<confidence>%]

        <stage-specific details>

        MoE-Experts: <expert-list>
        MoE-Confidence: <confidence>%
        MoE-Consensus: <unanimous|strong|moderate>
        MoE-ID: <workflow-id>

        Linear: <issue-url>
        Co-Authored-By: Claude <noreply@anthropic.com>

    Example:
        >>> commit_sha = commit_stage(
        ...     repo_path=Path("."),
        ...     stage=2,
        ...     stage_name="convergence",
        ...     metadata=metadata,
        ...     files_to_add=[Path("stage-2-convergence/report.md")]
        ... )
    """
    repo = Repo(repo_path)

    # Add files
    for file in files_to_add:
        repo.index.add([str(file)])

    # Build commit message
    commit_message = _build_commit_message(stage, stage_name, metadata)

    # Commit
    commit = repo.index.commit(commit_message)

    return commit.hexsha

def _build_commit_message(
    stage: int,
    stage_name: str,
    metadata: GitCommitMetadata
) -> str:
    """Build standardized commit message."""
    experts_str = ", ".join(metadata.experts)

    message = f"""feat(moe): {metadata.task} - Stage {stage} ({stage_name}) [{metadata.confidence:.0%}]

Stage {stage} ({stage_name}) completed with {metadata.consensus} consensus.

MoE-Experts: {experts_str}
MoE-Confidence: {metadata.confidence:.0%}
MoE-Consensus: {metadata.consensus}
MoE-ID: {metadata.workflow_id}
"""

    if metadata.linear_url:
        message += f"\nLinear: {metadata.linear_url}"

    message += "\n\nCo-Authored-By: Claude <noreply@anthropic.com>"

    return message
```

---

## Component Specifications

### 1. Orchestrator (`orchestrator.py`)

**Responsibilities**:
- Coordinate entire MoE workflow (Stages 0-2)
- Manage state and error recovery
- Track execution metrics (time, tokens, cost)
- Generate output files and reports

**Key Functions**:
```python
class MoEOrchestrator:
    """Main orchestrator for MoE pattern"""

    def __init__(self, config: MoEConfig):
        self.config = config
        self.client = AsyncAnthropic(api_key=os.getenv("ANTHROPIC_API_KEY"))
        self.expert_registry = ExpertRegistry()
        self.executor = ExpertExecutor(self.client)
        self.synthesizer = ConvergenceSynthesizer()
        self.git = GitIntegration()

    async def run_analysis(
        self,
        task: str,
        task_type: Optional[str] = None,
        expert_panel: Optional[List[str]] = None,
        output_dir: Path = Path(".")
    ) -> MoEResult:
        """Run complete MoE analysis."""

        # Stage 0: Task Analysis
        if not task_type:
            task_type = await self._analyze_task_type(task)

        # Select experts
        experts = expert_panel or self.expert_registry.select_experts(
            task_type,
            max_experts=self.config.max_experts
        )

        # Stage 1: Expert Divergence (parallel execution)
        analyses = await self.executor.execute_experts_parallel(
            experts=experts,
            prompt=self._build_expert_prompt(task, task_type),
            context={"task": task, "task_type": task_type},
            timeout_seconds=self.config.timeout_seconds
        )

        # Save Stage 1 outputs
        stage1_dir = output_dir / "stage-1-expert-divergence"
        stage1_files = self._save_expert_analyses(analyses, stage1_dir)

        # Git commit Stage 1
        if self.config.commit_per_stage:
            self.git.commit_stage(
                stage=1,
                stage_name="expert-divergence",
                metadata=self._build_metadata(experts, analyses),
                files_to_add=stage1_files
            )

        # Stage 2: Convergence Synthesis
        convergence = self.synthesizer.synthesize_convergence(
            analyses=analyses,
            task=task
        )

        # Save Stage 2 outputs
        stage2_dir = output_dir / "stage-2-convergence"
        stage2_files = self._save_convergence_report(convergence, stage2_dir)

        # Git commit Stage 2
        if self.config.commit_per_stage:
            self.git.commit_stage(
                stage=2,
                stage_name="convergence",
                metadata=self._build_metadata(
                    experts,
                    analyses,
                    convergence.overall_confidence
                ),
                files_to_add=stage2_files
            )

        # Build result
        return MoEResult(
            task=task,
            task_type=task_type,
            experts_used=experts,
            analyses=analyses,
            convergence=convergence,
            confidence=convergence.overall_confidence,
            recommendations=self._extract_recommendations(convergence),
            metadata=self._build_result_metadata(),
            output_files=stage1_files + stage2_files,
            git_commits=self.git.get_commits(),
            execution_time_seconds=self._calculate_execution_time(),
            total_tokens_used=self._calculate_total_tokens(analyses)
        )
```

### 2. Expert Execution (`executor.py`)

**Responsibilities**:
- Load expert agent definitions from `~/.claude/agents/`
- Execute experts in parallel using `asyncio`
- Handle retries, timeouts, and errors
- Track per-expert metrics

**Implementation Strategy**:
```python
class ExpertExecutor:
    """Handles parallel expert execution"""

    def __init__(self, client: AsyncAnthropic):
        self.client = client
        self.agents_dir = Path.home() / ".claude" / "agents"

    def _load_expert_prompt(self, expert_name: str) -> str:
        """Load expert system prompt from ~/.claude/agents/"""
        agent_file = self.agents_dir / f"{expert_name}.md"
        if not agent_file.exists():
            raise ExpertNotFoundError(f"Expert {expert_name} not found")

        return agent_file.read_text()

    async def execute_expert(
        self,
        expert_name: str,
        prompt: str,
        context: Dict[str, Any],
        timeout_seconds: int = 300,
        max_tokens: int = 20000
    ) -> ExpertAnalysis:
        """Execute single expert with retry logic."""

        expert_system_prompt = self._load_expert_prompt(expert_name)

        # Build messages
        messages = [
            {
                "role": "user",
                "content": self._format_expert_prompt(prompt, context)
            }
        ]

        # Execute with timeout
        try:
            async with asyncio.timeout(timeout_seconds):
                response = await self.client.messages.create(
                    model="claude-sonnet-4-5",
                    max_tokens=max_tokens,
                    system=expert_system_prompt,
                    messages=messages
                )
        except asyncio.TimeoutError:
            raise ExpertTimeoutError(f"{expert_name} exceeded {timeout_seconds}s")

        # Parse response
        return self._parse_expert_response(expert_name, response)

    async def execute_experts_parallel(
        self,
        experts: List[str],
        prompt: str,
        context: Dict[str, Any],
        timeout_seconds: int = 300
    ) -> List[ExpertAnalysis]:
        """Execute multiple experts in parallel."""

        tasks = [
            self.execute_expert(expert, prompt, context, timeout_seconds)
            for expert in experts
        ]

        # Gather with exception handling
        results = await asyncio.gather(*tasks, return_exceptions=True)

        # Process results
        analyses = []
        failures = []

        for expert, result in zip(experts, results):
            if isinstance(result, Exception):
                logger.error(f"Expert {expert} failed: {result}")
                failures.append((expert, result))
            else:
                analyses.append(result)

        # Require at least 3 successful analyses
        if len(analyses) < 3:
            raise ExpertExecutionError(
                f"Too many expert failures. Got {len(analyses)}/5 successes."
            )

        return analyses
```

**Error Handling**:
- Timeout: Retry once with exponential backoff
- API Error: Log and skip expert
- All experts fail: Raise `ExpertExecutionError`
- Partial failures: Continue if ≥3 experts succeed

### 3. Convergence Synthesis (`convergence.py`)

**Responsibilities**:
- Detect consensus across expert analyses
- Calculate confidence scores
- Identify critical decisions
- Generate recommendations

**Consensus Detection Algorithm**:
```python
class ConvergenceSynthesizer:
    """Synthesizes convergence from expert analyses"""

    def synthesize_convergence(
        self,
        analyses: List[ExpertAnalysis],
        task: str
    ) -> Convergence:
        """Main synthesis algorithm."""

        # 1. Extract key decisions from each analysis
        decisions_by_expert = self._extract_decisions(analyses)

        # 2. Build consensus matrix
        consensus_matrix = self._build_consensus_matrix(decisions_by_expert)

        # 3. Calculate agreement factors
        agreement_factors = self._calculate_agreement_factors(analyses)

        # 4. Compute confidence scores
        overall_confidence = self._calculate_overall_confidence(
            analyses,
            consensus_factor=self._determine_consensus_factor(consensus_matrix)
        )

        confidence_by_domain = self._calculate_domain_confidence(analyses)

        # 5. Identify critical decisions
        critical_decisions = self._identify_critical_decisions(
            consensus_matrix,
            threshold=0.80
        )

        # 6. Generate recommendations
        primary_rec = self._generate_primary_recommendation(
            consensus_matrix,
            analyses
        )

        alternative_recs = self._generate_alternative_recommendations(
            consensus_matrix,
            critical_decisions
        )

        # 7. Determine consensus level
        consensus_level = self._determine_consensus_level(overall_confidence)

        return Convergence(
            consensus_level=consensus_level,
            overall_confidence=overall_confidence,
            confidence_by_domain=confidence_by_domain,
            consensus_matrix=consensus_matrix,
            voting_matrix=self._build_voting_matrix(decisions_by_expert),
            primary_recommendation=primary_rec,
            alternative_recommendations=alternative_recs,
            critical_decisions=critical_decisions,
            agreement_factors=agreement_factors
        )

    def _extract_decisions(
        self,
        analyses: List[ExpertAnalysis]
    ) -> Dict[str, List[str]]:
        """Extract key decisions from expert analyses using keyword matching."""

        # Simple keyword-based extraction (Phase 1)
        decision_keywords = [
            "recommend", "suggest", "should", "must", "prefer",
            "approach", "strategy", "architecture", "implementation"
        ]

        decisions_by_expert = {}

        for analysis in analyses:
            decisions = []
            for sentence in analysis.analysis.split(". "):
                if any(kw in sentence.lower() for kw in decision_keywords):
                    decisions.append(sentence.strip())
            decisions_by_expert[analysis.expert_name] = decisions

        return decisions_by_expert

    def _build_consensus_matrix(
        self,
        decisions_by_expert: Dict[str, List[str]]
    ) -> Dict[str, List[str]]:
        """Build matrix showing which experts agree on which decisions."""

        consensus = {}

        # Group similar decisions using fuzzy matching
        all_decisions = [
            decision
            for decisions in decisions_by_expert.values()
            for decision in decisions
        ]

        for decision in all_decisions:
            agreeing_experts = [
                expert
                for expert, decisions in decisions_by_expert.items()
                if self._decision_matches(decision, decisions)
            ]

            if decision not in consensus:
                consensus[decision] = agreeing_experts

        return consensus

    def _calculate_agreement_factors(
        self,
        analyses: List[ExpertAnalysis]
    ) -> Dict[Tuple[str, str], float]:
        """Calculate pairwise agreement between experts."""

        agreement = {}

        for i, analysis1 in enumerate(analyses):
            for analysis2 in analyses[i+1:]:
                # Simple cosine similarity on key points
                similarity = self._calculate_similarity(
                    analysis1.key_points,
                    analysis2.key_points
                )

                agreement[(analysis1.expert_name, analysis2.expert_name)] = similarity

        return agreement

    def _determine_consensus_factor(
        self,
        consensus_matrix: Dict[str, List[str]]
    ) -> float:
        """Determine consensus factor (0.8-1.0) based on agreement level."""

        if not consensus_matrix:
            return 0.8

        # Calculate average agreement
        agreement_counts = [len(experts) for experts in consensus_matrix.values()]
        avg_agreement = sum(agreement_counts) / len(agreement_counts)
        max_experts = max(agreement_counts)

        agreement_ratio = avg_agreement / max_experts

        # Map to consensus factor
        if agreement_ratio >= 0.95:
            return 1.0  # Unanimous
        elif agreement_ratio >= 0.80:
            return 0.95  # Strong
        elif agreement_ratio >= 0.60:
            return 0.90  # Moderate
        else:
            return 0.85  # Weak

    def _determine_consensus_level(self, confidence: float) -> str:
        """Determine consensus level from confidence score."""
        if confidence >= 0.95:
            return "unanimous"
        elif confidence >= 0.80:
            return "strong"
        elif confidence >= 0.60:
            return "moderate"
        else:
            return "weak"
```

### 4. Expert Selection (`expert_registry.py`)

**Phase 1 Implementation** (validated at 85% confidence):

```python
class ExpertRegistry:
    """Expert selection registry (Phase 1: hardcoded panels)"""

    # Curated expert panels for common task types
    EXPERT_PANELS = {
        "architecture": [
            "project-orchestrator",
            "api-architect",
            "practical-programmer",
            "mercurio-orchestrator",
            "deep-researcher"
        ],
        "implementation": [
            "practical-programmer",
            "test-engineer",
            "deployment-orchestrator",
            "code-reviewer",
            "performance-optimizer"
        ],
        "research": [
            "deep-researcher",
            "mercurio-orchestrator",
            "practical-programmer",
            "industry-analyst",
            "academic-researcher"
        ],
        "database": [
            "api-architect",
            "practical-programmer",
            "postgresql-expert",
            "data-architect",
            "performance-optimizer"
        ],
        "deployment": [
            "deployment-orchestrator",
            "devops-specialist",
            "practical-programmer",
            "kubernetes-expert",
            "monitoring-specialist"
        ],
        "testing": [
            "test-engineer",
            "practical-programmer",
            "quality-architect",
            "automation-specialist",
            "security-tester"
        ],
        "api-design": [
            "api-architect",
            "practical-programmer",
            "rest-api-specialist",
            "graphql-expert",
            "integration-architect"
        ],
        "security": [
            "security-architect",
            "practical-programmer",
            "penetration-tester",
            "compliance-expert",
            "cryptography-specialist"
        ],
        "performance": [
            "performance-optimizer",
            "practical-programmer",
            "database-tuner",
            "caching-expert",
            "profiling-specialist"
        ],
        "ui-ux": [
            "ux-designer",
            "frontend-architect",
            "accessibility-expert",
            "interaction-designer",
            "practical-programmer"
        ]
    }

    DEFAULT_PANEL = [
        "practical-programmer",
        "mercurio-orchestrator",
        "deep-researcher",
        "project-orchestrator",
        "deployment-orchestrator"
    ]

    @classmethod
    def select_experts(
        cls,
        task_type: str,
        max_experts: int = 5
    ) -> List[str]:
        """Select experts for given task type."""
        panel = cls.EXPERT_PANELS.get(task_type, cls.DEFAULT_PANEL)
        return panel[:max_experts]
```

**Future Phases** (out of MVP scope):

**Phase 2 (Weeks 3-4)**: Dynamic fallback
- Keyword matching for unknown task types
- Log unmatched patterns for learning

**Phase 3 (Month 2+)**: Learning layer
- Track expert performance metrics
- Promote successful patterns to curated lists
- Self-improvement through usage data

### 5. Git Integration (`git_integration.py`)

**Per-Stage Commit Strategy** (validated at 91% confidence):

```python
from git import Repo
from pathlib import Path
import uuid

class GitIntegration:
    """Git integration with per-stage commits"""

    def __init__(self, repo_path: Path = Path(".")):
        self.repo = Repo(repo_path)
        self.workflow_id = str(uuid.uuid4())[:8]
        self.commits = []

    def commit_stage(
        self,
        stage: int,
        stage_name: str,
        metadata: GitCommitMetadata,
        files_to_add: List[Path]
    ) -> str:
        """
        Commit MoE stage with standardized metadata.

        Commit format (validated by recursive MoE):
            feat(moe): <task> - Stage <N> (<stage-name>) [<confidence>%]

            <stage-specific details>

            MoE-Experts: <expert-list>
            MoE-Confidence: <confidence>%
            MoE-Consensus: <unanimous|strong|moderate>
            MoE-ID: <workflow-id>

            Linear: <issue-url>
            Co-Authored-By: Claude <noreply@anthropic.com>
        """

        # Add files to index
        for file in files_to_add:
            self.repo.index.add([str(file)])

        # Build commit message
        message = self._build_commit_message(stage, stage_name, metadata)

        # Commit
        commit = self.repo.index.commit(message)
        self.commits.append(commit.hexsha)

        return commit.hexsha

    def _build_commit_message(
        self,
        stage: int,
        stage_name: str,
        metadata: GitCommitMetadata
    ) -> str:
        """Build standardized commit message."""

        experts_str = ", ".join(metadata.experts)
        confidence_pct = f"{metadata.confidence * 100:.0f}"

        # Build stage-specific details
        if stage == 0:
            details = f"Analyzed task type: {metadata.task}"
        elif stage == 1:
            details = f"Executed {len(metadata.experts)} experts in parallel"
        elif stage == 2:
            details = f"Synthesized {metadata.consensus} consensus"
        else:
            details = f"Stage {stage} completed"

        message = f"""feat(moe): {metadata.task} - Stage {stage} ({stage_name}) [{confidence_pct}%]

{details}

MoE-Experts: {experts_str}
MoE-Confidence: {confidence_pct}%
MoE-Consensus: {metadata.consensus}
MoE-ID: {metadata.workflow_id}
"""

        if metadata.linear_url:
            message += f"\nLinear: {metadata.linear_url}"

        message += "\n\nCo-Authored-By: Claude <noreply@anthropic.com>"

        return message

    def get_commits(self) -> List[str]:
        """Get list of commit SHAs for this workflow."""
        return self.commits
```

**Helper Script** (`scripts/moe-commit.sh`):

```bash
#!/bin/bash
# Helper script for manual MoE commits (fallback)

STAGE=$1
STAGE_NAME=$2
TASK=$3
CONFIDENCE=$4
EXPERTS=$5
CONSENSUS=$6
WORKFLOW_ID=${7:-$(uuidgen | cut -d'-' -f1)}

if [ -z "$STAGE" ] || [ -z "$STAGE_NAME" ] || [ -z "$TASK" ]; then
    echo "Usage: moe-commit.sh <stage> <stage-name> <task> <confidence> <experts> <consensus> [workflow-id]"
    exit 1
fi

# Add stage files
git add stage-${STAGE}-*

# Build commit message
cat > /tmp/moe-commit-msg << EOF
feat(moe): ${TASK} - Stage ${STAGE} (${STAGE_NAME}) [${CONFIDENCE}%]

Stage ${STAGE} (${STAGE_NAME}) completed.

MoE-Experts: ${EXPERTS}
MoE-Confidence: ${CONFIDENCE}%
MoE-Consensus: ${CONSENSUS}
MoE-ID: ${WORKFLOW_ID}

Co-Authored-By: Claude <noreply@anthropic.com>
EOF

# Commit
git commit -F /tmp/moe-commit-msg

echo "Committed stage ${STAGE} with workflow ID: ${WORKFLOW_ID}"
```

---

## Implementation Details

### File Structure

```
moe-orchestrator/
├── README.md                           # Project overview
├── pyproject.toml                       # Dependencies and config
├── .gitignore
├── .env.example                         # API key template
│
├── src/
│   ├── moe/
│   │   ├── __init__.py                 # Package exports
│   │   ├── orchestrator.py             # Main orchestrator (200 lines)
│   │   ├── executor.py                 # Expert execution (150 lines)
│   │   ├── convergence.py              # Synthesis logic (250 lines)
│   │   ├── expert_registry.py          # Expert selection (80 lines)
│   │   ├── git_integration.py          # Git automation (100 lines)
│   │   ├── models.py                   # Data models (150 lines)
│   │   ├── cli.py                      # CLI interface (100 lines)
│   │   └── utils.py                    # Helpers (50 lines)
│   └── __init__.py
│
├── tests/
│   ├── __init__.py
│   ├── test_orchestrator.py            # Orchestrator tests
│   ├── test_executor.py                # Execution tests
│   ├── test_convergence.py             # Synthesis tests
│   ├── test_expert_selection.py        # Selection tests
│   ├── test_git_integration.py         # Git tests
│   ├── fixtures/                       # Test fixtures
│   │   ├── mock_experts.py
│   │   └── sample_analyses.py
│   └── integration/
│       └── test_full_workflow.py       # End-to-end tests
│
├── examples/
│   ├── basic_analysis.py               # Simple example
│   ├── custom_experts.py               # Custom panel example
│   └── recursive_moe.py                # Recursive MoE example
│
├── scripts/
│   ├── moe-commit.sh                   # Git commit helper
│   └── validate-experts.py             # Check expert availability
│
├── docs/
│   ├── architecture.md                 # Architecture overview
│   ├── api-reference.md                # API documentation
│   ├── examples.md                     # Usage examples
│   └── roadmap.md                      # Future enhancements
│
└── output/                              # Default output directory
    └── .gitkeep
```

### Configuration

**Configuration File** (`moe.yaml`):

```yaml
# MoE Orchestrator Configuration

# Expert selection
expert_panels:
  architecture:
    - project-orchestrator
    - api-architect
    - practical-programmer
    - mercurio-orchestrator
    - deep-researcher

  implementation:
    - practical-programmer
    - test-engineer
    - deployment-orchestrator
    - code-reviewer
    - performance-optimizer

  research:
    - deep-researcher
    - mercurio-orchestrator
    - practical-programmer
    - industry-analyst
    - academic-researcher

  # Add more panels...

default_panel:
  - practical-programmer
  - mercurio-orchestrator
  - deep-researcher
  - project-orchestrator
  - deployment-orchestrator

# Execution settings
execution:
  max_experts: 5
  timeout_seconds: 300
  token_budget_per_expert: 20000
  parallel: true
  retry_attempts: 1
  retry_delay_seconds: 5

# Confidence thresholds
confidence:
  unanimous: 0.95
  strong: 0.80
  moderate: 0.60
  weak: 0.40

# Git integration
git:
  enabled: true
  commit_per_stage: true
  auto_commit: true
  branch_prefix: "moe"
  include_metadata: true

# Output settings
output:
  directory: "./output"
  markdown_reports: true
  json_metadata: true
  include_raw_responses: false

# Linear integration (future)
linear:
  enabled: false
  project_id: null
  auto_create_issues: false

# Logging
logging:
  level: INFO
  file: "./moe.log"
  include_api_calls: true
```

**Environment Variables** (`.env`):

```bash
# Required
ANTHROPIC_API_KEY=your_api_key_here

# Optional
MoE_CONFIG_PATH=./moe.yaml
MoE_OUTPUT_DIR=./output
MoE_EXPERTS_DIR=~/.claude/agents
MoE_LOG_LEVEL=INFO

# Git
MoE_GIT_ENABLED=true
MoE_GIT_AUTO_COMMIT=true

# Linear (future)
LINEAR_API_KEY=your_linear_key_here
LINEAR_PROJECT_ID=your_project_id
```

### Dependencies

**`pyproject.toml`**:

```toml
[project]
name = "moe-orchestrator"
version = "1.0.0"
description = "Mixture of Experts pattern implementation for better decisions"
authors = [{name = "Lumina Project"}]
requires-python = ">=3.11"
dependencies = [
    "anthropic>=0.39.0",
    "pydantic>=2.9.0",
    "pyyaml>=6.0.2",
    "gitpython>=3.1.43",
    "click>=8.1.7",
    "rich>=13.7.1",
    "python-dotenv>=1.0.1",
]

[project.optional-dependencies]
dev = [
    "pytest>=8.3.0",
    "pytest-asyncio>=0.24.0",
    "pytest-cov>=5.0.0",
    "black>=24.8.0",
    "ruff>=0.6.0",
    "mypy>=1.11.0",
    "pre-commit>=3.8.0",
]

[project.scripts]
moe = "moe.cli:main"

[build-system]
requires = ["setuptools>=68.0"]
build-backend = "setuptools.build_meta"

[tool.pytest.ini_options]
asyncio_mode = "auto"
testpaths = ["tests"]
python_files = ["test_*.py"]
python_classes = ["Test*"]
python_functions = ["test_*"]

[tool.black]
line-length = 100
target-version = ['py311']

[tool.ruff]
line-length = 100
select = ["E", "F", "I", "N", "W"]
ignore = ["E501"]

[tool.mypy]
python_version = "3.11"
warn_return_any = true
warn_unused_configs = true
disallow_untyped_defs = true
```

**Installation**:

```bash
# Clone repository
git clone <repo-url>
cd moe-orchestrator

# Create virtual environment
python3.11 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -e ".[dev]"

# Set up environment
cp .env.example .env
# Edit .env with your ANTHROPIC_API_KEY

# Verify installation
moe --version
moe --help
```

---

## Testing Strategy

### Unit Tests

**Test Coverage Requirements**: ≥85%

**`tests/test_expert_selection.py`**:

```python
import pytest
from moe.expert_registry import ExpertRegistry

def test_select_experts_architecture():
    """Test expert selection for architecture tasks."""
    experts = ExpertRegistry.select_experts("architecture")

    assert len(experts) == 5
    assert "project-orchestrator" in experts
    assert "api-architect" in experts
    assert "practical-programmer" in experts

def test_select_experts_unknown_type():
    """Test fallback to default panel for unknown task types."""
    experts = ExpertRegistry.select_experts("unknown-type")

    assert len(experts) == 5
    assert "practical-programmer" in experts
    assert "mercurio-orchestrator" in experts

def test_max_experts_limit():
    """Test max_experts parameter."""
    experts = ExpertRegistry.select_experts("architecture", max_experts=3)

    assert len(experts) == 3

def test_available_task_types():
    """Test getting available task types."""
    types = ExpertRegistry.get_available_task_types()

    assert "architecture" in types
    assert "implementation" in types
    assert "research" in types
    assert len(types) >= 5
```

**`tests/test_convergence.py`**:

```python
import pytest
from moe.convergence import ConvergenceSynthesizer
from moe.models import ExpertAnalysis

@pytest.fixture
def sample_analyses():
    """Sample expert analyses for testing."""
    return [
        ExpertAnalysis(
            expert_name="practical-programmer",
            expert_role="implementation",
            analysis="I recommend PostgreSQL for structured data...",
            confidence=0.85,
            key_points=["PostgreSQL", "ACID", "relational"],
            recommendations=["Use PostgreSQL"],
            tokens_used=5000,
            execution_time_seconds=12.3,
            raw_response=None
        ),
        ExpertAnalysis(
            expert_name="api-architect",
            expert_role="architecture",
            analysis="PostgreSQL is the best choice for this use case...",
            confidence=0.90,
            key_points=["PostgreSQL", "scalability", "ACID"],
            recommendations=["PostgreSQL with read replicas"],
            tokens_used=6000,
            execution_time_seconds=14.2,
            raw_response=None
        ),
        ExpertAnalysis(
            expert_name="mercurio-orchestrator",
            expert_role="philosophy",
            analysis="Consider PostgreSQL for wisdom and MongoDB for flexibility...",
            confidence=0.75,
            key_points=["PostgreSQL", "MongoDB", "trade-offs"],
            recommendations=["Evaluate both options"],
            tokens_used=8000,
            execution_time_seconds=18.5,
            raw_response=None
        )
    ]

def test_synthesize_convergence(sample_analyses):
    """Test convergence synthesis."""
    synthesizer = ConvergenceSynthesizer()
    convergence = synthesizer.synthesize_convergence(
        analyses=sample_analyses,
        task="Database selection"
    )

    assert convergence.overall_confidence > 0.70
    assert convergence.consensus_level in ["strong", "moderate"]
    assert "PostgreSQL" in convergence.primary_recommendation

def test_consensus_detection(sample_analyses):
    """Test consensus matrix building."""
    synthesizer = ConvergenceSynthesizer()

    decisions_by_expert = synthesizer._extract_decisions(sample_analyses)
    consensus_matrix = synthesizer._build_consensus_matrix(decisions_by_expert)

    # At least 2/3 experts should agree on PostgreSQL
    postgresql_agreement = [
        experts for decision, experts in consensus_matrix.items()
        if "PostgreSQL" in decision
    ]

    assert len(postgresql_agreement) > 0
    assert len(postgresql_agreement[0]) >= 2

def test_confidence_calculation(sample_analyses):
    """Test overall confidence calculation."""
    synthesizer = ConvergenceSynthesizer()

    confidence = synthesizer._calculate_overall_confidence(
        analyses=sample_analyses,
        consensus_factor=0.9
    )

    assert 0.0 <= confidence <= 1.0
    assert confidence > 0.70  # Should be reasonably high
```

**`tests/test_git_integration.py`**:

```python
import pytest
from pathlib import Path
from moe.git_integration import GitIntegration, GitCommitMetadata
from git import Repo
import tempfile
import shutil

@pytest.fixture
def temp_git_repo():
    """Create temporary git repository for testing."""
    temp_dir = Path(tempfile.mkdtemp())
    repo = Repo.init(temp_dir)

    # Configure git
    with repo.config_writer() as config:
        config.set_value("user", "name", "Test User")
        config.set_value("user", "email", "test@example.com")

    yield temp_dir, repo

    # Cleanup
    shutil.rmtree(temp_dir)

def test_commit_stage(temp_git_repo):
    """Test stage commit."""
    repo_path, _ = temp_git_repo

    # Create test file
    test_file = repo_path / "stage-1-test.md"
    test_file.write_text("# Test Stage 1")

    # Commit
    git = GitIntegration(repo_path)
    metadata = GitCommitMetadata(
        stage=1,
        stage_name="expert-divergence",
        task="Test task",
        experts=["expert1", "expert2"],
        confidence=0.85,
        consensus="strong",
        workflow_id="test123"
    )

    commit_sha = git.commit_stage(
        stage=1,
        stage_name="expert-divergence",
        metadata=metadata,
        files_to_add=[test_file]
    )

    assert commit_sha is not None
    assert len(git.get_commits()) == 1

def test_commit_message_format(temp_git_repo):
    """Test commit message formatting."""
    repo_path, repo = temp_git_repo

    # Create and commit file
    test_file = repo_path / "stage-2-test.md"
    test_file.write_text("# Test")

    git = GitIntegration(repo_path)
    metadata = GitCommitMetadata(
        stage=2,
        stage_name="convergence",
        task="Database selection",
        experts=["expert1", "expert2", "expert3"],
        confidence=0.88,
        consensus="strong",
        workflow_id="abc123"
    )

    git.commit_stage(
        stage=2,
        stage_name="convergence",
        metadata=metadata,
        files_to_add=[test_file]
    )

    # Verify commit message
    commit = repo.head.commit
    message = commit.message

    assert "feat(moe):" in message
    assert "Stage 2" in message
    assert "convergence" in message
    assert "88%" in message
    assert "MoE-Experts:" in message
    assert "MoE-Confidence:" in message
    assert "Co-Authored-By: Claude" in message
```

### Integration Tests

**`tests/integration/test_full_workflow.py`**:

```python
import pytest
import os
from pathlib import Path
from moe.orchestrator import run_moe_analysis
from moe.models import MoEConfig

@pytest.mark.skipif(
    not os.getenv("ANTHROPIC_API_KEY"),
    reason="Requires ANTHROPIC_API_KEY"
)
@pytest.mark.asyncio
async def test_full_moe_workflow():
    """Test complete MoE workflow end-to-end."""

    # Run analysis
    result = await run_moe_analysis(
        task="Should we use REST or GraphQL for our API?",
        task_type="api-design",
        output_dir=Path("./test-output"),
        config=MoEConfig(
            max_experts=3,  # Reduced for faster testing
            auto_commit=False  # Don't commit in tests
        )
    )

    # Verify result
    assert result is not None
    assert result.confidence > 0.0
    assert len(result.experts_used) == 3
    assert len(result.analyses) == 3
    assert result.convergence is not None
    assert result.convergence.consensus_level in [
        "unanimous", "strong", "moderate", "weak"
    ]

    # Verify outputs
    assert len(result.output_files) > 0
    for file in result.output_files:
        assert file.exists()

    # Cleanup
    import shutil
    shutil.rmtree("./test-output")
```

### Test Fixtures

**`tests/fixtures/mock_experts.py`**:

```python
from moe.models import ExpertAnalysis
from anthropic.types import Message

class MockExpertExecutor:
    """Mock executor for testing without API calls."""

    async def execute_expert(self, expert_name: str, prompt: str, **kwargs):
        """Return mock analysis."""
        return ExpertAnalysis(
            expert_name=expert_name,
            expert_role="mock",
            analysis=f"Mock analysis from {expert_name}",
            confidence=0.85,
            key_points=["point1", "point2"],
            recommendations=["recommendation1"],
            tokens_used=5000,
            execution_time_seconds=10.0,
            raw_response=None
        )

    async def execute_experts_parallel(self, experts, prompt, **kwargs):
        """Return mock analyses for all experts."""
        return [
            await self.execute_expert(expert, prompt)
            for expert in experts
        ]
```

---

## Performance Requirements

### MVP Targets

**Execution Time**:
- Single MoE analysis (5 experts): <10 minutes
- Per-expert execution: <2 minutes average
- Convergence synthesis: <30 seconds

**Token Usage**:
- Per-expert budget: 15,000-20,000 tokens
- Total per analysis: <100,000 tokens
- Cost per analysis: <$1.00 (at current Claude pricing)

**Memory**:
- Maximum memory usage: <1GB
- Minimal disk usage for outputs
- Efficient streaming of large responses

**Concurrency**:
- Concurrent analyses: 1 (sequential workflows)
- Concurrent experts: Up to 5 (parallel execution)
- API rate limiting: Respect Anthropic limits

### Performance Monitoring

**Metrics to Track**:

```python
@dataclass
class PerformanceMetrics:
    """Performance metrics for MoE analysis"""
    total_execution_time: float
    per_expert_times: Dict[str, float]
    total_tokens_used: int
    per_expert_tokens: Dict[str, int]
    convergence_time: float
    api_calls_made: int
    api_retries: int
    memory_peak_mb: float
    output_files_size_mb: float
```

**Logging**:

```python
import logging
import time

logger = logging.getLogger("moe.performance")

def log_performance_metrics(metrics: PerformanceMetrics):
    """Log performance metrics."""
    logger.info(f"MoE Analysis Performance:")
    logger.info(f"  Total time: {metrics.total_execution_time:.2f}s")
    logger.info(f"  Total tokens: {metrics.total_tokens_used:,}")
    logger.info(f"  Cost estimate: ${metrics.total_tokens_used * 0.00001:.2f}")
    logger.info(f"  Memory peak: {metrics.memory_peak_mb:.1f} MB")
    logger.info(f"  Expert times: {metrics.per_expert_times}")
```

---

## Security & Privacy

### API Key Management

**Environment Variables**:
```bash
# .env file (never commit!)
ANTHROPIC_API_KEY=sk-ant-...

# Load in application
from dotenv import load_dotenv
load_dotenv()
```

**.gitignore**:
```
.env
.env.local
*.key
credentials/
```

### Data Privacy

**Sensitive Data Handling**:
- Never include secrets in prompts
- Redact sensitive information before analysis
- Don't commit raw API responses if they contain user data

**Audit Trail**:
- Log all MoE executions with timestamps
- Track which experts were consulted
- Record confidence scores and decisions
- Enable git history for accountability

### Rate Limiting

**Anthropic API Limits**:
```python
class RateLimiter:
    """Simple rate limiter for API calls"""

    def __init__(self, max_requests_per_minute: int = 50):
        self.max_rpm = max_requests_per_minute
        self.requests = []

    async def acquire(self):
        """Wait if necessary to respect rate limits."""
        now = time.time()

        # Remove old requests
        self.requests = [ts for ts in self.requests if now - ts < 60]

        # Wait if at limit
        if len(self.requests) >= self.max_rpm:
            sleep_time = 60 - (now - self.requests[0])
            if sleep_time > 0:
                await asyncio.sleep(sleep_time)

        self.requests.append(now)
```

---

## Error Handling

### Failure Scenarios

**1. Expert Unavailable**:
```python
class ExpertNotFoundError(Exception):
    """Expert agent file not found."""
    pass

# Mitigation: Check ~/.claude/agents/ before execution
def validate_experts(experts: List[str]) -> Tuple[List[str], List[str]]:
    """Validate expert availability."""
    agents_dir = Path.home() / ".claude" / "agents"

    available = []
    missing = []

    for expert in experts:
        if (agents_dir / f"{expert}.md").exists():
            available.append(expert)
        else:
            missing.append(expert)

    return available, missing
```

**2. API Timeout**:
```python
class ExpertTimeoutError(Exception):
    """Expert execution exceeded timeout."""
    pass

# Mitigation: Retry with exponential backoff
async def execute_with_retry(
    func,
    max_retries: int = 2,
    base_delay: float = 5.0
):
    """Execute function with exponential backoff retry."""
    for attempt in range(max_retries + 1):
        try:
            return await func()
        except asyncio.TimeoutError:
            if attempt == max_retries:
                raise ExpertTimeoutError("Max retries exceeded")

            delay = base_delay * (2 ** attempt)
            logger.warning(f"Timeout, retrying in {delay}s...")
            await asyncio.sleep(delay)
```

**3. Convergence Failure**:
```python
class ConvergenceError(Exception):
    """Failed to reach minimum confidence threshold."""
    pass

# Mitigation: Flag for manual review
if convergence.overall_confidence < 0.40:
    logger.error("Low confidence, flagging for manual review")
    convergence.requires_manual_review = True
    convergence.review_reason = "Confidence below threshold"
```

**4. Git Commit Failure**:
```python
class GitCommitError(Exception):
    """Failed to commit to git."""
    pass

# Mitigation: Save outputs, allow manual commit
try:
    git.commit_stage(...)
except GitCommitError as e:
    logger.error(f"Git commit failed: {e}")
    logger.info("Outputs saved. Please commit manually:")
    logger.info(f"  git add {' '.join(str(f) for f in files)}")
    logger.info(f"  git commit -m 'feat(moe): {task}'")
```

### Error Recovery Strategy

```python
class MoEOrchestrator:
    """Orchestrator with error recovery."""

    async def run_analysis(self, task: str, **kwargs) -> MoEResult:
        """Run analysis with error recovery."""

        try:
            # Validate experts
            available, missing = validate_experts(self.experts)
            if len(available) < 3:
                raise ValueError(f"Insufficient experts: {len(available)}/3 minimum")

            # Execute with retry
            analyses = await self._execute_with_recovery(available, task)

            # Synthesize with fallback
            convergence = self._synthesize_with_fallback(analyses, task)

            # Commit with graceful degradation
            commits = self._commit_with_fallback(analyses, convergence)

            return MoEResult(...)

        except Exception as e:
            logger.error(f"MoE analysis failed: {e}")

            # Save partial results
            self._save_partial_results(analyses if 'analyses' in locals() else [])

            # Re-raise
            raise

    async def _execute_with_recovery(
        self,
        experts: List[str],
        task: str
    ) -> List[ExpertAnalysis]:
        """Execute experts with failure recovery."""

        analyses = []
        failures = []

        # Try primary experts
        for expert in experts:
            try:
                analysis = await execute_with_retry(
                    lambda: self.executor.execute_expert(expert, task)
                )
                analyses.append(analysis)
            except Exception as e:
                logger.error(f"Expert {expert} failed: {e}")
                failures.append(expert)

        # Use fallback experts if needed
        if len(analyses) < 3:
            fallback_experts = [
                e for e in self.expert_registry.DEFAULT_PANEL
                if e not in experts and e not in failures
            ]

            for expert in fallback_experts[:5 - len(analyses)]:
                try:
                    analysis = await self.executor.execute_expert(expert, task)
                    analyses.append(analysis)
                except:
                    continue

        if len(analyses) < 3:
            raise ExpertExecutionError(
                f"Failed to get 3 analyses. Got {len(analyses)}"
            )

        return analyses
```

---

## Extensibility Points

### Future Enhancements (v2+)

**1. Dynamic Expert Selection (Phase 2-3)**:
```python
# Phase 2: Keyword matching
class DynamicExpertSelector:
    """Dynamic expert selection using keyword matching."""

    def select_experts_dynamic(self, task: str) -> List[str]:
        """Select experts based on task keywords."""
        keywords = self._extract_keywords(task)

        expert_scores = {}
        for expert, profile in self.expert_profiles.items():
            score = self._calculate_relevance(keywords, profile)
            expert_scores[expert] = score

        # Return top 5 experts
        return sorted(expert_scores, key=expert_scores.get, reverse=True)[:5]

# Phase 3: Learning from usage
class LearningExpertSelector:
    """Learn from historical performance."""

    def track_expert_performance(
        self,
        task_type: str,
        expert: str,
        contributed_value: float
    ):
        """Track how valuable each expert was."""
        # Store in database/file
        self.performance_history[task_type][expert].append(contributed_value)

    def promote_successful_patterns(self):
        """Update EXPERT_PANELS based on learning."""
        for task_type, expert_scores in self.performance_history.items():
            # Calculate average value contribution
            avg_scores = {
                expert: np.mean(scores)
                for expert, scores in expert_scores.items()
            }

            # Promote high performers to curated panels
            top_experts = sorted(avg_scores, key=avg_scores.get, reverse=True)[:5]
            ExpertRegistry.EXPERT_PANELS[task_type] = top_experts
```

**2. Full SDLC Integration (Stages 3-8)**:
```python
# Stage 3: Recursive MoE for critical decisions
async def stage_3_recursive_moe(
    critical_decisions: List[CriticalDecision],
    focused_panel_size: int = 3
) -> List[Convergence]:
    """Run recursive MoE on critical decisions."""

    recursive_results = []

    for decision in critical_decisions:
        # Select focused panel for this decision
        experts = select_focused_panel(decision, n=focused_panel_size)

        # Run focused analysis
        result = await run_moe_analysis(
            task=decision.decision,
            expert_panel=experts,
            config=MoEConfig(max_experts=focused_panel_size)
        )

        recursive_results.append(result.convergence)

    return recursive_results

# Stage 4-8: Full SDLC automation
async def stage_4_specification(convergence: Convergence):
    """Generate technical specification."""
    pass

async def stage_5_planning(spec: TechnicalSpec):
    """Create project plan."""
    pass

async def stage_6_implementation(plan: ProjectPlan):
    """Execute implementation."""
    pass

async def stage_7_testing(implementation: Implementation):
    """Run comprehensive tests."""
    pass

async def stage_8_git_linear(results: AllResults):
    """Finalize git and Linear integration."""
    pass
```

**3. Linear Integration**:
```python
from linear_client import LinearClient

class LinearIntegration:
    """Linear project management integration."""

    def __init__(self, api_key: str):
        self.client = LinearClient(api_key)

    async def create_moe_workflow_issue(
        self,
        task: str,
        convergence: Convergence
    ) -> str:
        """Create Linear issue for MoE workflow."""

        issue = await self.client.create_issue(
            title=f"[MoE] {task}",
            description=self._format_convergence_for_linear(convergence),
            labels=["moe-analysis", f"confidence-{int(convergence.overall_confidence * 100)}"],
            project_id=self.project_id
        )

        return issue.url

    def _format_convergence_for_linear(self, convergence: Convergence) -> str:
        """Format convergence as Linear issue description."""
        return f"""
## MoE Analysis Summary

**Confidence**: {convergence.overall_confidence:.0%}
**Consensus**: {convergence.consensus_level}

### Primary Recommendation
{convergence.primary_recommendation}

### Expert Panel
{', '.join(convergence.experts_used)}

### Critical Decisions
{self._format_critical_decisions(convergence.critical_decisions)}
"""
```

**4. Web UI**:
```python
# FastAPI web interface (future)
from fastapi import FastAPI, BackgroundTasks
from fastapi.responses import StreamingResponse

app = FastAPI()

@app.post("/api/moe/analyze")
async def start_moe_analysis(
    task: str,
    task_type: Optional[str] = None,
    background_tasks: BackgroundTasks
):
    """Start MoE analysis in background."""

    workflow_id = str(uuid.uuid4())

    background_tasks.add_task(
        run_moe_analysis_background,
        workflow_id=workflow_id,
        task=task,
        task_type=task_type
    )

    return {"workflow_id": workflow_id, "status": "started"}

@app.get("/api/moe/status/{workflow_id}")
async def get_moe_status(workflow_id: str):
    """Get analysis status."""
    # Check status from database/cache
    return {"status": "running", "progress": 0.6}

@app.get("/api/moe/stream/{workflow_id}")
async def stream_moe_results(workflow_id: str):
    """Stream real-time results."""

    async def generate():
        while True:
            # Stream updates from orchestrator
            update = await get_workflow_update(workflow_id)
            yield f"data: {json.dumps(update)}\n\n"

            if update["status"] == "completed":
                break

    return StreamingResponse(generate(), media_type="text/event-stream")
```

---

## Appendices

### A. Data Models (Pydantic)

```python
from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any
from datetime import datetime
from enum import Enum

class MoEStage(str, Enum):
    """MoE workflow stages."""
    STAGE_0_TASK_ANALYSIS = "task_analysis"
    STAGE_1_EXPERT_DIVERGENCE = "expert_divergence"
    STAGE_2_CONVERGENCE = "convergence"
    STAGE_3_RECURSIVE_MOE = "recursive_moe"
    STAGE_4_SPECIFICATION = "specification"
    STAGE_5_PLANNING = "planning"
    STAGE_6_IMPLEMENTATION = "implementation"
    STAGE_7_TESTING = "testing"
    STAGE_8_GIT_LINEAR = "git_linear"

class ConsensusLevel(str, Enum):
    """Consensus levels."""
    UNANIMOUS = "unanimous"
    STRONG = "strong"
    MODERATE = "moderate"
    WEAK = "weak"

class ExpertAnalysis(BaseModel):
    """Single expert's analysis."""
    expert_name: str
    expert_role: str
    analysis: str
    confidence: float = Field(ge=0.0, le=1.0)
    key_points: List[str]
    recommendations: List[str]
    tokens_used: int
    execution_time_seconds: float
    timestamp: datetime = Field(default_factory=datetime.utcnow)
    raw_response: Optional[Any] = None

class CriticalDecision(BaseModel):
    """Decision requiring attention."""
    decision: str
    confidence: float = Field(ge=0.0, le=1.0)
    expert_votes: Dict[str, str]
    consensus_level: ConsensusLevel
    recommendation: str
    requires_recursive_moe: bool = False

class Convergence(BaseModel):
    """Convergence analysis result."""
    consensus_level: ConsensusLevel
    overall_confidence: float = Field(ge=0.0, le=1.0)
    confidence_by_domain: Dict[str, float]
    consensus_matrix: Dict[str, List[str]]
    voting_matrix: Dict[str, Dict[str, str]]
    primary_recommendation: str
    alternative_recommendations: List[str]
    critical_decisions: List[CriticalDecision]
    agreement_factors: Dict[str, float]
    timestamp: datetime = Field(default_factory=datetime.utcnow)

class MoEConfig(BaseModel):
    """Configuration for MoE analysis."""
    max_experts: int = Field(default=5, ge=1, le=10)
    timeout_seconds: int = Field(default=300, ge=60)
    token_budget_per_expert: int = Field(default=20000, ge=1000)
    parallel_execution: bool = True
    auto_commit: bool = True
    commit_per_stage: bool = True
    retry_attempts: int = Field(default=1, ge=0, le=3)

class MoEResult(BaseModel):
    """Result of MoE analysis."""
    workflow_id: str
    task: str
    task_type: str
    experts_used: List[str]
    analyses: List[ExpertAnalysis]
    convergence: Convergence
    confidence: float = Field(ge=0.0, le=1.0)
    recommendations: List[str]
    metadata: Dict[str, Any]
    output_files: List[str]
    git_commits: List[str]
    execution_time_seconds: float
    total_tokens_used: int
    total_cost_estimate: float
    timestamp: datetime = Field(default_factory=datetime.utcnow)

class GitCommitMetadata(BaseModel):
    """Metadata for MoE git commits."""
    stage: int
    stage_name: str
    task: str
    experts: List[str]
    confidence: float
    consensus: ConsensusLevel
    workflow_id: str
    linear_url: Optional[str] = None
```

### B. Expert Registry (Complete)

**Hardcoded Expert Panels** (Phase 1, validated at 85% confidence):

```python
EXPERT_PANELS = {
    "architecture": [
        "project-orchestrator",
        "api-architect",
        "practical-programmer",
        "mercurio-orchestrator",
        "deep-researcher"
    ],

    "implementation": [
        "practical-programmer",
        "test-engineer",
        "deployment-orchestrator",
        "code-reviewer",
        "performance-optimizer"
    ],

    "research": [
        "deep-researcher",
        "mercurio-orchestrator",
        "practical-programmer",
        "industry-analyst",
        "academic-researcher"
    ],

    "database": [
        "api-architect",
        "practical-programmer",
        "postgresql-expert",
        "data-architect",
        "performance-optimizer"
    ],

    "deployment": [
        "deployment-orchestrator",
        "devops-specialist",
        "practical-programmer",
        "kubernetes-expert",
        "monitoring-specialist"
    ],

    "testing": [
        "test-engineer",
        "practical-programmer",
        "quality-architect",
        "automation-specialist",
        "security-tester"
    ],

    "api-design": [
        "api-architect",
        "practical-programmer",
        "rest-api-specialist",
        "graphql-expert",
        "integration-architect"
    ],

    "security": [
        "security-architect",
        "practical-programmer",
        "penetration-tester",
        "compliance-expert",
        "cryptography-specialist"
    ],

    "performance": [
        "performance-optimizer",
        "practical-programmer",
        "database-tuner",
        "caching-expert",
        "profiling-specialist"
    ],

    "ui-ux": [
        "ux-designer",
        "frontend-architect",
        "accessibility-expert",
        "interaction-designer",
        "practical-programmer"
    ],

    "data-engineering": [
        "data-architect",
        "practical-programmer",
        "etl-specialist",
        "data-quality-expert",
        "pipeline-architect"
    ],

    "devops": [
        "deployment-orchestrator",
        "practical-programmer",
        "ci-cd-expert",
        "infrastructure-architect",
        "monitoring-specialist"
    ]
}

DEFAULT_PANEL = [
    "practical-programmer",
    "mercurio-orchestrator",
    "deep-researcher",
    "project-orchestrator",
    "deployment-orchestrator"
]
```

### C. Example Usage

**Example 1: Basic Analysis**

```python
import asyncio
from pathlib import Path
from moe import run_moe_analysis

async def main():
    """Run basic MoE analysis."""

    result = await run_moe_analysis(
        task="Should we use REST or GraphQL for our customer API?",
        task_type="api-design",
        output_dir=Path("./output/api-decision")
    )

    print(f"Confidence: {result.confidence:.0%}")
    print(f"Consensus: {result.convergence.consensus_level}")
    print(f"\nPrimary Recommendation:")
    print(result.convergence.primary_recommendation)

    if result.convergence.critical_decisions:
        print(f"\nCritical Decisions ({len(result.convergence.critical_decisions)}):")
        for decision in result.convergence.critical_decisions:
            print(f"  - {decision.decision} ({decision.confidence:.0%})")

if __name__ == "__main__":
    asyncio.run(main())
```

**Example 2: Custom Expert Panel**

```python
async def custom_panel_analysis():
    """Use custom expert panel."""

    result = await run_moe_analysis(
        task="Optimize our PostgreSQL database for 10x traffic",
        expert_panel=[
            "postgresql-expert",
            "performance-optimizer",
            "database-tuner",
            "practical-programmer",
            "monitoring-specialist"
        ],
        output_dir=Path("./output/db-optimization")
    )

    # Process result...
```

**Example 3: Recursive MoE for Critical Decisions**

```python
async def recursive_moe_example():
    """Run recursive MoE on critical decisions."""

    # Initial analysis
    result = await run_moe_analysis(
        task="Choose technology stack for new microservice",
        task_type="architecture"
    )

    # Check for critical decisions with low confidence
    low_confidence = [
        d for d in result.convergence.critical_decisions
        if d.confidence < 0.80
    ]

    if low_confidence:
        print(f"Found {len(low_confidence)} critical decisions with <80% confidence")

        # Run recursive MoE on each
        for decision in low_confidence:
            print(f"\nRecursive MoE for: {decision.decision}")

            recursive_result = await run_moe_analysis(
                task=decision.decision,
                expert_panel=[
                    "mercurio-orchestrator",
                    "practical-programmer",
                    "deep-researcher"
                ],
                output_dir=Path(f"./output/recursive/{decision.decision[:30]}")
            )

            print(f"  New confidence: {recursive_result.confidence:.0%}")
            print(f"  Recommendation: {recursive_result.convergence.primary_recommendation}")
```

**Example 4: CLI Usage**

```bash
# Basic analysis
moe analyze "Should we use PostgreSQL or MongoDB?" --type architecture

# Custom experts
moe analyze "Optimize API performance" \
  --experts practical-programmer,performance-optimizer,api-architect

# Custom output directory
moe analyze "Deploy to AWS or GCP?" \
  --type deployment \
  --output ./decisions/cloud-provider

# With configuration file
moe analyze "Implement OAuth2" --config ./moe-config.yaml

# Dry run (no git commits)
moe analyze "Refactor authentication" --no-commit

# List available task types
moe list-types

# List available experts
moe list-experts

# Validate experts
moe validate-experts practical-programmer,api-architect,unknown-expert
```

---

## Implementation Timeline

### Week 1: Core Implementation

**Days 1-2**:
- Set up project structure
- Implement data models (`models.py`)
- Create expert registry (`expert_registry.py`)
- Write basic tests

**Days 3-4**:
- Implement expert executor (`executor.py`)
- Add parallel execution logic
- Implement retry and error handling
- Write executor tests

**Days 5-7**:
- Implement convergence synthesis (`convergence.py`)
- Build consensus detection algorithm
- Calculate confidence scores
- Write convergence tests

### Week 2: Integration & Polish

**Days 8-9**:
- Implement orchestrator (`orchestrator.py`)
- Integrate all components
- Add performance tracking
- Write integration tests

**Days 10-11**:
- Implement Git integration (`git_integration.py`)
- Add per-stage commit logic
- Create CLI interface (`cli.py`)
- Write CLI tests

**Days 12-13**:
- Documentation and examples
- Performance optimization
- Bug fixes
- Final testing

**Day 14**:
- Code review
- Final validation
- MVP release

---

## Success Criteria

**MVP is successful if**:

1. **Functional**:
   - Runs 5 experts in parallel
   - Generates convergence report with confidence scores
   - Creates per-stage git commits
   - CLI works end-to-end

2. **Performance**:
   - Analysis completes in <10 minutes
   - Costs <$1 per analysis
   - Memory usage <1GB

3. **Quality**:
   - Test coverage ≥85%
   - Zero critical bugs
   - Clear error messages
   - Comprehensive documentation

4. **Value**:
   - Used successfully for 5+ real decisions
   - Time savings ≥50% vs manual
   - Confidence scores correlate with decision quality
   - Users trust recommendations

---

## Conclusion

This technical specification provides a complete blueprint for implementing the **MoE Pattern MVP** in 2 weeks. The design is validated at **88% overall confidence** through recursive MoE analysis and balances pragmatic shipping with thoughtful architecture.

**Key Design Decisions** (validated):
- Start with Python MVP (fast to build, easy to validate)
- Phase 1 expert selection (hardcoded panels, 85% confidence)
- Per-stage git commits (91% confidence)
- Parallel execution (100% expert consensus)
- Human-in-the-loop always (100% expert consensus)

**Next Steps**:
1. Review this specification with stakeholders
2. Create development environment
3. Begin Week 1 implementation
4. Ship MVP in 2 weeks
5. Validate with real-world usage
6. Iterate toward v2 based on empirical results

**Success Metric**: Working code in 2 weeks that makes real decisions better.

---

**Specification Status**: ✅ Ready for Implementation
**Approval Required**: Yes (stakeholder review)
**Estimated Implementation Time**: 2 weeks (80 developer-hours)
**Estimated MVP Cost**: $50-100 (API usage during development)

