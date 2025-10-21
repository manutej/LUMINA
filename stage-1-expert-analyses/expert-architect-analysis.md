# Expert Analysis: System Architecture (project-orchestrator)

## Executive Summary

The optimal architecture for the Lumina MoE orchestration system is a **hybrid event-driven microservices architecture** with a central orchestrator service managing expert invocations through an asynchronous pipeline. This design balances scalability, maintainability, and integration complexity while supporting recursive MoE patterns. The system should be built with TypeScript/Node.js for Claude Code integration, use event sourcing for workflow state management, and implement a distributed bulkhead pattern for expert isolation.

## Architectural Design

### Optimal Architecture: Hybrid Orchestrator-Choreography Pattern

**Recommendation**: Implement a **hybrid architecture** combining orchestration for workflow control with choreography for expert execution.

```
┌─────────────────────────────────────────────────────────────┐
│                    MoE ORCHESTRATOR SERVICE                  │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Workflow Engine (Orchestration)                     │  │
│  │  - Stage Management (8 SDLC stages)                  │  │
│  │  - Expert Selection Algorithm                        │  │
│  │  - Confidence Scoring                                │  │
│  │  - Recursive MoE Management                           │  │
│  └────────────────────┬─────────────────────────────────┘  │
│                       │                                      │
│  ┌────────────────────▼─────────────────────────────────┐  │
│  │  Event Bus (Choreography)                            │  │
│  │  - Expert invocation events                          │  │
│  │  - Result aggregation events                         │  │
│  │  - Stage transition events                           │  │
│  └────────┬──────────────────────┬──────────────────────┘  │
└───────────┼──────────────────────┼──────────────────────────┘
            │                      │
    ┌───────▼────────┐    ┌───────▼────────┐
    │ Expert Worker  │    │ Expert Worker  │
    │   Pool (n)     │    │   Pool (n)     │
    └────────────────┘    └────────────────┘
```

**Rationale**:
- Orchestrator manages complex workflow logic and state
- Choreography enables parallel expert execution
- Hybrid approach balances control with scalability
- Clear separation of concerns

### Microservices vs Monolithic vs Hybrid

**Decision**: **Modular Monolith evolving to Microservices**

**Phase 1 (MVP)**: Modular Monolith
- Single deployable unit with clear module boundaries
- Faster initial development
- Simplified deployment and testing
- Lower operational overhead

**Phase 2 (Scale)**: Gradual Microservices Migration
- Extract expert workers as separate services
- Keep orchestrator as core service
- Implement service mesh for communication

**Module Structure**:
```typescript
moe-system/
├── core/
│   ├── orchestrator/       # Workflow engine
│   ├── expert-selector/    # Dynamic expert selection
│   ├── confidence-scorer/  # Consensus analysis
│   └── event-bus/          # Internal event system
├── experts/
│   ├── architect/
│   ├── pragmatic/
│   ├── mercurio/
│   └── deployment/
├── integrations/
│   ├── linear/             # Linear API integration
│   ├── git/                # Git operations
│   └── mcp/                # MCP servers
└── api/
    ├── rest/               # REST endpoints
    └── graphql/            # GraphQL schema
```

### Parameterized Workflow Engine Structure

**Component Architecture**:

```typescript
interface WorkflowEngine {
  // Core workflow management
  defineWorkflow(template: WorkflowTemplate): void;
  executeWorkflow(params: WorkflowParams): WorkflowExecution;

  // Stage management
  transitionStage(executionId: string, stage: Stage): void;
  rollbackStage(executionId: string): void;

  // Expert orchestration
  selectExperts(task: Task): Expert[];
  invokeExperts(experts: Expert[], context: Context): Promise<Result[]>;

  // Confidence & convergence
  calculateConfidence(results: Result[]): ConfidenceScore;
  convergeResults(results: Result[]): Synthesis;
}

class MoEWorkflowEngine implements WorkflowEngine {
  constructor(
    private stageManager: StageManager,
    private expertSelector: ExpertSelector,
    private expertInvoker: ExpertInvoker,
    private convergenceEngine: ConvergenceEngine,
    private eventBus: EventBus,
    private stateStore: StateStore
  ) {}

  async executeWorkflow(params: WorkflowParams): WorkflowExecution {
    const execution = new WorkflowExecution(params);

    // Stage 0: Task Analysis
    const complexity = await this.analyzeComplexity(params.task);
    const experts = await this.expertSelector.select(complexity);

    // Stage 1: Parallel Divergence
    const results = await this.expertInvoker.invokeParallel(experts);

    // Stage 2: Convergence
    const synthesis = await this.convergenceEngine.converge(results);

    // Continue through stages 3-8...
    return execution;
  }
}
```

## Integration Architecture

### MoE Integration Points

**1. Linear Integration (Project Management)**
```typescript
interface LinearIntegration {
  // Issue creation for each SDLC stage
  createStageIssue(stage: Stage, details: StageDetails): LinearIssue;

  // Update issue with expert analysis
  attachAnalysis(issueId: string, analysis: ExpertAnalysis): void;

  // Track workflow progress
  updateProgress(issueId: string, progress: Progress): void;
}
```

**2. Git Integration (Version Control)**
```typescript
interface GitIntegration {
  // Create branches for MoE workflows
  createWorkflowBranch(workflowId: string): string;

  // Commit expert outputs
  commitAnalysis(branch: string, analysis: Analysis): void;

  // PR automation
  createPullRequest(synthesis: Synthesis): PullRequest;
}
```

**3. MCP Integration (Tool Access)**
```typescript
interface MCPIntegration {
  // Context7 for documentation
  fetchDocumentation(library: string): Documentation;

  // Playwright for testing
  runVisualTests(implementation: Implementation): TestResults;
}
```

### API Design

**REST API for Synchronous Operations**:
```typescript
// Workflow initiation
POST /api/moe/workflows
{
  "task": "Implement Lumina markdown editor",
  "complexity": "high",
  "experts": 5
}

// Status checking
GET /api/moe/workflows/{workflowId}/status

// Manual stage progression
POST /api/moe/workflows/{workflowId}/stages/{stageId}/advance
```

**WebSocket/SSE for Real-time Updates**:
```typescript
// Server-Sent Events for progress
GET /api/moe/workflows/{workflowId}/events

// WebSocket for bidirectional communication
WS /api/moe/workflows/{workflowId}/socket
```

**GraphQL for Complex Queries**:
```graphql
query WorkflowDetails($id: ID!) {
  workflow(id: $id) {
    status
    currentStage {
      name
      progress
    }
    experts {
      name
      analysis {
        confidence
        recommendations
      }
    }
    synthesis {
      consensus
      divergences
      finalRecommendation
    }
  }
}
```

### Event-Driven vs Request-Response

**Decision**: **Event-Driven with Request-Response Fallback**

**Primary Pattern: Event-Driven**
- Expert invocations via events
- Stage transitions via events
- Integration updates via events

**Benefits**:
- Natural parallelism for expert execution
- Loose coupling between components
- Better scalability and resilience

**Fallback: Request-Response**
- User-initiated queries
- Synchronous validations
- External API calls requiring immediate response

## Scalability & Performance

### Scaling Strategy for Increasing Expert Count

**Horizontal Scaling Architecture**:

```typescript
class ExpertPoolManager {
  private pools: Map<ExpertType, WorkerPool> = new Map();

  async scalePool(expertType: ExpertType, n: number): void {
    const pool = this.pools.get(expertType);

    if (n <= 5) {
      // Single instance per expert
      await pool.setSize(n);
    } else if (n <= 10) {
      // 2 workers per expert type for parallelism
      await pool.setSize(n * 2);
    } else {
      // Dynamic scaling based on load
      await pool.enableAutoScaling({
        min: n,
        max: n * 3,
        targetUtilization: 0.7
      });
    }
  }
}
```

### Token Budget Management Architecture

**Token Budget Controller**:

```typescript
class TokenBudgetManager {
  private readonly MAX_TOKENS_PER_ANALYSIS = 100_000;
  private readonly MAX_TOKENS_PER_EXPERT = 20_000;

  constructor(
    private tokenCounter: TokenCounter,
    private compressionService: CompressionService
  ) {}

  async allocateBudget(experts: Expert[], task: Task): TokenAllocation {
    const complexity = task.complexity;
    const baseAllocation = this.MAX_TOKENS_PER_EXPERT;

    return {
      perExpert: baseAllocation,
      total: baseAllocation * experts.length,
      compressionStrategy: complexity > 7 ? 'aggressive' : 'moderate',
      summaryThreshold: baseAllocation * 0.8
    };
  }

  async enforceLimit(content: string, limit: number): string {
    const tokens = this.tokenCounter.count(content);

    if (tokens <= limit) return content;

    // Progressive summarization
    return await this.compressionService.summarize(content, {
      targetTokens: limit,
      preservePriority: ['decisions', 'risks', 'recommendations']
    });
  }
}
```

### Parallel Execution Strategy

**Fork-Join with Work Stealing**:

```typescript
class ParallelExecutor {
  private workQueue: Queue<ExpertTask> = new Queue();
  private workers: Worker[] = [];

  async executeParallel(experts: Expert[], context: Context): Promise<Result[]> {
    // Fork phase - create tasks
    const tasks = experts.map(expert => ({
      expert,
      context,
      priority: this.calculatePriority(expert)
    }));

    // Add to work queue
    tasks.forEach(task => this.workQueue.enqueue(task));

    // Workers steal from queue (work stealing pattern)
    const results = await Promise.all(
      this.workers.map(worker => worker.process(this.workQueue))
    );

    // Join phase - collect results
    return results.flat();
  }
}
```

### Caching and Optimization

**Multi-Layer Caching**:

```typescript
class CacheStrategy {
  private layers = {
    l1: new MemoryCache(100),      // In-memory for hot data
    l2: new RedisCache(),           // Redis for shared cache
    l3: new S3Cache()               // S3 for long-term storage
  };

  async get(key: string): Promise<any> {
    // Check each layer
    for (const [name, cache] of Object.entries(this.layers)) {
      const value = await cache.get(key);
      if (value) {
        // Promote to faster layers
        if (name !== 'l1') await this.layers.l1.set(key, value);
        return value;
      }
    }
    return null;
  }

  async set(key: string, value: any, ttl: number): Promise<void> {
    // Write-through to all layers
    await Promise.all([
      this.layers.l1.set(key, value, ttl),
      this.layers.l2.set(key, value, ttl * 2),
      this.layers.l3.set(key, value, ttl * 10)
    ]);
  }
}
```

## Recursive MoE Architecture

### Safe Recursive Invocation

```typescript
class RecursiveMoEManager {
  private readonly MAX_DEPTH = 3;
  private readonly MAX_TOTAL_EXPERTS = 50;
  private callStack: Map<string, CallContext> = new Map();

  async invokeRecursive(
    task: Task,
    depth: number = 0,
    parentId?: string
  ): Promise<Result> {
    // Depth limiting
    if (depth >= this.MAX_DEPTH) {
      throw new Error(`Maximum recursion depth ${this.MAX_DEPTH} exceeded`);
    }

    // Cycle detection
    const callId = this.generateCallId(task);
    if (this.detectCycle(callId, parentId)) {
      throw new Error('Circular dependency detected in MoE invocation');
    }

    // Total expert count limiting
    const totalExperts = this.countTotalExperts();
    if (totalExperts >= this.MAX_TOTAL_EXPERTS) {
      throw new Error(`Maximum total experts ${this.MAX_TOTAL_EXPERTS} exceeded`);
    }

    // Create isolated context
    const context = this.createIsolatedContext(parentId, depth);
    this.callStack.set(callId, context);

    try {
      // Execute MoE at this level
      const result = await this.executeMoE(task, context);

      // Check if recursive call needed
      if (this.needsRecursion(result)) {
        const subTask = this.extractSubTask(result);
        const subResult = await this.invokeRecursive(
          subTask,
          depth + 1,
          callId
        );
        result.addSubResult(subResult);
      }

      return result;
    } finally {
      this.callStack.delete(callId);
    }
  }

  private detectCycle(callId: string, parentId?: string): boolean {
    if (!parentId) return false;

    let current = parentId;
    const visited = new Set<string>();

    while (current) {
      if (visited.has(current) || current === callId) {
        return true; // Cycle detected
      }
      visited.add(current);

      const context = this.callStack.get(current);
      current = context?.parentId;
    }

    return false;
  }
}
```

### Context Passing Between Nested Calls

```typescript
interface NestedContext {
  parentId: string;
  depth: number;
  inheritedDecisions: Decision[];
  tokenBudgetRemaining: number;
  confidenceThreshold: number;
  breadcrumb: string[];
}

class ContextManager {
  createChildContext(parent: NestedContext): NestedContext {
    return {
      parentId: parent.parentId,
      depth: parent.depth + 1,
      inheritedDecisions: [...parent.inheritedDecisions],
      tokenBudgetRemaining: parent.tokenBudgetRemaining * 0.5,
      confidenceThreshold: parent.confidenceThreshold * 1.1,
      breadcrumb: [...parent.breadcrumb, parent.parentId]
    };
  }

  mergeResults(parent: Result, child: Result): Result {
    return {
      ...parent,
      subResults: [...parent.subResults, child],
      confidence: this.recalculateConfidence(parent, child),
      decisions: this.mergeDecisions(parent.decisions, child.decisions)
    };
  }
}
```

## State Management

### Workflow State Tracking

**Event Sourcing for Complete Audit Trail**:

```typescript
// Events
type WorkflowEvent =
  | WorkflowStarted
  | ExpertInvoked
  | ExpertCompleted
  | StageTransitioned
  | ConfidenceCalculated
  | WorkflowCompleted
  | WorkflowFailed;

class WorkflowStateStore {
  private eventStore: EventStore;
  private snapshots: SnapshotStore;

  async saveEvent(workflowId: string, event: WorkflowEvent): Promise<void> {
    await this.eventStore.append({
      aggregateId: workflowId,
      eventType: event.type,
      timestamp: new Date(),
      data: event.payload,
      metadata: {
        stage: event.stage,
        expertId: event.expertId
      }
    });

    // Create snapshot every 10 events
    if (await this.shouldSnapshot(workflowId)) {
      await this.createSnapshot(workflowId);
    }
  }

  async getState(workflowId: string): Promise<WorkflowState> {
    // Try snapshot first
    const snapshot = await this.snapshots.getLatest(workflowId);
    let state = snapshot ? snapshot.state : this.getInitialState();

    // Apply events after snapshot
    const events = await this.eventStore.getEvents(
      workflowId,
      snapshot?.version || 0
    );

    return events.reduce((state, event) =>
      this.applyEvent(state, event), state
    );
  }
}
```

### Checkpoint and Resume

```typescript
class CheckpointManager {
  async createCheckpoint(
    workflowId: string,
    state: WorkflowState
  ): Promise<Checkpoint> {
    const checkpoint = {
      id: generateId(),
      workflowId,
      timestamp: new Date(),
      stage: state.currentStage,
      completedExperts: state.completedExperts,
      partialResults: state.partialResults,
      tokenUsage: state.tokenUsage
    };

    await this.storage.save(checkpoint);
    return checkpoint;
  }

  async resume(checkpointId: string): Promise<WorkflowExecution> {
    const checkpoint = await this.storage.load(checkpointId);

    // Reconstruct workflow state
    const workflow = new WorkflowExecution();
    workflow.restoreFromCheckpoint(checkpoint);

    // Resume from next incomplete stage
    workflow.continueFrom(checkpoint.stage);

    return workflow;
  }
}
```

### Error Recovery and Rollback

```typescript
class ErrorRecoveryManager {
  async handleFailure(
    workflow: WorkflowExecution,
    error: Error
  ): Promise<RecoveryAction> {
    const strategy = this.determineStrategy(error);

    switch (strategy) {
      case 'RETRY':
        return await this.retry(workflow, error);

      case 'ROLLBACK':
        return await this.rollback(workflow);

      case 'COMPENSATE':
        return await this.compensate(workflow);

      case 'MANUAL':
        return await this.escalateToHuman(workflow, error);

      default:
        throw new Error('Unrecoverable error');
    }
  }

  private async rollback(workflow: WorkflowExecution): Promise<void> {
    const lastCheckpoint = await this.getLastCheckpoint(workflow.id);

    // Rollback to checkpoint
    workflow.restoreFromCheckpoint(lastCheckpoint);

    // Compensate completed actions
    const actionsToCompensate = this.getActionsAfter(lastCheckpoint);
    for (const action of actionsToCompensate.reverse()) {
      await action.compensate();
    }
  }
}
```

## Technology Stack

### Primary Stack Recommendation

**Language**: **TypeScript** (Primary) with **Python** (Expert Workers)

**Rationale**:
- TypeScript for Claude Code integration
- Type safety for complex workflow logic
- Excellent async/await support
- Rich ecosystem for web services

**Framework**: **NestJS** with **BullMQ**

```typescript
// NestJS module structure
@Module({
  imports: [
    BullModule.forRoot({
      redis: { host: 'localhost', port: 6379 }
    }),
    EventEmitterModule.forRoot(),
    TypeOrmModule.forRoot(dbConfig)
  ],
  providers: [
    WorkflowEngine,
    ExpertSelector,
    ConvergenceEngine,
    LinearService,
    GitService
  ],
  controllers: [
    WorkflowController,
    ExpertController
  ]
})
export class MoEModule {}
```

### Database Requirements

**Primary**: **PostgreSQL** with **TimescaleDB**
- Workflow metadata
- Expert configurations
- Analysis results
- Audit logs with time-series

**Cache**: **Redis**
- Session management
- Temporary results
- Work queues
- Pub/sub for events

**Document Store**: **MongoDB** (Optional)
- Large analysis documents
- Unstructured expert outputs

### Message Queue / Orchestration

**BullMQ** for Job Queues:
```typescript
const expertQueue = new Queue('experts', {
  defaultJobOptions: {
    attempts: 3,
    backoff: { type: 'exponential', delay: 2000 }
  }
});

const workflowQueue = new Queue('workflows', {
  defaultJobOptions: {
    removeOnComplete: false,
    removeOnFail: false
  }
});
```

**Optional**: **Temporal** for Complex Workflows
- If workflows become very complex
- Provides durable execution
- Built-in retry and compensation

## Critical Architecture Decisions

### 1. Expert Selection Algorithm

**Decision**: **Multi-Factor Scoring with ML Enhancement**

**Options Considered**:
1. Static mapping (task type → experts)
2. Rule-based selection
3. ML-based prediction
4. Hybrid scoring system ✓

**Recommendation**: Hybrid approach starting simple, evolving to ML

```typescript
class HybridExpertSelector {
  // Start with rule-based
  selectExperts(task: Task): Expert[] {
    const scores = new Map<Expert, number>();

    // Factor 1: Domain match
    experts.forEach(expert => {
      const domainScore = this.calculateDomainMatch(task, expert);
      scores.set(expert, domainScore);
    });

    // Factor 2: Historical performance
    this.adjustForPerformance(scores, task);

    // Factor 3: Current load
    this.adjustForLoad(scores);

    // Select top N
    return Array.from(scores.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, task.expertCount)
      .map(([expert]) => expert);
  }
}
```

**Trade-offs**:
- (+) Explainable selection
- (+) Can evolve to ML
- (-) Initial manual tuning
- (-) May miss subtle patterns

### 2. Workflow State Persistence

**Decision**: **Event Sourcing with Snapshots**

**Options**:
1. Direct state mutation
2. Event sourcing ✓
3. Workflow engine (Temporal/Camunda)

**Trade-offs**:
- (+) Complete audit trail
- (+) Time travel debugging
- (+) Natural fit for workflows
- (-) Higher complexity
- (-) Storage requirements

### 3. Integration Pattern

**Decision**: **Adapter Pattern with Circuit Breakers**

**Options**:
1. Direct integration
2. Message queue decoupling
3. Adapter with resilience ✓

```typescript
class LinearAdapter {
  constructor(
    private client: LinearClient,
    private circuitBreaker: CircuitBreaker,
    private cache: Cache
  ) {}

  async createIssue(data: IssueData): Promise<Issue> {
    return await this.circuitBreaker.execute(async () => {
      const cached = await this.cache.get(data.hash);
      if (cached) return cached;

      const issue = await this.client.createIssue(data);
      await this.cache.set(data.hash, issue);
      return issue;
    });
  }
}
```

### 4. Confidence Scoring Mechanism

**Decision**: **Weighted Voting with Confidence Intervals**

**Options**:
1. Simple majority
2. Weighted by expertise
3. Statistical confidence intervals ✓

```typescript
class ConfidenceScorer {
  calculate(results: ExpertResult[]): ConfidenceScore {
    // Base: agreement percentage
    const agreement = this.calculateAgreement(results);

    // Weight by expert confidence
    const weighted = results.reduce((sum, result) => {
      const weight = result.expert.historicalAccuracy;
      return sum + (result.confidence * weight);
    }, 0) / results.length;

    // Calculate confidence interval
    const ci = this.calculateConfidenceInterval(results);

    return {
      score: weighted,
      interval: ci,
      consensus: agreement > 0.8
    };
  }
}
```

### 5. Recursive Invocation Safety

**Decision**: **Bounded Recursion with Circuit Breaking**

**Critical Requirements**:
- Max depth: 3 levels
- Max total experts: 50
- Cycle detection required
- Context isolation required

**Which decisions need recursive MoE**:
1. Expert selection algorithm (meta-decision)
2. Git commit strategy (impacts all future work)
3. Architecture pivot decisions (fundamental changes)

## Risks & Mitigations

### Architecture-Level Risks

**1. Distributed Complexity**
- **Risk**: System becomes too complex to debug
- **Mitigation**:
  - Comprehensive distributed tracing
  - Correlation IDs across all operations
  - Centralized logging with structured data
  - Regular architecture reviews

**2. Token Budget Explosion**
- **Risk**: Recursive MoE consumes excessive tokens
- **Mitigation**:
  - Hard limits at each recursion level
  - Progressive summarization
  - Token budget decay per level (50% reduction)
  - Circuit breaker on total consumption

**3. Integration Point Failures**
- **Risk**: Linear/Git/MCP outages block workflows
- **Mitigation**:
  - Graceful degradation modes
  - Local caching of critical data
  - Async integration where possible
  - Manual override capabilities

### Technical Debt Concerns

**1. Premature Optimization**
- **Risk**: Over-engineering before understanding real needs
- **Mitigation**: Start with modular monolith, extract services gradually

**2. Event Schema Evolution**
- **Risk**: Breaking changes to event structure
- **Mitigation**: Version events from day 1, maintain backward compatibility

**3. State Explosion**
- **Risk**: Workflow states become unmanageable
- **Mitigation**: Regular state pruning, archival strategy, snapshot optimization

### Scalability Bottlenecks

**1. Orchestrator as Single Point**
- **Risk**: Orchestrator becomes bottleneck
- **Mitigation**: Horizontal scaling with session affinity, consider multiple orchestrators

**2. Database Write Throughput**
- **Risk**: Event store becomes write bottleneck
- **Mitigation**: Partitioned event streams, write batching, async writes

**3. Expert Pool Saturation**
- **Risk**: Not enough expert workers for load
- **Mitigation**: Auto-scaling, queue prioritization, expert worker pools

### Integration Failure Modes

**1. Linear API Rate Limits**
- **Risk**: Hit API limits during heavy usage
- **Mitigation**: Request batching, exponential backoff, local queue

**2. Git Operation Conflicts**
- **Risk**: Concurrent operations cause conflicts
- **Mitigation**: Workflow-level locking, operation serialization

**3. MCP Server Unavailability**
- **Risk**: Context7/Playwright unavailable
- **Mitigation**: Fallback to cached docs, skip optional operations

## Confidence Assessment

- **Overall confidence in recommendations**: **85%**

### Areas of High Certainty (90-95%)
- Event-driven architecture is correct choice
- TypeScript/Node.js is optimal for Claude Code integration
- Event sourcing provides necessary audit trail
- Recursive depth limiting is critical
- Circuit breakers essential for resilience

### Areas Needing Validation (70-80%)
- Exact expert selection algorithm effectiveness
- Token budget management strategies at scale
- Performance of event sourcing under load
- Optimal caching layers and TTLs
- Integration stability with third-party services

## Recommendations for Other Experts

### For Practical Programmer
- Focus on modular monolith for MVP
- Implement comprehensive error handling from start
- Build integration adapters as separate modules
- Prioritize observability over features

### For Mercurio Orchestrator
- Consider ethical implications of automated decision-making
- Ensure human oversight checkpoints
- Balance automation with wisdom preservation
- Think about long-term knowledge accumulation

### For Deployment Orchestrator
- Plan for blue-green deployments from start
- Implement comprehensive health checks
- Design for zero-downtime migrations
- Consider multi-region deployment early

### For Deep Researcher
- Research existing workflow engines (Temporal, Camunda)
- Study event sourcing implementations
- Investigate ML-based expert selection papers
- Compare with similar systems (GitHub Actions, Jenkins)

## Final Architectural Recommendations

1. **Start Simple**: Build modular monolith first, prove concept
2. **Event-First**: Use events for loose coupling from day 1
3. **Obsessive Observability**: Instrument everything
4. **Progressive Enhancement**: Add complexity only when proven necessary
5. **Human Override**: Always maintain manual intervention capabilities
6. **Token Economics**: Implement budget tracking immediately
7. **Integration Resilience**: Assume all external services will fail

The proposed architecture provides a solid foundation that can evolve with requirements while maintaining system integrity and scalability.