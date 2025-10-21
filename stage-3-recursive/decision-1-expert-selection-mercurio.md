# Recursive MoE Decision: Expert Selection Algorithm
## Expert: mercurio-orchestrator

### Problem Definition

At its core, we're solving **the matchmaking problem between tasks and expertise**. Every task arrives with unique characteristics—domain, complexity, urgency—and we must invoke the right constellation of experts to address it effectively.

**The Real Challenge**: We're not just selecting experts; we're orchestrating collective intelligence. The system must balance:
- **Coverage**: Ensuring all relevant perspectives are represented
- **Coherence**: Avoiding too many conflicting viewpoints that prevent convergence
- **Efficiency**: Not invoking experts unnecessarily (token costs, time)
- **Evolution**: Learning from past selections to improve future ones

**Constraints**:
- **Technical**: Must work within Claude's context limits, async execution patterns
- **Practical**: Developers need predictability, debugging capability, quick iteration
- **Philosophical**: Must preserve human agency while augmenting decision-making

**Success Looks Like**:
- Right experts invoked 90%+ of the time
- Clear audit trail of why experts were selected
- Graceful handling of edge cases
- System improves over time without becoming a black box

### Option Analysis

#### 1. Hardcoded Lists (Pragmatic Approach)

**Technical Feasibility**: 10/10
- Dead simple: JSON/YAML mapping of task patterns to expert lists
- Zero runtime computation, instant selection
- Example: `{"architecture": ["project-orchestrator", "api-architect", "system-designer"]}`

**Implementation Complexity**: Simple
- 50 lines of code max
- One configuration file to maintain
- Trivial to test and debug

**Maintenance Burden**: Medium
- Requires manual curation as new patterns emerge
- Risk of configuration drift from actual usage
- But changes are explicit and reviewable

**Adaptability**: Poor
- New task types require manual intervention
- Can't learn from successful/failed analyses
- Static mappings may become stale

**Risk of Poor Selection**: Low (for known patterns) / High (for novel tasks)
- Excellent for common cases (80% of tasks)
- Fails completely for unprecedented situations

#### 2. Dynamic Selection via Task Analysis

**Technical Feasibility**: 7/10
- Requires NLP/embedding analysis of task prompt
- Must maintain expert capability metadata
- Needs similarity matching algorithm

**Implementation Complexity**: Complex
- 500+ lines for robust implementation
- Requires embedding models or keyword extraction
- Complex testing scenarios needed

**Maintenance Burden**: Low (once stable) / High (during tuning)
- Self-maintaining in theory
- But requires monitoring for drift
- Debugging "why these experts?" becomes harder

**Adaptability**: Excellent
- Handles novel tasks naturally
- Can discover unexpected expert combinations
- Evolves with changing expert capabilities

**Risk of Poor Selection**: Medium
- Semantic matching isn't perfect
- May miss subtle domain requirements
- Could create echo chambers unintentionally

#### 3. Hybrid Approach

**Technical Feasibility**: 9/10
- Start with curated lists, fall back to dynamic
- Can implement progressively
- Best of both worlds technically feasible

**Implementation Complexity**: Moderate
- 200-300 lines for good implementation
- Clean separation between static and dynamic paths
- Testing more complex but manageable

**Maintenance Burden**: Low-Medium
- Curated lists for common cases (low maintenance)
- Dynamic selection for edge cases (self-maintaining)
- Telemetry system adds some overhead

**Adaptability**: Good
- Learns from usage patterns
- Can promote dynamic discoveries to curated lists
- Balances stability with innovation

**Risk of Poor Selection**: Low-Medium
- Curated lists provide safety net
- Dynamic selection handles novelty
- But adds complexity that could hide failures

### Edge Cases & Failure Modes

**Task Doesn't Match Known Patterns**:
- Hardcoded: Total failure - would need generic fallback panel
- Dynamic: Attempts best match - might be surprisingly good or terribly wrong
- Hybrid: Falls through to dynamic selection - acceptable risk

**Multi-Domain Tasks** ("architecture + UX + data"):
- Hardcoded: Needs pre-defined "intersection" lists - combinatorial explosion
- Dynamic: Natural handling through multi-aspect matching
- Hybrid: Could have curated "common combinations" + dynamic for rare ones

**Optimal Expert Unavailable**:
- All approaches need fallback logic
- Solution: Expert capability overlap mapping (second-best alternatives)
- Meta-pattern: Every expert should document their "nearest neighbors"

**Echo Chamber Risk** (same experts always selected):
- Hardcoded: Highest risk - literally hardcoded chambers
- Dynamic: Medium risk - similarity breeds similarity
- Hybrid: Can inject "wildcard" expert periodically for fresh perspective

### Recommendation

**Preferred Approach**: **Hybrid (with specific implementation strategy)**

**Confidence**: 85%

**Rationale**:
The hybrid approach isn't a compromise—it's a **progressive enhancement strategy** that matches the MoE system's own philosophy of "start simple, evolve with validation."

**Specific Implementation**:
```yaml
Phase 1 (Weeks 1-2): Curated Lists Only
  - 10-15 predefined task patterns
  - Cover 80% of expected use cases
  - Simple, debuggable, predictable

Phase 2 (Week 3-4): Fallback Dynamic
  - When no curated pattern matches
  - Simple keyword/tag matching initially
  - Log these for analysis

Phase 3 (Month 2+): Learning Layer
  - Track which experts contribute most value
  - Identify emerging patterns from dynamic selections
  - Promote successful patterns to curated lists
```

### Trade-off Analysis

**What We Gain**:
- **Immediate Reliability**: Curated lists work from day one
- **Future Adaptability**: Dynamic selection handles the unknown
- **Progressive Learning**: System improves without full rebuild
- **Debugging Clarity**: Can always trace why experts were selected

**What We Lose**:
- **Simplicity**: More moving parts than pure hardcoded
- **Purity**: Neither fully automated nor fully manual
- **Initial Coverage**: Won't handle all edge cases immediately

**What We Defer**:
- **Complex ML Models**: Not needed for MVP
- **Embedding Analysis**: Can add later if keyword matching insufficient
- **Automated Rebalancing**: Human curation sufficient initially

### Meta-Pattern Insights

**Deeper Wisdom**: The expert selection problem mirrors the MoE system itself—it's about **orchestrating collective intelligence at multiple scales**. Just as we use multiple experts to make decisions, we need multiple strategies to select those experts.

**The Pattern Within the Pattern**:
- **Layer 1**: Curated wisdom (human judgment encoded)
- **Layer 2**: Emergent intelligence (patterns discovered through use)
- **Layer 3**: Meta-learning (the system observing itself)

This isn't just an implementation detail—it's a **fractal expression** of the core philosophy: blend human wisdom with systematic exploration, starting simple but remaining open to emergence.

**Philosophical Balance**:
- **Control vs Emergence**: Curated lists provide control, dynamic selection allows emergence
- **Simplicity vs Sophistication**: Start simple (lists), grow sophisticated (learning) only when proven valuable
- **Explicit vs Implicit**: Curated lists make choices explicit and reviewable, dynamic selection surfaces implicit patterns

**Critical Insight**: The "right" expert panel isn't always the "optimal" one. Sometimes we need the **contrarian**, the **generalist**, or the **naive questioner**. Build in space for productive surprise.

**Final Wisdom**: The expert selection algorithm should itself embody the MoE philosophy—not a single perfect algorithm, but an ensemble of approaches working in concert, each contributing its strength, together achieving what none could alone.

---

*Decision confidence: 85%*
*Recommendation: Hybrid approach with progressive implementation*
*Next step: Implement Phase 1 curated lists in Week 1 MVP*