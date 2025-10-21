# Expert Analysis: Pragmatic Implementation (practical-programmer)

## Executive Summary

The MoE pattern is conceptually sound but technically over-scoped. **MVP should be a 200-line Python script that orchestrates 3-5 Claude API calls in parallel, merges results, and outputs a consensus markdown file.** Full SDLC integration (Stages 3-8) should be deferred until we validate the core pattern works. This is a **2-week build** for MVP, not 6 weeks. Start with fastapi-patterns for the orchestration layer, use simple file-based outputs, and only integrate Linear/Git after proving value.

---

## MVP Definition

### What We're Actually Building (Week 1-2)

**Core MoE Orchestrator** - A Python script/FastAPI service that:
1. Takes task description as input
2. Sends same prompt to n=3-5 experts **in parallel** (via Claude API)
3. Collects all responses with timestamps
4. Runs simple convergence analysis (word frequency, key themes)
5. Outputs markdown file with expert analyses + consensus section

**That's it. Ship this first.**

### What Gets Deferred to v2

- ❌ Dynamic expert selection algorithm (hardcode for now)
- ❌ Weighted confidence scoring (use simple majority vote)
- ❌ Recursive MoE capability (solve later)
- ❌ Linear integration (manual issue creation)
- ❌ Git automation (manual commits)
- ❌ Stages 3-8 (specification, TDD, implementation)
- ❌ Token budget optimization (just track, don't optimize)
- ❌ Real-time streaming (batch processing fine)

### The 80/20 Approach

**80% of value comes from:**
- Parallel expert execution (prevents sequential bias)
- Structured divergence (each expert thinks independently)
- Visible consensus measurement (builds trust)
- Audit trail (markdown files with timestamps)

**20% of complexity creates:**
- Everything else in the preliminary synthesis

### Why This Scoping?

The preliminary synthesis describes a **mature product** when we need a **prototype**. We're confusing "what the system could eventually do" with "what we need to validate the approach." The original Lumina MoE was manual—5 separate invocations, copy-paste, human synthesis. Even a *slightly* automated version is a massive win.

---

## Implementation Strategy

### 1. MVP Definition

**Absolute Minimum Viable MoE Implementation:**

```python
# moe_orchestrator.py (~200 lines)

import anthropic
import asyncio
from datetime import datetime
from typing import List, Dict

class MoEOrchestrator:
    def __init__(self, api_key: str, experts: List[str]):
        self.client = anthropic.Anthropic(api_key=api_key)
        self.experts = experts  # ["project-orchestrator", "practical-programmer", ...]

    async def invoke_expert(self, expert: str, task: str) -> Dict:
        """Single expert invocation with error handling"""
        # Load expert prompt from ~/.claude/agents/{expert}.md
        # Send to Claude API with task context
        # Return {expert: name, response: text, tokens: count, timestamp: iso}

    async def parallel_divergence(self, task: str) -> List[Dict]:
        """Execute all experts in parallel"""
        tasks = [self.invoke_expert(e, task) for e in self.experts]
        return await asyncio.gather(*tasks, return_exceptions=True)

    def convergence_analysis(self, responses: List[Dict]) -> Dict:
        """Simple consensus extraction"""
        # Word frequency across responses
        # Common themes (simple keyword matching)
        # Disagreement points (where experts diverge)
        # Confidence estimate (% agreement)

    def generate_report(self, task: str, responses: List[Dict],
                        consensus: Dict) -> str:
        """Output markdown report"""
        # Task description
        # Expert analyses (each in their own section)
        # Convergence metrics
        # Consensus recommendations
        # Divergence points requiring human judgment

# CLI interface
if __name__ == "__main__":
    moe = MoEOrchestrator(api_key=os.getenv("ANTHROPIC_API_KEY"),
                          experts=["project-orchestrator",
                                   "practical-programmer",
                                   "deep-researcher"])

    task = sys.argv[1]
    responses = asyncio.run(moe.parallel_divergence(task))
    consensus = moe.convergence_analysis(responses)
    report = moe.generate_report(task, responses, consensus)

    # Write to file
    with open(f"moe-analysis-{datetime.now().isoformat()}.md", "w") as f:
        f.write(report)
```

**That's the MVP.** 200 lines. Works. Ships. Validates the pattern.

---

### 2. Implementation Pragmatics

#### Start with Python or TypeScript? **Python.**

**Why Python:**
- ✅ FastAPI for future API wrapper
- ✅ Anthropic Python SDK is mature
- ✅ asyncio for parallel execution built-in
- ✅ Simpler dependency management (pip)
- ✅ Better for data processing (consensus analysis)
- ✅ Existing skills in the codebase (fastapi-development)

**Why NOT TypeScript:**
- ❌ More boilerplate for this use case
- ❌ Node.js async is fine but Python's is cleaner here
- ❌ Less mature for data analysis (consensus metrics)
- ❌ We're not building a frontend (yet)

#### Existing Libraries to Leverage

**Use These:**
```python
anthropic          # Claude API client
pydantic          # Data validation for responses
click             # CLI interface (better than argparse)
jinja2            # Markdown template generation
tiktoken          # Token counting
```

**Don't Build:**
- ❌ Custom HTTP client (use anthropic SDK)
- ❌ Custom templating (use jinja2)
- ❌ Custom concurrency (use asyncio)
- ❌ Custom configuration (use .env + pydantic-settings)

#### What NOT to Build

**Buy/Reuse:**
- Expert prompt management → Read from `~/.claude/agents/*.md` (already exists)
- Token counting → `tiktoken` library
- Markdown rendering → `jinja2` templates
- Error logging → Python's `logging` module

**Don't Build Yet:**
- Dynamic expert selection (hardcode list)
- Complex confidence algorithms (use simple metrics)
- Real-time streaming (batch is fine)
- Web UI (CLI first, API second, UI never maybe)

#### Code Organization

```
lumina/
├── pyproject.toml              # Dependencies
├── .env.example                # API keys template
├── moe/
│   ├── __init__.py
│   ├── orchestrator.py         # Core MoE logic
│   ├── expert_loader.py        # Read agent prompts
│   ├── convergence.py          # Consensus analysis
│   ├── models.py               # Pydantic models
│   └── templates/
│       └── report.md.j2        # Jinja template
├── tests/
│   ├── test_orchestrator.py
│   ├── test_convergence.py
│   └── fixtures/               # Mock responses
└── cli.py                      # Entry point
```

---

### 3. Development Timeline

#### Realistic Timeline: **2 Weeks for MVP**

**Week 1: Core Orchestration (5 days)**

**Day 1-2: Parallel Execution**
- ✅ Set up Python project (pyproject.toml)
- ✅ Anthropic SDK integration
- ✅ Expert prompt loader (read from ~/.claude/agents/)
- ✅ Parallel invocation with asyncio
- ✅ Basic error handling

**Day 3: Response Collection**
- ✅ Pydantic models for expert responses
- ✅ Token counting and tracking
- ✅ Timestamp and metadata capture
- ✅ File-based output (JSON)

**Day 4-5: Simple Convergence**
- ✅ Word frequency analysis
- ✅ Common theme extraction (keyword matching)
- ✅ Disagreement identification
- ✅ Basic confidence metric (% agreement)

**Week 2: Polish & Testing (5 days)**

**Day 6-7: Report Generation**
- ✅ Markdown template with Jinja2
- ✅ Format expert responses cleanly
- ✅ Highlight consensus points
- ✅ Flag divergence for human review

**Day 8: CLI Interface**
- ✅ Click-based CLI
- ✅ Task input from args or stdin
- ✅ Expert selection via flags
- ✅ Output file naming

**Day 9: Testing**
- ✅ Unit tests for convergence logic
- ✅ Integration test with mock Claude responses
- ✅ End-to-end test with real API (small task)

**Day 10: Documentation & Dogfooding**
- ✅ README with usage examples
- ✅ Run MoE on itself (meta-test)
- ✅ Fix bugs discovered during dogfooding

#### Stages 0-2 Timeline (MVP Delivers This)

- **Stage 0**: Expert Selection → Manual input
- **Stage 1**: Parallel Divergence → ✅ Core MVP feature
- **Stage 2**: Convergence Analysis → ✅ Simple metrics in MVP

**Time: 2 weeks**

#### Stages 3-8 Timeline (Deferred)

**Week 3-4: SDLC Integration (if validated)**
- Stage 3: Specification Generation (use Claude to write spec from consensus)
- Stage 4: TDD File Generation (generate test stubs)
- Stage 5: Linear Integration (create issues automatically)

**Week 5-6: Git & Implementation (if Stage 3-5 work)**
- Stage 6: Implementation (tricky - needs human review)
- Stage 7: Testing & Refinement (automated test execution)
- Stage 8: Git Orchestration (automated commits/PR)

**Time: 4 weeks AFTER validating MVP**

#### What Are the Implementation Bottlenecks?

**Week 1 Bottlenecks:**
- Anthropic API rate limits (parallel requests)
- Expert prompt format inconsistencies
- Async debugging (Python asyncio can be finicky)

**Week 2 Bottlenecks:**
- Convergence algorithm effectiveness (needs iteration)
- Edge cases in response parsing
- Token budget tracking accuracy

**Weeks 3-6 Bottlenecks (if we get there):**
- Linear API integration complexity
- Git workflow automation (commit strategy is hard)
- TDD file generation quality
- Manual review bottleneck (Stage 6)

#### Parallel Development Opportunities

**Can be done concurrently:**
- Expert loader + Parallel execution (separate developers)
- Convergence logic + Report templating (different modules)
- Unit tests + Integration tests (different test types)

**Must be sequential:**
- Parallel execution → Response collection
- Convergence analysis → Report generation
- MVP → SDLC integration

---

### 4. Testability

#### How to Test Parallel Expert Execution

**Unit Tests:**
```python
# tests/test_orchestrator.py

import pytest
from moe.orchestrator import MoEOrchestrator
from unittest.mock import AsyncMock, patch

@pytest.mark.asyncio
async def test_parallel_divergence():
    """Test that experts execute in parallel, not sequentially"""
    orchestrator = MoEOrchestrator(api_key="test", experts=["expert1", "expert2"])

    # Mock Claude API to return after delay
    with patch.object(orchestrator, 'invoke_expert', new_callable=AsyncMock) as mock:
        mock.side_effect = [
            async_delay_return(1, {"expert": "expert1", "response": "A"}),
            async_delay_return(1, {"expert": "expert2", "response": "B"})
        ]

        start = time.time()
        responses = await orchestrator.parallel_divergence("task")
        elapsed = time.time() - start

        # Should take ~1 second (parallel), not ~2 seconds (sequential)
        assert elapsed < 1.5
        assert len(responses) == 2
```

**Integration Tests:**
```python
@pytest.mark.integration
async def test_real_claude_api():
    """Test with actual Claude API (slow, runs on CI only)"""
    orchestrator = MoEOrchestrator(
        api_key=os.getenv("ANTHROPIC_API_KEY"),
        experts=["practical-programmer"]
    )

    responses = await orchestrator.parallel_divergence("What is 2+2?")

    assert len(responses) == 1
    assert responses[0]["tokens"] > 0
    assert "4" in responses[0]["response"].lower()
```

#### How to Test Convergence Algorithms

**Property-Based Testing:**
```python
from hypothesis import given, strategies as st

@given(responses=st.lists(st.text(min_size=50), min_size=2, max_size=5))
def test_convergence_properties(responses):
    """Convergence metrics should have expected properties"""
    expert_responses = [
        {"expert": f"e{i}", "response": r}
        for i, r in enumerate(responses)
    ]

    consensus = convergence_analysis(expert_responses)

    # Properties that must always hold
    assert 0 <= consensus["confidence"] <= 100
    assert len(consensus["common_themes"]) >= 0
    assert len(consensus["divergence_points"]) >= 0
```

**Fixture-Based Tests:**
```python
# tests/fixtures/convergence_cases.py

UNANIMOUS_CASE = [
    {"expert": "e1", "response": "Use PostgreSQL for database"},
    {"expert": "e2", "response": "PostgreSQL is the best choice for this"},
    {"expert": "e3", "response": "Recommend PostgreSQL database"}
]
# Expected: confidence=95%, theme="PostgreSQL"

DIVERGENT_CASE = [
    {"expert": "e1", "response": "Use MongoDB for flexibility"},
    {"expert": "e2", "response": "PostgreSQL for ACID compliance"},
    {"expert": "e3", "response": "Consider DynamoDB on AWS"}
]
# Expected: confidence=30%, divergence=["database choice"]

# Test against each fixture
@pytest.mark.parametrize("case,expected", [
    (UNANIMOUS_CASE, {"confidence": 95, "themes": ["PostgreSQL"]}),
    (DIVERGENT_CASE, {"confidence": 30, "divergence": ["database"]})
])
def test_convergence_cases(case, expected):
    result = convergence_analysis(case)
    assert result["confidence"] >= expected["confidence"] - 5
```

#### Integration Testing Strategy

**Three Layers:**

1. **Unit Tests** (fast, no network)
   - Mock Claude API responses
   - Test logic in isolation
   - Run on every commit

2. **Integration Tests** (slow, uses API)
   - Real Claude API with test key
   - Small prompts to save tokens
   - Run on PR only

3. **End-to-End Tests** (manual, expensive)
   - Full MoE analysis on real task
   - Human review of output quality
   - Run weekly or before releases

#### Mock/Stub Strategy

**Mock External Systems:**
```python
# tests/conftest.py

@pytest.fixture
def mock_anthropic():
    """Mock Anthropic API client"""
    with patch('anthropic.Anthropic') as mock:
        mock_client = AsyncMock()
        mock_client.messages.create.return_value = AsyncMock(
            content=[{"text": "Expert response"}],
            usage={"input_tokens": 100, "output_tokens": 200}
        )
        mock.return_value = mock_client
        yield mock

@pytest.fixture
def mock_expert_prompts():
    """Mock expert prompt files"""
    return {
        "expert1": "You are expert 1. Analyze this: {task}",
        "expert2": "You are expert 2. Review this: {task}"
    }
```

**Stub Pattern for Responses:**
```python
# tests/stubs.py

def stub_expert_response(expert: str, text: str, tokens: int = 1000):
    """Create predictable expert response for testing"""
    return {
        "expert": expert,
        "response": text,
        "tokens": tokens,
        "timestamp": "2025-01-15T10:00:00Z",
        "model": "claude-sonnet-4-5"
    }
```

---

### 5. Maintainability

#### Code Complexity vs Maintainability Trade-offs

**Good Complexity (Accept This):**
- ✅ Async/await for parallel execution (necessary complexity)
- ✅ Pydantic models for validation (pays off in reliability)
- ✅ Jinja2 templates for reports (better than string concatenation)

**Bad Complexity (Avoid This):**
- ❌ Custom retry logic (use tenacity library)
- ❌ Complex state machines (keep it linear)
- ❌ Dynamic imports for experts (just read files)
- ❌ Premature abstraction (no "plugin system" yet)

**Trade-offs Made:**
```python
# GOOD: Simple, readable, maintainable
async def invoke_expert(self, expert: str, task: str) -> Dict:
    prompt = load_expert_prompt(expert)
    response = await self.client.messages.create(
        model="claude-sonnet-4-5",
        messages=[{"role": "user", "content": prompt.format(task=task)}]
    )
    return parse_response(response)

# BAD: Over-engineered, hard to debug
async def invoke_expert(self, expert: ExpertConfig,
                        task: TaskContext,
                        strategy: InvocationStrategy = DefaultStrategy()):
    pipeline = self.pipeline_factory.create(expert.type)
    async with pipeline.acquire_resources() as resources:
        result = await strategy.execute(expert, task, resources)
        return self.response_transformer.transform(result, expert.schema)
```

**Prefer: Obvious > Clever**

#### Documentation Requirements

**Minimum Viable Docs:**

1. **README.md** (5 minutes to understand)
   ```markdown
   # Lumina MoE Orchestrator

   ## What It Does
   Runs multiple Claude experts in parallel, finds consensus.

   ## Usage
   ```bash
   python cli.py "Should we use PostgreSQL or MongoDB?"
   ```

   ## Output
   Creates `moe-analysis-TIMESTAMP.md` with expert responses + consensus.

   ## Configuration
   Copy `.env.example` to `.env`, add `ANTHROPIC_API_KEY=xxx`
   ```

2. **Inline Docstrings** (for every public function)
   ```python
   async def parallel_divergence(self, task: str) -> List[Dict]:
       """
       Execute all experts in parallel on the given task.

       Args:
           task: Task description (sent to all experts)

       Returns:
           List of expert responses with metadata:
           [{"expert": "name", "response": "...", "tokens": 123, ...}]

       Raises:
           APIError: If Claude API fails
           ValueError: If task is empty
       """
   ```

3. **Architecture Decision Records** (when it gets complex)
   ```markdown
   # ADR 001: Use Simple Keyword Matching for Convergence

   ## Context
   Need to identify common themes across expert responses.

   ## Decision
   Use word frequency + TF-IDF for theme extraction (not LLM).

   ## Rationale
   - Fast (no additional API calls)
   - Deterministic (same inputs → same output)
   - Good enough for MVP

   ## Consequences
   - May miss semantic similarity
   - Revisit when we have 100+ analyses to validate
   ```

#### Onboarding New Developers

**Goal: Productive in 1 hour**

**Hour 1 Checklist:**
- [ ] Clone repo, install deps (`pip install -e .`)
- [ ] Read README.md (5 min)
- [ ] Run example: `python cli.py "Test task"` (5 min)
- [ ] Read code: `moe/orchestrator.py` (20 min)
- [ ] Run tests: `pytest` (5 min)
- [ ] Make small change: Add print statement, run again (10 min)
- [ ] Read architecture docs (15 min)

**If this takes >1 hour, your code is too complex.**

#### Technical Debt Hot Spots

**Expected Debt (Accept & Document):**

1. **Convergence Algorithm**
   - Current: Naive keyword matching
   - Future: Semantic similarity with embeddings
   - Debt: Good enough for MVP, revisit at v2

2. **Error Handling**
   - Current: Basic try/except, log errors
   - Future: Retry logic, circuit breakers
   - Debt: Fine for prototype, needs hardening

3. **Expert Selection**
   - Current: Hardcoded list in CLI args
   - Future: Dynamic selection algorithm
   - Debt: Intentional simplification

**Unacceptable Debt (Fix Immediately):**
- No tests → Write tests
- Hardcoded API keys → Use .env
- No error messages → Add helpful errors
- Copy-pasted code → Extract functions

---

### 6. Real-World Constraints

#### Token Budget Management in Practice

**Reality Check:**
- Claude Sonnet 4.5: ~$3 per million input tokens, ~$15 per million output
- Typical expert response: 5k input, 10k output
- Cost per expert: ~$0.165 (5k * $3/1M + 10k * $15/1M)
- Cost for n=5 analysis: ~$0.82

**Budget Management:**
```python
class TokenBudget:
    def __init__(self, max_total: int = 100_000):
        self.max_total = max_total
        self.used = 0

    def check_budget(self, requested: int) -> bool:
        return (self.used + requested) <= self.max_total

    def consume(self, amount: int):
        self.used += amount
        if self.used > self.max_total:
            raise BudgetExceededError(f"Used {self.used}/{self.max_total}")

# Usage
budget = TokenBudget(max_total=100_000)
for expert in experts:
    if not budget.check_budget(estimated_tokens=15_000):
        logger.warning(f"Skipping {expert}, budget exhausted")
        break
    response = await invoke_expert(expert, task)
    budget.consume(response["tokens"])
```

**Practical Strategies:**
- Start with generous budget (100k tokens = $1.80)
- Track actual usage per expert
- If budget tight, reduce expert count (n=5 → n=3)
- Summary compression only if needed (adds complexity)

#### Error Handling & Graceful Degradation

**What Breaks First:**
1. **Anthropic API rate limits** → Retry with exponential backoff
2. **Individual expert failure** → Continue with remaining experts
3. **Network timeouts** → Set reasonable timeouts (60s per expert)
4. **Invalid expert prompts** → Validate at startup, fail fast

**Graceful Degradation:**
```python
async def parallel_divergence(self, task: str) -> List[Dict]:
    results = []
    failures = []

    for expert in self.experts:
        try:
            result = await asyncio.wait_for(
                self.invoke_expert(expert, task),
                timeout=60.0
            )
            results.append(result)
        except asyncio.TimeoutError:
            failures.append(f"{expert}: timeout")
        except anthropic.APIError as e:
            failures.append(f"{expert}: API error - {e}")
        except Exception as e:
            failures.append(f"{expert}: unexpected error - {e}")

    if len(results) == 0:
        raise AllExpertsFailed(failures)

    if failures:
        logger.warning(f"Partial results: {len(results)} succeeded, {len(failures)} failed")
        # Include failures in report for transparency

    return results
```

**Never Fail Silently** → Always surface errors to user

#### What Breaks First Under Load?

**Load Scenarios:**

**Scenario 1: High Concurrency (10 MoE analyses simultaneously)**
- Bottleneck: Anthropic API rate limits
- Solution: Queue system (celery/rq) or rate limiting

**Scenario 2: Large Tasks (100k character task description)**
- Bottleneck: Token limits per request
- Solution: Task summarization or chunking

**Scenario 3: Many Experts (n=10)**
- Bottleneck: Token budget, time to convergence
- Solution: Cap at n=7, use expert pruning

**Scenario 4: Long-Running Analyses (hours)**
- Bottleneck: Process crashes, lost state
- Solution: Checkpoint responses to disk incrementally

**MVP Load Target:**
- 1 MoE analysis at a time
- n ≤ 5 experts
- Tasks < 10k characters
- Total time < 5 minutes

**Scale Later** when we prove value.

#### Debugging Parallel Execution

**This Is Hard.** Async debugging sucks.

**Strategies:**

1. **Extensive Logging**
   ```python
   logger.info(f"Starting expert: {expert} at {datetime.now()}")
   logger.info(f"Expert {expert} completed in {elapsed:.2f}s, {tokens} tokens")
   logger.error(f"Expert {expert} failed: {error}")
   ```

2. **Unique Request IDs**
   ```python
   request_id = str(uuid.uuid4())
   logger.info(f"[{request_id}] Starting MoE analysis")
   # Pass request_id to all expert invocations
   ```

3. **Sequential Debug Mode**
   ```python
   # Add --sequential flag for debugging
   if args.sequential:
       responses = []
       for expert in experts:
           response = await invoke_expert(expert, task)  # One at a time
           responses.append(response)
   else:
       responses = await asyncio.gather(...)  # Parallel
   ```

4. **Response Snapshots**
   ```python
   # Save each expert response immediately
   async def invoke_expert(self, expert: str, task: str):
       response = await self.client.messages.create(...)

       # Snapshot to disk for debugging
       snapshot_file = f"snapshots/{expert}-{timestamp}.json"
       with open(snapshot_file, "w") as f:
           json.dump(response, f, indent=2)

       return response
   ```

---

### 7. Quick Wins

#### What Can Be Implemented in 1 Day?

**Day 1: Parallel Expert Execution (No Convergence)**

```bash
# Input: Task + list of experts
python cli.py "What database should we use?" \
  --experts practical-programmer,deep-researcher

# Output: Two markdown files (no synthesis yet)
expert-practical-programmer-2025-01-15T10:00:00.md
expert-deep-researcher-2025-01-15T10:00:05.md
```

**Value:** Already useful! Human can read both, synthesize manually. **50% of the value.**

---

#### What Can Be Implemented in 1 Week?

**Week 1: Full MVP (Divergence + Convergence + Report)**

- ✅ Parallel execution (Day 1-2)
- ✅ Response collection with metadata (Day 3)
- ✅ Simple convergence metrics (Day 4-5)
  - Word frequency
  - Common keywords
  - Confidence estimate (% agreement)
- ✅ Markdown report generation (Day 6-7)

**Value:** 80% of the value. Fully automated MoE analysis.

---

#### What Requires 2+ Weeks?

**Week 2: Polish + Testing**
- Full test suite
- Error handling
- Documentation
- Dogfooding on real tasks

**Week 3-4: SDLC Integration (Optional)**
- Linear issue creation
- Git automation
- Specification generation

**Week 5-6: Advanced Features (Probably Never)**
- Dynamic expert selection
- Recursive MoE
- Weighted confidence scoring
- Real-time streaming

---

#### Phased Rollout Strategy

**Phase 1: Manual MoE (Already Done)**
- Copy-paste 5 separate Claude conversations
- Human synthesis
- Works, but slow

**Phase 2: Parallel Execution (1 Day)**
- Script runs 5 experts in parallel
- Outputs 5 files
- Human synthesis
- 5x faster, no more copy-paste

**Phase 3: Automated Synthesis (1 Week)**
- Script produces single consensus report
- Human reviews and approves
- 10x faster, minimal human effort

**Phase 4: SDLC Integration (2-4 Weeks)**
- Auto-creates Linear issues
- Auto-generates test stubs
- Human still reviews code
- 20x faster for full workflow

**Ship Phase 2 NOW.** Validate before investing in Phase 3.

---

### 8. "Don't Do This" List

#### Anti-Patterns to Avoid

**❌ Don't Build a "Framework"**
- You need a script, not a framework
- Resist the urge to make it "pluggable" and "extensible"
- No plugin system, no hooks, no events
- **Just. Call. The. API.**

**❌ Don't Use a Database**
- File-based storage is fine (JSON, markdown)
- No Postgres, no SQLite, no Redis
- If you need persistence, use the filesystem
- Databases add operational complexity

**❌ Don't Build a Web UI**
- CLI is sufficient (and faster to build)
- If you must have an API, FastAPI later
- No React dashboard (yet)
- Developers are your users → CLI is native

**❌ Don't Implement Streaming**
- Batch processing is fine for MVP
- Streaming adds async complexity
- Wait until users complain it's too slow
- (They won't)

**❌ Don't Over-Optimize Token Usage**
- Token costs are cheap ($0.82 per analysis)
- Optimization adds code complexity
- Track usage, don't optimize yet
- Optimize when cost becomes a problem

**❌ Don't Try to "Solve" Dynamic Expert Selection**
- This is a research problem, not an engineering problem
- Hardcode expert lists for now
- Let users specify experts explicitly
- Revisit when you have 100+ analyses to learn from

**❌ Don't Build Recursive MoE Yet**
- Adds exponential complexity
- Use case is rare
- When needed, invoke manually
- Wait until you have evidence it's needed

**❌ Don't Auto-Generate Implementation Code**
- Stage 6 (implementation) needs human review
- Auto-generated code is usually bad
- Focus on analysis (Stages 0-2) first
- Let humans write code

#### Over-Engineering Temptations

**Tempting but Wrong:**

```python
# DON'T DO THIS (over-engineered)
class ExpertStrategy(ABC):
    @abstractmethod
    async def invoke(self, context: TaskContext) -> Response:
        pass

class DefaultExpertStrategy(ExpertStrategy):
    async def invoke(self, context: TaskContext) -> Response:
        # ...

class RetryExpertStrategy(ExpertStrategy):
    def __init__(self, base_strategy: ExpertStrategy, max_retries: int):
        self.base_strategy = base_strategy
        self.max_retries = max_retries

    async def invoke(self, context: TaskContext) -> Response:
        # ...

class CachedExpertStrategy(ExpertStrategy):
    # ...

# Just to call the Claude API!? NO.
```

**Do This Instead:**

```python
# DO THIS (simple, obvious)
async def invoke_expert(expert: str, task: str) -> dict:
    """Call Claude API with expert prompt and task"""
    prompt = load_expert_prompt(expert)
    response = await client.messages.create(
        model="claude-sonnet-4-5",
        messages=[{"role": "user", "content": prompt.format(task=task)}]
    )
    return {
        "expert": expert,
        "response": response.content[0].text,
        "tokens": response.usage.input_tokens + response.usage.output_tokens
    }

# That's it. Ship it.
```

**Abstraction Smell Test:**
- If you have an interface with only one implementation → Delete the interface
- If you have a class with only one method → Make it a function
- If you have inheritance >1 level deep → Flatten it
- If you have >3 design patterns in one file → Simplify

#### Premature Optimizations

**Don't Do This Until It's a Problem:**

- ❌ Response caching (just re-run if needed)
- ❌ Database indexing (you don't have a database)
- ❌ Connection pooling (SDK handles this)
- ❌ Background job queues (single analysis is fine)
- ❌ Load balancing (you don't have load)
- ❌ Distributed tracing (overkill for scripts)
- ❌ Metrics/monitoring (logging is enough)

**Do This Instead:**
- ✅ Log everything
- ✅ Track token usage
- ✅ Measure elapsed time
- ✅ Write to files

**Optimize when:**
- Analyses take >10 minutes (too slow)
- Token costs exceed $10 per analysis (too expensive)
- You're running 100+ analyses per day (need queue)

#### Complexity Traps

**Trap 1: "Let's Make It Configurable"**
```python
# NO: 50 configuration options
config = Config(
    max_experts=5,
    timeout=60,
    retry_strategy="exponential",
    convergence_algorithm="tfidf",
    confidence_threshold=0.95,
    # ... 45 more options
)

# YES: Sensible defaults, override rarely
moe = MoEOrchestrator(
    experts=["expert1", "expert2", "expert3"]
)
```

**Trap 2: "Let's Handle Every Edge Case"**
```python
# NO: 100 lines of edge case handling
if task is None:
    raise ValueError("Task cannot be None")
if not task.strip():
    raise ValueError("Task cannot be empty")
if len(task) > 100000:
    raise ValueError("Task too long")
if not isinstance(task, str):
    task = str(task)
# ... endless validation

# YES: Fail fast with clear errors
if not task or not task.strip():
    raise ValueError("Task is required")
```

**Trap 3: "Let's Make It 'Enterprise-Grade'"**

Just... no. You're building a prototype. Enterprise features come later:
- ❌ RBAC (role-based access control)
- ❌ Audit logging
- ❌ Multi-tenancy
- ❌ HA (high availability)
- ❌ Disaster recovery

Build the thing that works first. Add these when you have users.

---

## Build Order & Timeline

### Week 1: Core MVP

**Monday (Day 1): Project Setup & Parallel Execution**
- 9am: Create Python project (`pyproject.toml`, `.env.example`)
- 10am: Install Anthropic SDK, test basic API call
- 11am: Implement `load_expert_prompt()` (read from `~/.claude/agents/`)
- 12pm: Implement `invoke_expert()` (single expert call)
- 2pm: Implement `parallel_divergence()` (asyncio.gather)
- 3pm: Write basic test with mocked responses
- 4pm: Test with 3 real experts on simple task

**Tuesday (Day 2): Response Collection**
- 9am: Define Pydantic models (`ExpertResponse`, `MoEAnalysis`)
- 10am: Add token counting (input + output)
- 11am: Add timestamp and metadata capture
- 12pm: Write responses to JSON file (intermediate format)
- 2pm: Add error handling (API failures, timeouts)
- 3pm: Test error scenarios (network failure, invalid expert)
- 4pm: Add logging (request ID, timing, tokens)

**Wednesday (Day 3): Simple Convergence**
- 9am: Implement word frequency analysis
- 10am: Implement common keyword extraction
- 11am: Implement basic confidence metric (word overlap %)
- 12pm: Identify divergence points (keywords unique to each expert)
- 2pm: Write convergence tests (unanimous, divergent, partial)
- 3pm: Test convergence on real expert responses
- 4pm: Tune convergence thresholds

**Thursday (Day 4): Report Generation**
- 9am: Create Jinja2 template for markdown report
- 10am: Format expert responses with headers
- 11am: Add consensus section with metrics
- 12pm: Highlight divergence points
- 2pm: Add metadata (timestamp, token usage, cost estimate)
- 3pm: Test report generation with various inputs
- 4pm: Polish markdown formatting

**Friday (Day 5): CLI & Integration**
- 9am: Implement Click-based CLI (`cli.py`)
- 10am: Add command-line arguments (task, experts, output file)
- 11am: Integrate all components (orchestrator → convergence → report)
- 12pm: End-to-end test with real task
- 2pm: Fix bugs discovered during testing
- 3pm: Write README.md with usage examples
- 4pm: Dogfood on real task (use MoE to analyze itself)

**Weekend: Buffer for Overruns**

---

### Week 2: Polish & Validation

**Monday (Day 6): Testing**
- 9am: Write unit tests for convergence logic
- 10am: Write integration tests with mock API
- 11am: Write end-to-end test with real API (small task)
- 12pm: Test error scenarios (rate limits, timeouts, invalid responses)
- 2pm: Add test fixtures for common cases
- 3pm: Set up pytest configuration
- 4pm: Run full test suite, fix failures

**Tuesday (Day 7): Error Handling & Logging**
- 9am: Improve error messages (helpful, actionable)
- 10am: Add retry logic for transient failures (use tenacity)
- 11am: Add timeout handling (60s per expert)
- 12pm: Implement graceful degradation (partial results)
- 2pm: Add structured logging (JSON logs)
- 3pm: Test failure scenarios
- 4pm: Verify logging output is useful

**Wednesday (Day 8): Documentation**
- 9am: Write comprehensive README
- 10am: Add inline docstrings to all public functions
- 11am: Create usage examples (3-5 realistic scenarios)
- 12pm: Document configuration options
- 2pm: Write troubleshooting guide
- 3pm: Add architecture diagram (simple)
- 4pm: Review docs with fresh eyes

**Thursday (Day 9): Dogfooding & Iteration**
- 9am: Run MoE on 3 real tasks from LUXOR backlog
- 10am: Review output quality, identify issues
- 11am: Fix issues discovered during dogfooding
- 12pm: Re-run analyses, verify improvements
- 2pm: Collect feedback (yourself as user)
- 3pm: Prioritize improvements
- 4pm: Implement top 2-3 improvements

**Friday (Day 10): Release Preparation**
- 9am: Final code review (yourself)
- 10am: Run all tests, ensure 100% pass
- 11am: Verify documentation is complete
- 12pm: Tag v0.1.0 release
- 2pm: Write release notes
- 3pm: Demo to stakeholders (yourself, future you)
- 4pm: Celebrate! 🎉 MVP shipped.

---

### Week 3-4: SDLC Integration (Only If Week 1-2 Successful)

**Decision Point After Week 2:**
- Did the MVP work?
- Was the output useful?
- Did it save time compared to manual approach?
- Do we have confidence in the pattern?

**If YES to all → Proceed to Week 3-4**
**If NO to any → Stop, iterate on MVP**

**Week 3: Specification & TDD**
- Stage 3: Specification Generation (use Claude to write spec from consensus)
- Stage 4: TDD File Generation (generate test stubs based on spec)
- Integration with Linear (create issues for each spec section)

**Week 4: Implementation & Git**
- Stage 5: Linear Sync (update issue status as stages complete)
- Stage 6: Implementation (generate code stubs, human fills in)
- Stage 7: Testing (run generated tests, report results)
- Stage 8: Git Orchestration (commit, PR, review)

**Time: 2 weeks after MVP validation**

---

## Testing Strategy

### Testing Philosophy

**Goal: Fast feedback, high confidence, low maintenance**

**Test Pyramid:**
```
      /\
     /E2E\          <- Few, slow, expensive (1-2 tests)
    /------\
   /  INT   \       <- Some, medium speed (5-10 tests)
  /----------\
 /   UNIT     \     <- Many, fast, cheap (20-30 tests)
/--------------\
```

### Unit Tests (Fast, Isolated)

**What to Test:**
- Convergence algorithm logic
- Response parsing
- Token counting
- Report generation (given responses)
- Error handling (given exceptions)

**What NOT to Test:**
- Claude API behavior (trust the SDK)
- Network failures (test with mocks)
- File system operations (use temp directories)

**Example:**
```python
# tests/test_convergence.py

def test_unanimous_consensus():
    """When all experts agree, confidence should be high"""
    responses = [
        {"expert": "e1", "response": "Use PostgreSQL"},
        {"expert": "e2", "response": "PostgreSQL is best"},
        {"expert": "e3", "response": "Go with PostgreSQL"}
    ]

    result = convergence_analysis(responses)

    assert result["confidence"] >= 90
    assert "PostgreSQL" in result["common_themes"]
    assert len(result["divergence_points"]) == 0

def test_complete_divergence():
    """When experts disagree, confidence should be low"""
    responses = [
        {"expert": "e1", "response": "Use MongoDB"},
        {"expert": "e2", "response": "Use PostgreSQL"},
        {"expert": "e3", "response": "Use DynamoDB"}
    ]

    result = convergence_analysis(responses)

    assert result["confidence"] < 50
    assert len(result["divergence_points"]) >= 1
```

**Run Time: <1 second for all unit tests**

---

### Integration Tests (Medium, Real API)

**What to Test:**
- Full orchestrator flow (parallel execution → convergence → report)
- Real Claude API calls (with small prompts)
- Error handling with real failures
- Token usage tracking accuracy

**Setup:**
```python
# tests/test_integration.py

@pytest.mark.integration
@pytest.mark.asyncio
async def test_full_moe_analysis():
    """End-to-end test with real Claude API"""
    orchestrator = MoEOrchestrator(
        api_key=os.getenv("ANTHROPIC_API_KEY"),
        experts=["practical-programmer"]  # Just one for speed
    )

    task = "What is 2+2?"  # Simple, cheap

    responses = await orchestrator.parallel_divergence(task)
    consensus = orchestrator.convergence_analysis(responses)
    report = orchestrator.generate_report(task, responses, consensus)

    assert len(responses) == 1
    assert responses[0]["tokens"] > 0
    assert "4" in report.lower()
    assert consensus["confidence"] > 0
```

**Run Time: 5-10 seconds per test**
**Run When: On PRs, before releases (not on every commit)**

---

### End-to-End Tests (Slow, Expensive)

**What to Test:**
- Full MoE analysis with 5 experts on real task
- Output quality (human review required)
- Performance under realistic load
- Token budget management

**Setup:**
```python
# tests/test_e2e.py

@pytest.mark.e2e
@pytest.mark.manual_review
async def test_real_world_analysis():
    """Full MoE analysis requiring human review"""
    orchestrator = MoEOrchestrator(
        api_key=os.getenv("ANTHROPIC_API_KEY"),
        experts=[
            "project-orchestrator",
            "practical-programmer",
            "deep-researcher"
        ]
    )

    task = """
    Should we build our markdown editor with Lexical or ProseMirror?
    Consider: maintainability, community support, extensibility.
    """

    responses = await orchestrator.parallel_divergence(task)
    consensus = orchestrator.convergence_analysis(responses)
    report = orchestrator.generate_report(task, responses, consensus)

    # Write to file for human review
    output_file = "test-outputs/e2e-markdown-editor-analysis.md"
    with open(output_file, "w") as f:
        f.write(report)

    print(f"\nReview output: {output_file}")
    print(f"Token usage: {sum(r['tokens'] for r in responses)}")
    print(f"Confidence: {consensus['confidence']}%")

    # Basic assertions (detailed review is manual)
    assert len(responses) == 3
    assert consensus["confidence"] > 0
    assert len(report) > 1000  # Substantial output
```

**Run Time: 2-5 minutes per test**
**Run When: Weekly, before major releases, manually**

---

### Test Configuration

**pytest.ini:**
```ini
[pytest]
markers =
    unit: Fast unit tests (run on every commit)
    integration: Integration tests with real API (run on PR)
    e2e: End-to-end tests requiring manual review (run weekly)
    manual_review: Tests that require human review of output

testpaths = tests
python_files = test_*.py
python_functions = test_*
asyncio_mode = auto

# Run only unit tests by default
addopts = -v -m "not integration and not e2e"
```

**Running Tests:**
```bash
# Unit tests only (fast, run always)
pytest

# Include integration tests (slower, run on PR)
pytest -m "not e2e"

# All tests including e2e (slowest, run weekly)
pytest -m ""

# Specific test
pytest tests/test_convergence.py::test_unanimous_consensus
```

---

### Mock Strategy

**Use mocks for:**
- Claude API responses (in unit tests)
- Expert prompt files (in unit tests)
- File I/O (in unit tests)
- Network failures (in error handling tests)

**Don't mock:**
- Business logic (convergence algorithm)
- Data transformations
- Report generation

**Example Mock:**
```python
# tests/conftest.py

@pytest.fixture
def mock_claude_api(monkeypatch):
    """Mock Anthropic API for unit tests"""
    async def mock_create(*args, **kwargs):
        return AsyncMock(
            content=[{"text": "Mocked expert response"}],
            usage={"input_tokens": 100, "output_tokens": 200}
        )

    mock_client = AsyncMock()
    mock_client.messages.create = mock_create

    def mock_anthropic_init(*args, **kwargs):
        return mock_client

    monkeypatch.setattr("anthropic.Anthropic", mock_anthropic_init)
    return mock_client
```

---

## "Don't Do This" List

### Summary of Anti-Patterns

1. ❌ **Don't build a framework** → Build a script
2. ❌ **Don't use a database** → Use files
3. ❌ **Don't build a web UI** → Use CLI
4. ❌ **Don't implement streaming** → Use batch processing
5. ❌ **Don't over-optimize tokens** → Track, don't optimize
6. ❌ **Don't solve dynamic expert selection** → Hardcode for now
7. ❌ **Don't build recursive MoE** → Manual invocation is fine
8. ❌ **Don't auto-generate implementation** → Focus on analysis
9. ❌ **Don't add abstraction layers** → Keep it flat and simple
10. ❌ **Don't optimize prematurely** → Ship working code first

### When to Break These Rules

**"But what if...?"**

- **"What if we need to scale?"** → You don't, yet. Cross that bridge later.
- **"What if users want a web UI?"** → They don't, yet. CLI is fine.
- **"What if we want to swap out Claude for GPT-4?"** → You won't. Don't build for hypotheticals.
- **"What if we need streaming for large analyses?"** → You don't. Batch works fine.
- **"What if we need to cache responses?"** → You don't. Re-running is cheap.

**The only valid reason to add complexity: Actual evidence from real usage that it's needed.**

---

## Confidence Assessment

### Overall Confidence in Implementation: **85%**

**High confidence that:**
- MVP can be built in 2 weeks
- Parallel execution will work (asyncio is proven)
- Output will be useful (manual MoE already worked)
- Cost will be reasonable (~$0.82 per analysis)

**Medium confidence that:**
- Convergence algorithm will be effective (needs iteration)
- Users will actually use it (need to dogfood)
- We've scoped the right MVP (might need adjustments)

**Low confidence that:**
- SDLC integration (Stages 3-8) is worth the effort
- Dynamic expert selection is solvable without ML
- Recursive MoE is practical (complexity explodes)

---

### What I'm Certain About

**Technical Certainty:**
1. ✅ **Parallel execution works** (asyncio.gather is proven)
2. ✅ **Claude API is reliable** (Anthropic SDK is solid)
3. ✅ **Expert prompts are good** (already exist in ~/.claude/agents/)
4. ✅ **Output format is useful** (markdown is flexible)
5. ✅ **Cost is acceptable** (~$0.82 per 5-expert analysis)

**Process Certainty:**
1. ✅ **MVP-first approach is right** (prove value before scaling)
2. ✅ **File-based storage is sufficient** (no need for DB)
3. ✅ **CLI is the right interface** (developers are the users)
4. ✅ **Testing strategy is sound** (unit → integration → e2e)
5. ✅ **2-week timeline is achievable** (realistic scope)

**Business Certainty:**
1. ✅ **Manual MoE already works** (this just automates it)
2. ✅ **Problem is real** (complex decisions need multiple perspectives)
3. ✅ **Value is clear** (faster, more consistent analyses)

---

### What I'm Worried About

**Technical Concerns:**

1. **Convergence Algorithm Effectiveness** (Medium Risk)
   - Simple keyword matching might miss semantic similarity
   - Confidence metrics might not correlate with actual quality
   - **Mitigation**: Start simple, iterate based on real usage
   - **Fallback**: Human always reviews output anyway

2. **Expert Prompt Quality Variance** (Medium Risk)
   - Not all expert prompts are equally well-crafted
   - Some might be too verbose or too terse
   - **Mitigation**: Validate prompts during development
   - **Fallback**: Refine expert prompts as we use them

3. **Async Debugging Complexity** (Low-Medium Risk)
   - Parallel execution bugs are hard to reproduce
   - Race conditions in error handling
   - **Mitigation**: Extensive logging, sequential debug mode
   - **Fallback**: Comprehensive error handling

4. **Token Budget Tracking Accuracy** (Low Risk)
   - SDK reports usage, but might not match billing
   - Summarization might not save as many tokens as expected
   - **Mitigation**: Track usage, compare to bills
   - **Fallback**: Generous budget (100k tokens)

**Process Concerns:**

5. **Scope Creep** (High Risk)
   - Temptation to add "just one more feature"
   - SDLC integration is seductive but complex
   - **Mitigation**: Strict MVP definition, ship then iterate
   - **Fallback**: Time-box each phase (2 weeks max)

6. **Over-Engineering Temptation** (Medium Risk)
   - "Let's make it configurable/pluggable/extensible"
   - Abstract classes and interfaces everywhere
   - **Mitigation**: Code reviews, YAGNI principle
   - **Fallback**: Refactor later when needs are clear

7. **Validation Gap** (Medium Risk)
   - How do we know MoE output is actually better?
   - No ground truth for "correct" analysis
   - **Mitigation**: Dogfooding, compare to manual analyses
   - **Fallback**: Confidence metrics + human review

**Business Concerns:**

8. **Adoption Risk** (Low-Medium Risk)
   - Will I actually use this, or revert to manual?
   - Friction in CLI workflow vs copy-paste
   - **Mitigation**: Make CLI dead simple, fast results
   - **Fallback**: Iterate on UX based on usage

9. **Maintenance Burden** (Low Risk)
   - Who maintains this long-term?
   - What happens when Claude API changes?
   - **Mitigation**: Simple code, comprehensive tests
   - **Fallback**: It's 200 lines, rewrite if needed

10. **Opportunity Cost** (Medium Risk)
    - 2 weeks not building Lumina directly
    - What if MoE doesn't help as much as expected?
    - **Mitigation**: Ship MVP fast (2 weeks max), validate
    - **Fallback**: Abandon if not useful, lessons learned

---

### Risk Mitigation Summary

**For each worry, there's a mitigation:**

| Worry | Probability | Impact | Mitigation | Fallback |
|-------|-------------|--------|------------|----------|
| Convergence algorithm ineffective | 30% | Medium | Start simple, iterate | Human review |
| Expert prompt quality varies | 20% | Medium | Validate prompts | Refine as used |
| Async debugging complexity | 15% | Low | Extensive logging | Sequential mode |
| Token budget inaccuracy | 10% | Low | Track usage | Generous budget |
| Scope creep | 40% | High | Strict MVP, time-box | Ship then stop |
| Over-engineering | 25% | Medium | Code reviews, YAGNI | Refactor later |
| Validation gap | 30% | Medium | Dogfooding | Confidence metrics |
| Adoption risk | 20% | Medium | Simple CLI | Iterate UX |
| Maintenance burden | 10% | Low | Simple code | Rewrite if needed |
| Opportunity cost | 25% | Medium | Fast MVP (2 weeks) | Abandon if not useful |

**Overall Risk Profile: Medium-Low** (most risks have viable mitigations)

---

## Reality Check for Other Experts

### Constraints to Consider

**To project-orchestrator (Architecture Expert):**

Your beautiful, scalable architecture is great for v2. For MVP:
- ✅ Keep it simple: A single Python script, not microservices
- ✅ File-based storage, not databases
- ✅ Synchronous SDLC integration, not event-driven
- ✅ Hardcoded expert lists, not dynamic selection algorithms

**Your sophisticated design will be valuable later. Right now, we need working code.**

---

**To mercurio-orchestrator (Holistic Synthesis):**

Your philosophical insights are profound. But for MVP:
- ✅ Manual human review provides the "wisdom" layer
- ✅ Simple consensus metrics are good enough for v1
- ✅ Perfect harmony is the goal, not the starting point
- ✅ Serve the Good by shipping something useful, not perfect

**Your vision guides us. But we must walk before we fly.**

---

**To deployment-orchestrator (SDLC & DevOps):**

Your CI/CD pipeline integration is excellent. But for MVP:
- ✅ Manual commits are fine (git add/commit yourself)
- ✅ Linear integration can be manual (copy-paste issue IDs)
- ✅ TDD files can be generated later (write tests manually for now)
- ✅ Deployment is just `pip install -e .` locally

**Your automation is the future. But let's validate the pattern first.**

---

**To deep-researcher (Industry Best Practices):**

Your research into proven patterns is valuable. But for MVP:
- ✅ Don't wait for the "perfect" convergence algorithm
- ✅ Don't benchmark against industry tools (we're unique)
- ✅ Don't research every possible approach (pick one, ship)
- ✅ Academic rigor comes after proving practical value

**Your validation matters. But we need something to validate first.**

---

### Common Ground

**What We All Agree On:**
- ✅ MoE pattern has value (manual version already worked)
- ✅ Parallel execution is core to the approach
- ✅ Human review is essential (not full automation)
- ✅ Starting with 3-5 experts is right
- ✅ Token costs are manageable
- ✅ Markdown output is the right format

**Where We Diverge:**
- Scope: How much to build in v1?
- Timeline: 2 weeks vs 6 weeks?
- Complexity: Simple script vs robust framework?
- Integration: Manual vs automated SDLC?

**My Pragmatic Take:**
- Scope: **Minimal** (parallel execution + simple convergence)
- Timeline: **2 weeks** (MVP only, validate before expanding)
- Complexity: **Simple** (200 lines, not 2000)
- Integration: **Manual** (prove pattern, then automate)

**Let's converge on getting something working in 2 weeks, then decide on next steps based on real usage.**

---

## Final Recommendations

### The Pragmatic Path Forward

**Phase 1: MVP (2 Weeks) - DO THIS FIRST**
```bash
# What you'll have at the end of Week 2:
$ python cli.py "Should we use Lexical or ProseMirror?" \
    --experts practical-programmer,deep-researcher,project-orchestrator

# Output: moe-analysis-2025-01-15T10:00:00.md
# Contains:
# - Task description
# - 3 expert analyses (run in parallel)
# - Convergence metrics (confidence %, common themes, divergence)
# - Human-readable consensus recommendations

# Time to generate: ~2-3 minutes
# Cost per analysis: ~$0.50
# Time saved vs manual: 80%
```

**If this works and is useful → Proceed to Phase 2**
**If this doesn't work or isn't useful → Stop and learn why**

---

**Phase 2: Validation (1 Week) - ONLY IF PHASE 1 WORKS**

Use the MVP on 5-10 real tasks from LUXOR backlog:
- Compare MoE output to manual analysis (did it help?)
- Measure actual time savings (is it faster?)
- Assess output quality (is it better?)
- Track token costs (is it affordable?)

**If validation is positive → Proceed to Phase 3**
**If validation is mixed → Iterate on MVP**
**If validation is negative → Abandon and try different approach**

---

**Phase 3: SDLC Integration (2-4 Weeks) - ONLY IF PHASE 2 VALIDATES**

Add automation for Stages 3-8:
- Specification generation
- TDD file generation
- Linear issue creation
- Git commit automation

**This is a separate project.** Don't bundle with MVP.

---

### Success Metrics

**After 2 Weeks (MVP Complete):**
- [ ] Can run MoE analysis in <5 minutes
- [ ] Outputs useful markdown report
- [ ] Cost per analysis <$1
- [ ] All tests pass
- [ ] Documentation complete
- [ ] Dogfooded on 2+ real tasks

**After 3 Weeks (Validation Complete):**
- [ ] Used MoE on 5+ real decisions
- [ ] MoE output influenced at least 3 decisions
- [ ] Time savings ≥50% vs manual approach
- [ ] Confidence in recommendations ≥80%
- [ ] Would recommend to others

**If these metrics are hit → System works, invest more**
**If these metrics aren't hit → System doesn't work, pivot**

---

### The Pragmatic Creed

1. **Ship working code over perfect designs**
2. **Validate assumptions before scaling**
3. **Simple solutions over clever solutions**
4. **Real usage over imagined use cases**
5. **Iteration over prediction**

**Build the smallest thing that could possibly work. Ship it. Learn. Iterate.**

That's the pragmatic way.

---

## Appendix: MVP Implementation Checklist

### Week 1 Checklist

**Day 1: Setup & Parallel Execution**
- [ ] Create Python project (`pyproject.toml`)
- [ ] Install dependencies (`anthropic`, `pydantic`, `click`, `jinja2`)
- [ ] Create `.env.example` with `ANTHROPIC_API_KEY`
- [ ] Implement `load_expert_prompt(expert: str) -> str`
- [ ] Implement `invoke_expert(expert: str, task: str) -> dict`
- [ ] Implement `parallel_divergence(experts: list, task: str) -> list`
- [ ] Test with 2-3 real experts
- [ ] Commit: "feat: parallel expert execution"

**Day 2: Response Collection**
- [ ] Define Pydantic models (`ExpertResponse`, `MoEAnalysis`)
- [ ] Add token counting (input + output)
- [ ] Add timestamp and metadata
- [ ] Write responses to JSON (intermediate format)
- [ ] Add error handling (API failures, timeouts)
- [ ] Add logging (request ID, timing, tokens)
- [ ] Test error scenarios
- [ ] Commit: "feat: response collection with metadata"

**Day 3: Convergence Analysis**
- [ ] Implement word frequency analysis
- [ ] Implement common keyword extraction
- [ ] Implement confidence metric (word overlap %)
- [ ] Identify divergence points
- [ ] Write convergence unit tests
- [ ] Test on real responses
- [ ] Commit: "feat: simple convergence analysis"

**Day 4: Report Generation**
- [ ] Create Jinja2 template (`report.md.j2`)
- [ ] Format expert responses with headers
- [ ] Add consensus section
- [ ] Highlight divergence points
- [ ] Add metadata footer (tokens, cost, timing)
- [ ] Test report generation
- [ ] Commit: "feat: markdown report generation"

**Day 5: CLI Integration**
- [ ] Implement Click-based CLI
- [ ] Add arguments (task, experts, output file)
- [ ] Integrate all components
- [ ] End-to-end test with real task
- [ ] Write README.md
- [ ] Dogfood on real task
- [ ] Commit: "feat: CLI interface and integration"

### Week 2 Checklist

**Day 6: Testing**
- [ ] Write unit tests for convergence
- [ ] Write integration tests with mock API
- [ ] Write e2e test with real API
- [ ] Set up pytest configuration
- [ ] Run full test suite
- [ ] Fix failing tests
- [ ] Commit: "test: comprehensive test suite"

**Day 7: Error Handling**
- [ ] Improve error messages
- [ ] Add retry logic (tenacity)
- [ ] Add timeout handling
- [ ] Implement graceful degradation
- [ ] Add structured logging
- [ ] Test failure scenarios
- [ ] Commit: "feat: robust error handling and logging"

**Day 8: Documentation**
- [ ] Write comprehensive README
- [ ] Add inline docstrings
- [ ] Create usage examples
- [ ] Document configuration
- [ ] Write troubleshooting guide
- [ ] Add architecture diagram
- [ ] Commit: "docs: comprehensive documentation"

**Day 9: Dogfooding**
- [ ] Run MoE on 3 real tasks
- [ ] Review output quality
- [ ] Fix issues discovered
- [ ] Collect feedback
- [ ] Implement top improvements
- [ ] Commit: "fix: dogfooding improvements"

**Day 10: Release**
- [ ] Final code review
- [ ] Run all tests (100% pass)
- [ ] Verify documentation
- [ ] Tag v0.1.0
- [ ] Write release notes
- [ ] Demo and celebrate! 🎉

---

**Ready to build. Let's ship this.**
