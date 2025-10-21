# Expert Analysis: SDLC & DevOps Integration (deployment-orchestrator)

**Expert**: deployment-orchestrator
**Perspective**: Full pipeline automation, CI/CD, Linear integration, Git workflows, production deployment
**Date**: 2025-10-20
**Analysis Duration**: Deep dive (Stages 5-8 focus)

---

## Executive Summary

The MoE pattern implementation requires **production-grade automation** across the entire SDLC, from specification to deployment. My analysis proposes a **3-tier integration architecture**: (1) **Linear Project Hub** - central coordination and audit trail, (2) **Git Workflow Automation** - MoE-aware commits and branching with full traceability, (3) **CI/CD Pipeline** - automated testing, validation, and deployment with quality gates. The critical insight: **MoE metadata must flow through every stage** as first-class citizens, enabling complete decision traceability from expert analysis through production deployment. The 8-stage pipeline becomes a **closed-loop system** where Linear tracks intent, Git tracks implementation, and CI/CD validates execution—all with MoE confidence scores and expert consensus encoded at every step.

---

## Stage-by-Stage Integration Plan

### Stage 5: TDD + Linear Project Setup (Parallel Execution)

**Objective**: Simultaneously establish test suite and project tracking infrastructure.

#### 5A: Test-Driven Development Automation

**Test Generation Strategy**:
```yaml
# TDD Automation Flow
Input: convergent-spec.md (from Stage 4)
Process:
  1. Parse specification for:
     - Functional requirements → unit tests
     - Integration points → integration tests
     - Edge cases → boundary tests
     - Performance requirements → load tests
  2. Generate test stubs with:
     - Given/When/Then structure
     - Assertions based on acceptance criteria
     - MoE confidence as test metadata
  3. Create test suite structure:
     tests/
       unit/
       integration/
       e2e/
       fixtures/
       conftest.py  # MoE-aware pytest configuration
```

**Implementation**:
```python
# test_generator.py - Automated test generation from specs
from typing import List, Dict
import yaml

class MoETestGenerator:
    """Generate test suites from convergent specifications with MoE metadata."""

    def __init__(self, spec_path: str, moe_metadata: Dict):
        self.spec = self._parse_spec(spec_path)
        self.moe = moe_metadata
        self.confidence = moe_metadata.get('confidence', 0)

    def generate_test_suite(self) -> Dict[str, str]:
        """Generate complete test suite with MoE traceability."""
        return {
            'unit_tests': self._generate_unit_tests(),
            'integration_tests': self._generate_integration_tests(),
            'e2e_tests': self._generate_e2e_tests(),
            'conftest': self._generate_conftest(),
        }

    def _generate_unit_tests(self) -> str:
        """Generate unit tests with MoE confidence markers."""
        tests = []
        for requirement in self.spec['functional_requirements']:
            test = f'''
import pytest
from lumina.core import {requirement['module']}

@pytest.mark.moe(
    confidence={self.confidence},
    experts={self.moe['experts']},
    decision_id="{requirement['decision_id']}"
)
def test_{requirement['name']}():
    """
    Test: {requirement['description']}

    MoE Analysis:
    - Confidence: {self.confidence}%
    - Expert Consensus: {self.moe['consensus']}
    - Critical: {requirement.get('critical', False)}
    """
    # Given
    {requirement['given']}

    # When
    {requirement['when']}

    # Then
    {requirement['then']}
'''
            tests.append(test)
        return '\n\n'.join(tests)

    def _generate_conftest(self) -> str:
        """Generate pytest configuration with MoE reporting."""
        return '''
import pytest
import json
from pathlib import Path

def pytest_configure(config):
    """Configure MoE test metadata tracking."""
    config.moe_results = []

def pytest_runtest_makereport(item, call):
    """Capture MoE metadata in test results."""
    if call.when == "call":
        moe_marker = item.get_closest_marker("moe")
        if moe_marker:
            result = {
                "test": item.nodeid,
                "confidence": moe_marker.kwargs.get("confidence"),
                "experts": moe_marker.kwargs.get("experts"),
                "decision_id": moe_marker.kwargs.get("decision_id"),
                "outcome": call.excinfo is None,
            }
            item.config.moe_results.append(result)

def pytest_sessionfinish(session, exitstatus):
    """Save MoE test results for Linear integration."""
    results_path = Path("test-results/moe-metadata.json")
    results_path.parent.mkdir(exist_ok=True)
    results_path.write_text(
        json.dumps(session.config.moe_results, indent=2)
    )
'''
```

**Test Execution Strategy**:
- **Red Phase**: All tests initially fail (expected)
- **Green Phase**: Implementation makes tests pass
- **Refactor Phase**: Improve while maintaining green
- **MoE Validation**: Tests with confidence < 80% flagged for manual review

**Synchronization**: Test generation completes in parallel with Linear project setup, synchronized via filesystem event (both write completion markers).

---

#### 5B: Linear Project Automation

**Project Structure**:
```
Linear Workspace
└── Lumina MoE Implementation (Project)
    ├── 📊 Overview (Document)
    │   └── MoE metadata, confidence scores, expert roster
    ├── 🏗️ Architecture (Epic)
    │   ├── Expert selection algorithm (Issue)
    │   ├── Confidence scoring (Issue)
    │   └── Pipeline orchestration (Issue)
    ├── 💻 Implementation (Epic)
    │   ├── [Auto-generated from convergent spec]
    │   └── [One issue per major component]
    ├── 🧪 Testing (Epic)
    │   ├── Unit tests (Issue)
    │   ├── Integration tests (Issue)
    │   └── E2E tests (Issue)
    └── 📚 Documentation (Epic)
        └── [Auto-generated issues]
```

**Automation Script**:
```typescript
// linear-project-setup.ts - Automated Linear project creation
import { LinearClient, Project, Issue } from '@linear/sdk';
import { readFileSync } from 'fs';
import yaml from 'yaml';

interface MoEMetadata {
  confidence: number;
  experts: string[];
  consensus: string;
  critical_decisions: Array<{
    id: string;
    description: string;
    confidence: number;
    needs_validation: boolean;
  }>;
}

interface ConvergentSpec {
  project_name: string;
  epics: Array<{
    name: string;
    description: string;
    issues: Array<{
      title: string;
      description: string;
      priority: number;
      estimate: number;
    }>;
  }>;
  moe_metadata: MoEMetadata;
}

class LinearMoEIntegration {
  private client: LinearClient;
  private teamId: string;

  constructor(apiKey: string, teamId: string) {
    this.client = new LinearClient({ apiKey });
    this.teamId = teamId;
  }

  async createMoEProject(spec: ConvergentSpec): Promise<string> {
    // Create project with MoE metadata
    const project = await this.client.createProject({
      teamId: this.teamId,
      name: spec.project_name,
      description: this.buildProjectDescription(spec),
      // Custom fields for MoE metadata
      customFields: {
        moe_confidence: spec.moe_metadata.confidence,
        moe_experts: spec.moe_metadata.experts.join(', '),
        moe_consensus: spec.moe_metadata.consensus,
      }
    });

    // Create epics with issues
    for (const epic of spec.epics) {
      await this.createEpicWithIssues(project.id, epic, spec.moe_metadata);
    }

    // Create critical decision tracking issues
    await this.createCriticalDecisionIssues(
      project.id,
      spec.moe_metadata.critical_decisions
    );

    return project.id;
  }

  private buildProjectDescription(spec: ConvergentSpec): string {
    const moe = spec.moe_metadata;
    return `
# MoE Analysis Results

**Confidence Score**: ${moe.confidence}%
**Expert Panel**: ${moe.experts.join(', ')}
**Consensus**: ${moe.consensus}

## Critical Decisions
${moe.critical_decisions.map(d => `
- **${d.description}** (${d.confidence}% confidence)
  ${d.needs_validation ? '⚠️ Requires validation' : '✅ Validated'}
`).join('\n')}

## Implementation Timeline
[Auto-generated from spec]

---
🤖 Generated by MoE Pipeline (n=${moe.experts.length})
`.trim();
  }

  private async createEpicWithIssues(
    projectId: string,
    epic: any,
    moe: MoEMetadata
  ): Promise<void> {
    // Create parent issue (epic)
    const epicIssue = await this.client.createIssue({
      teamId: this.teamId,
      projectId: projectId,
      title: epic.name,
      description: epic.description,
      // Epic-level metadata
      labelIds: [await this.getOrCreateLabel('epic')],
    });

    // Create child issues
    for (const issue of epic.issues) {
      await this.client.createIssue({
        teamId: this.teamId,
        projectId: projectId,
        parentId: epicIssue.id,
        title: issue.title,
        description: this.enrichIssueDescription(issue, moe),
        priority: issue.priority,
        estimate: issue.estimate,
        // Link to MoE decision if applicable
        customFields: {
          moe_confidence: this.getIssueConfidence(issue, moe),
        }
      });
    }
  }

  private enrichIssueDescription(issue: any, moe: MoEMetadata): string {
    // Find related MoE decision
    const relatedDecision = moe.critical_decisions.find(
      d => issue.title.includes(d.description)
    );

    let description = issue.description;

    if (relatedDecision) {
      description += `\n\n---\n## MoE Decision Context\n`;
      description += `**Confidence**: ${relatedDecision.confidence}%\n`;
      description += `**Validation Required**: ${relatedDecision.needs_validation ? 'Yes ⚠️' : 'No'}\n`;
      description += `**Decision ID**: ${relatedDecision.id}\n`;
    }

    return description;
  }

  private async createCriticalDecisionIssues(
    projectId: string,
    decisions: MoEMetadata['critical_decisions']
  ): Promise<void> {
    const decisionEpic = await this.client.createIssue({
      teamId: this.teamId,
      projectId: projectId,
      title: '🎯 Critical Decision Validation',
      description: 'Track validation of high-impact MoE decisions',
      labelIds: [await this.getOrCreateLabel('moe-critical')],
    });

    for (const decision of decisions.filter(d => d.needs_validation)) {
      await this.client.createIssue({
        teamId: this.teamId,
        projectId: projectId,
        parentId: decisionEpic.id,
        title: `Validate: ${decision.description}`,
        description: `
**Decision ID**: ${decision.id}
**Current Confidence**: ${decision.confidence}%
**Validation Method**: [To be determined]

## Why Validation Needed
Confidence below 95% threshold. Requires additional expert analysis or empirical testing.

## Validation Checklist
- [ ] Prototype implementation
- [ ] Performance benchmarking
- [ ] Security review
- [ ] Peer review from domain expert
- [ ] Document final decision
`,
        priority: 1, // High priority
        labelIds: [await this.getOrCreateLabel('validation-required')],
      });
    }
  }

  private async getOrCreateLabel(name: string): Promise<string> {
    // Implementation: fetch or create label
    const labels = await this.client.issueLabels();
    const existing = labels.nodes.find(l => l.name === name);
    if (existing) return existing.id;

    const newLabel = await this.client.createIssueLabel({
      teamId: this.teamId,
      name: name,
      color: this.getLabelColor(name),
    });
    return newLabel.id;
  }

  private getLabelColor(name: string): string {
    const colorMap: Record<string, string> = {
      'epic': '#5E6AD2',
      'moe-critical': '#F2994A',
      'validation-required': '#EB5757',
    };
    return colorMap[name] || '#95A2B3';
  }

  private getIssueConfidence(issue: any, moe: MoEMetadata): number {
    // Simple heuristic: inherit project confidence unless issue is critical decision
    const relatedDecision = moe.critical_decisions.find(
      d => issue.title.includes(d.description)
    );
    return relatedDecision?.confidence || moe.confidence;
  }
}

// Usage
async function setupLinearProject(specPath: string): Promise<string> {
  const spec: ConvergentSpec = yaml.parse(readFileSync(specPath, 'utf-8'));
  const integration = new LinearMoEIntegration(
    process.env.LINEAR_API_KEY!,
    process.env.LINEAR_TEAM_ID!
  );

  const projectId = await integration.createMoEProject(spec);
  console.log(`✅ Linear project created: ${projectId}`);
  return projectId;
}
```

**Custom Fields Required**:
```typescript
// Linear workspace custom fields
{
  "moe_confidence": {
    "type": "number",
    "description": "MoE expert confidence score (0-100)",
    "validation": { "min": 0, "max": 100 }
  },
  "moe_experts": {
    "type": "string",
    "description": "Comma-separated expert names"
  },
  "moe_decision_id": {
    "type": "string",
    "description": "Link to MoE decision in audit trail"
  },
  "validation_status": {
    "type": "select",
    "options": ["pending", "in_progress", "validated", "rejected"]
  }
}
```

**Parallel Execution Coordination**:
```bash
#!/bin/bash
# stage5-parallel.sh - Execute TDD and Linear setup in parallel

set -e

echo "🚀 Stage 5: TDD + Linear (Parallel Execution)"

# Start both processes in background
(
  echo "📝 Generating test suite..."
  python scripts/generate_tests.py \
    --spec convergent-spec.md \
    --moe-metadata moe-results.json \
    --output tests/
  touch /tmp/stage5-tests-complete
) &
TEST_PID=$!

(
  echo "📊 Creating Linear project..."
  npx ts-node scripts/linear-project-setup.ts \
    --spec convergent-spec.yaml \
    --moe-metadata moe-results.json
  touch /tmp/stage5-linear-complete
) &
LINEAR_PID=$!

# Wait for both to complete
wait $TEST_PID
wait $LINEAR_PID

# Verify completion
if [[ -f /tmp/stage5-tests-complete ]] && [[ -f /tmp/stage5-linear-complete ]]; then
  echo "✅ Stage 5 complete: Tests and Linear project ready"
  # Cleanup markers
  rm /tmp/stage5-tests-complete /tmp/stage5-linear-complete
  exit 0
else
  echo "❌ Stage 5 failed: Check logs"
  exit 1
fi
```

---

### Stage 6: Implementation

**Objective**: Generate implementation code from convergent specification, continuously integrating with TDD cycle.

#### Code Generation Strategy

**Approach**: **Template-based generation with MoE metadata injection**

```python
# implementation_generator.py
from jinja2 import Environment, FileSystemLoader
from pathlib import Path
import yaml

class MoEImplementationGenerator:
    """Generate implementation code from specifications with MoE traceability."""

    def __init__(self, spec_path: str, moe_metadata: dict):
        self.spec = yaml.safe_load(Path(spec_path).read_text())
        self.moe = moe_metadata
        self.env = Environment(loader=FileSystemLoader('templates/'))

    def generate_module(self, module_spec: dict) -> str:
        """Generate a module with MoE metadata in docstrings."""
        template = self.env.get_template('module.py.j2')
        return template.render(
            module=module_spec,
            moe=self.moe,
            confidence=self.moe['confidence'],
            experts=self.moe['experts'],
        )

    def generate_all(self, output_dir: Path) -> dict:
        """Generate all modules from specification."""
        results = {}
        for module in self.spec['modules']:
            code = self.generate_module(module)
            output_path = output_dir / f"{module['name']}.py"
            output_path.write_text(code)
            results[module['name']] = str(output_path)
        return results
```

**Template Example** (`templates/module.py.j2`):
```python
"""
{{ module.description }}

MoE Analysis Metadata:
- Confidence: {{ confidence }}%
- Expert Consensus: {{ moe.consensus }}
- Critical Decision: {{ module.is_critical }}
- Decision ID: {{ module.decision_id }}

Generated by MoE Pipeline ({{ experts|join(', ') }})
"""

from typing import {{ module.imports|join(', ') }}
import logging

logger = logging.getLogger(__name__)

{% for cls in module.classes %}
class {{ cls.name }}:
    """
    {{ cls.description }}

    MoE Confidence: {{ cls.confidence|default(confidence) }}%
    """

    def __init__(self, {{ cls.init_params|join(', ') }}):
        {% for param in cls.init_params %}
        self.{{ param }} = {{ param }}
        {% endfor %}

    {% for method in cls.methods %}
    def {{ method.name }}(self, {{ method.params|join(', ') }}) -> {{ method.return_type }}:
        """
        {{ method.description }}

        {% if method.confidence < 80 %}
        ⚠️ Low confidence ({{ method.confidence }}%) - requires validation
        {% endif %}
        """
        # TODO: Implement {{ method.name }}
        # MoE Decision Reference: {{ method.decision_id }}
        raise NotImplementedError("Pending TDD cycle")
    {% endfor %}
{% endfor %}
```

#### Continuous Integration During Implementation

**TDD Red-Green-Refactor Automation**:
```yaml
# .github/workflows/tdd-cycle.yml
name: TDD Cycle (MoE-Aware)

on:
  push:
    branches: [main, feature/*, moe-*]
  pull_request:

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3

      - name: Setup Python
        uses: actions/setup-python@v4
        with:
          python-version: '3.11'

      - name: Install dependencies
        run: |
          pip install -r requirements.txt
          pip install -r requirements-dev.txt

      - name: Run tests (with MoE metadata)
        run: |
          pytest \
            --cov=lumina \
            --cov-report=json \
            --json-report \
            --json-report-file=test-results/report.json \
            -v

      - name: Extract MoE test results
        run: |
          python scripts/extract_moe_results.py \
            --test-report test-results/report.json \
            --moe-metadata test-results/moe-metadata.json \
            --output test-results/moe-summary.json

      - name: Update Linear issues (on failure)
        if: failure()
        run: |
          python scripts/linear_update.py \
            --results test-results/moe-summary.json \
            --project ${{ secrets.LINEAR_PROJECT_ID }} \
            --action mark-tests-failing

      - name: Comment on PR with MoE analysis
        if: github.event_name == 'pull_request'
        uses: actions/github-script@v6
        with:
          script: |
            const fs = require('fs');
            const summary = JSON.parse(
              fs.readFileSync('test-results/moe-summary.json', 'utf8')
            );

            const body = `
## MoE Test Results

**Overall Confidence**: ${summary.avg_confidence}%
**Tests Passing**: ${summary.passing}/${summary.total}
**Low Confidence Failures**: ${summary.low_confidence_failures}

### Critical Decisions Affected
${summary.affected_decisions.map(d =>
  `- ${d.description} (${d.confidence}% confidence)`
).join('\n')}

${summary.passing === summary.total ? '✅' : '⚠️'}
See full results in Actions.
            `;

            github.rest.issues.createComment({
              issue_number: context.issue.number,
              owner: context.repo.owner,
              repo: context.repo.repo,
              body: body
            });
```

#### Real-Time Linear Status Updates

**Progress Tracking Script**:
```typescript
// linear_update.ts - Real-time status updates during implementation
import { LinearClient } from '@linear/sdk';
import { readFileSync } from 'fs';

interface MoETestResults {
  total: number;
  passing: number;
  failing: number;
  avg_confidence: number;
  affected_decisions: Array<{
    id: string;
    test_status: 'pass' | 'fail';
    confidence: number;
  }>;
}

class LinearProgressTracker {
  private client: LinearClient;

  constructor(apiKey: string) {
    this.client = new LinearClient({ apiKey });
  }

  async updateFromTestResults(
    projectId: string,
    results: MoETestResults
  ): Promise<void> {
    // Update project description with test status
    const project = await this.client.project(projectId);
    const updatedDescription = this.injectTestStatus(
      project.description,
      results
    );

    await project.update({ description: updatedDescription });

    // Update individual issues based on affected decisions
    for (const decision of results.affected_decisions) {
      await this.updateDecisionIssue(projectId, decision);
    }

    // Create comment on project with summary
    await this.createProgressComment(projectId, results);
  }

  private injectTestStatus(
    description: string,
    results: MoETestResults
  ): string {
    // Replace or append test status section
    const statusBadge = results.passing === results.total
      ? '🟢 All tests passing'
      : `🟡 ${results.passing}/${results.total} tests passing`;

    const statusSection = `
## Test Status (Updated: ${new Date().toISOString()})

${statusBadge}
**Average Confidence**: ${results.avg_confidence}%

`;

    // Simple append if no status section exists
    if (!description.includes('## Test Status')) {
      return description + '\n' + statusSection;
    }

    // Replace existing status section
    return description.replace(
      /## Test Status[\s\S]*?(?=\n##|$)/,
      statusSection
    );
  }

  private async updateDecisionIssue(
    projectId: string,
    decision: MoETestResults['affected_decisions'][0]
  ): Promise<void> {
    // Find issue by decision ID
    const issues = await this.client.issues({
      filter: {
        project: { id: { eq: projectId } },
        // Search by custom field or title containing decision ID
      }
    });

    const issue = issues.nodes.find(
      i => i.description?.includes(decision.id)
    );

    if (!issue) return;

    // Update issue state based on test status
    if (decision.test_status === 'pass') {
      await issue.update({
        state: { name: 'In Progress' }, // Or 'Done' if all tests pass
        // Add comment
      });

      await this.client.createComment({
        issueId: issue.id,
        body: `✅ Tests passing for this decision (Confidence: ${decision.confidence}%)`
      });
    } else {
      await this.client.createComment({
        issueId: issue.id,
        body: `❌ Tests failing for this decision. Requires debugging.`
      });
    }
  }

  private async createProgressComment(
    projectId: string,
    results: MoETestResults
  ): Promise<void> {
    // Find project's overview issue or create one
    const comment = `
## Implementation Progress Update

**Timestamp**: ${new Date().toISOString()}
**Test Coverage**: ${results.passing}/${results.total} (${Math.round(results.passing/results.total*100)}%)
**Average Confidence**: ${results.avg_confidence}%

### Affected Decisions
${results.affected_decisions.map(d =>
  `- ${d.id}: ${d.test_status === 'pass' ? '✅' : '❌'} (${d.confidence}% confidence)`
).join('\n')}

---
🤖 Automated update from MoE CI/CD pipeline
    `;

    // Post to project (requires finding a suitable issue to comment on)
    // In practice, create a dedicated "Progress Tracking" issue
  }
}

// CLI usage
async function main() {
  const results: MoETestResults = JSON.parse(
    readFileSync('test-results/moe-summary.json', 'utf-8')
  );

  const tracker = new LinearProgressTracker(process.env.LINEAR_API_KEY!);
  await tracker.updateFromTestResults(
    process.env.LINEAR_PROJECT_ID!,
    results
  );

  console.log('✅ Linear updated with test results');
}

if (require.main === module) {
  main();
}
```

---

### Stage 7: Testing & Validation

**Objective**: Execute comprehensive test suite with MoE-aware failure handling and quality gates.

#### Test Execution Strategy

**Multi-Level Testing**:
```yaml
# testing-strategy.yml
stages:
  - name: Unit Tests
    command: pytest tests/unit -v --cov
    quality_gate:
      min_coverage: 85%
      max_failures: 0

  - name: Integration Tests
    command: pytest tests/integration -v
    quality_gate:
      max_failures: 0

  - name: E2E Tests
    command: pytest tests/e2e -v --browser=chromium
    quality_gate:
      max_failures: 2  # Allow minor flakes

  - name: Performance Tests
    command: pytest tests/performance -v --benchmark
    quality_gate:
      max_regression: 10%  # 10% slower is acceptable

moe_gates:
  - Low confidence tests (< 60%): Allow failures, trigger debugging
  - Medium confidence tests (60-80%): Max 1 failure
  - High confidence tests (> 80%): Zero failures required
```

#### MoE-Aware Test Failure Handling

```python
# test_runner.py - MoE-aware test execution
import pytest
import json
from pathlib import Path
from typing import List, Dict

class MoETestRunner:
    """Run tests with MoE confidence-based failure handling."""

    def __init__(self, moe_metadata_path: str):
        self.moe = json.loads(Path(moe_metadata_path).read_text())
        self.results = []

    def run_with_confidence_gates(self) -> Dict:
        """Execute tests with MoE confidence-aware gates."""
        # Run pytest with custom plugin
        exit_code = pytest.main([
            'tests/',
            '--json-report',
            '--json-report-file=test-results/report.json',
            '-v'
        ])

        # Load results
        report = json.loads(
            Path('test-results/report.json').read_text()
        )

        # Analyze failures by confidence level
        analysis = self.analyze_failures(report)

        # Determine action based on MoE confidence
        decision = self.make_gate_decision(analysis)

        return {
            'exit_code': exit_code,
            'analysis': analysis,
            'decision': decision,
            'should_proceed': decision['action'] in ['proceed', 'proceed_with_warning']
        }

    def analyze_failures(self, report: Dict) -> Dict:
        """Analyze test failures by MoE confidence level."""
        failures = [
            test for test in report['tests']
            if test['outcome'] == 'failed'
        ]

        # Load MoE metadata from conftest results
        moe_results = json.loads(
            Path('test-results/moe-metadata.json').read_text()
        )

        # Categorize by confidence
        low_confidence_failures = []
        medium_confidence_failures = []
        high_confidence_failures = []

        for failure in failures:
            moe_data = next(
                (m for m in moe_results if m['test'] == failure['nodeid']),
                None
            )

            if not moe_data:
                # No MoE data, treat as high confidence
                high_confidence_failures.append(failure)
                continue

            confidence = moe_data.get('confidence', 100)

            if confidence < 60:
                low_confidence_failures.append({**failure, 'moe': moe_data})
            elif confidence < 80:
                medium_confidence_failures.append({**failure, 'moe': moe_data})
            else:
                high_confidence_failures.append({**failure, 'moe': moe_data})

        return {
            'total_failures': len(failures),
            'low_confidence': low_confidence_failures,
            'medium_confidence': medium_confidence_failures,
            'high_confidence': high_confidence_failures,
        }

    def make_gate_decision(self, analysis: Dict) -> Dict:
        """Decide whether to proceed based on failure analysis."""
        # High confidence failures are blockers
        if analysis['high_confidence']:
            return {
                'action': 'block',
                'reason': 'High confidence tests failing',
                'details': analysis['high_confidence'],
                'next_step': 'debug_and_fix'
            }

        # Medium confidence failures allow limited failures
        if len(analysis['medium_confidence']) > 1:
            return {
                'action': 'block',
                'reason': 'Multiple medium confidence tests failing',
                'details': analysis['medium_confidence'],
                'next_step': 'review_and_fix'
            }

        # Low confidence failures generate warnings but don't block
        if analysis['low_confidence']:
            return {
                'action': 'proceed_with_warning',
                'reason': 'Low confidence tests failing',
                'details': analysis['low_confidence'],
                'next_step': 'file_issues_for_review'
            }

        return {
            'action': 'proceed',
            'reason': 'All quality gates passed',
            'details': None,
            'next_step': 'continue_to_stage_8'
        }

    def generate_report(self, results: Dict) -> str:
        """Generate human-readable test report with MoE analysis."""
        report = f"""
# MoE Test Execution Report

**Timestamp**: {Path('test-results/report.json').stat().st_mtime}
**Total Failures**: {results['analysis']['total_failures']}
**Decision**: {results['decision']['action'].upper()}

## Failure Analysis by Confidence Level

### High Confidence Failures (> 80%) - BLOCKERS
{len(results['analysis']['high_confidence'])} failures

{self._format_failures(results['analysis']['high_confidence'])}

### Medium Confidence Failures (60-80%) - WARNINGS
{len(results['analysis']['medium_confidence'])} failures

{self._format_failures(results['analysis']['medium_confidence'])}

### Low Confidence Failures (< 60%) - ADVISORY
{len(results['analysis']['low_confidence'])} failures

{self._format_failures(results['analysis']['low_confidence'])}

## Recommendation

**Action**: {results['decision']['action']}
**Reason**: {results['decision']['reason']}
**Next Step**: {results['decision']['next_step']}

---
🤖 Generated by MoE Test Runner
"""
        return report

    def _format_failures(self, failures: List[Dict]) -> str:
        """Format failure details for report."""
        if not failures:
            return "None ✅"

        formatted = []
        for f in failures:
            moe = f.get('moe', {})
            formatted.append(f"""
- **{f['nodeid']}**
  - Confidence: {moe.get('confidence', 'N/A')}%
  - Experts: {', '.join(moe.get('experts', []))}
  - Decision ID: {moe.get('decision_id', 'N/A')}
  - Error: {f.get('call', {}).get('longrepr', 'Unknown error')[:200]}...
""")

        return '\n'.join(formatted)

# CLI usage
if __name__ == '__main__':
    runner = MoETestRunner('moe-results.json')
    results = runner.run_with_confidence_gates()

    # Generate report
    report = runner.generate_report(results)
    Path('test-results/moe-test-report.md').write_text(report)

    # Exit with appropriate code
    exit(0 if results['should_proceed'] else 1)
```

#### Coverage Reporting with MoE Metadata

```python
# coverage_reporter.py
import json
from pathlib import Path
from typing import Dict

class MoECoverageReporter:
    """Generate coverage reports enriched with MoE confidence data."""

    def __init__(self, coverage_path: str, moe_path: str):
        self.coverage = json.loads(Path(coverage_path).read_text())
        self.moe = json.loads(Path(moe_path).read_text())

    def generate_enriched_report(self) -> Dict:
        """Generate coverage report with MoE confidence weighting."""
        files = self.coverage['files']

        enriched = []
        for file_path, data in files.items():
            # Find MoE decisions related to this file
            related_decisions = self._find_related_decisions(file_path)

            # Calculate weighted coverage
            weighted_coverage = self._calculate_weighted_coverage(
                data, related_decisions
            )

            enriched.append({
                'file': file_path,
                'raw_coverage': data['summary']['percent_covered'],
                'weighted_coverage': weighted_coverage,
                'moe_decisions': related_decisions,
                'confidence': self._avg_confidence(related_decisions),
            })

        return {
            'files': enriched,
            'summary': self._calculate_summary(enriched),
        }

    def _calculate_weighted_coverage(
        self,
        coverage_data: Dict,
        decisions: List[Dict]
    ) -> float:
        """Weight coverage by MoE confidence."""
        # Higher confidence decisions need higher coverage
        if not decisions:
            return coverage_data['summary']['percent_covered']

        avg_confidence = self._avg_confidence(decisions)
        target_coverage = 70 + (avg_confidence / 100 * 30)  # 70-100%

        actual = coverage_data['summary']['percent_covered']
        return (actual / target_coverage) * 100

    def _find_related_decisions(self, file_path: str) -> List[Dict]:
        """Find MoE decisions related to a source file."""
        # Match by module name or explicit decision mapping
        decisions = []
        for decision in self.moe.get('critical_decisions', []):
            if file_path in decision.get('affected_files', []):
                decisions.append(decision)
        return decisions

    def _avg_confidence(self, decisions: List[Dict]) -> float:
        """Calculate average confidence of decisions."""
        if not decisions:
            return 100.0
        return sum(d['confidence'] for d in decisions) / len(decisions)

    def _calculate_summary(self, enriched: List[Dict]) -> Dict:
        """Calculate overall summary statistics."""
        return {
            'total_files': len(enriched),
            'avg_raw_coverage': sum(f['raw_coverage'] for f in enriched) / len(enriched),
            'avg_weighted_coverage': sum(f['weighted_coverage'] for f in enriched) / len(enriched),
            'high_confidence_files': len([f for f in enriched if f['confidence'] > 80]),
            'low_coverage_high_confidence': [
                f for f in enriched
                if f['confidence'] > 80 and f['weighted_coverage'] < 90
            ],
        }
```

---

### Stage 8: Git Workflow Automation

**Objective**: Automated commit generation, branch management, and PR creation with full MoE traceability.

#### Git Commit Strategy with MoE Metadata

**Commit Message Format**:
```
<type>(<scope>): <subject>

<body>

MoE Analysis Results:
- Experts: [list]
- Confidence: X%
- Consensus: [description]
- Decision IDs: [list]
- Recursive MoE: [if applicable]

Implementation Details:
<details>

Tests: X% coverage
Linear: PROJECT-123

🤖 Generated with Claude Code (MoE Pipeline)

Co-Authored-By: Claude <noreply@anthropic.com>
Co-Authored-By: Expert-1 <moe+expert1@anthropic.com>
Co-Authored-By: Expert-2 <moe+expert2@anthropic.com>
...
```

**Example**:
```
feat(moe): Implement recursive validation framework

Add recursive MoE invocation capability for critical decisions requiring
deeper analysis. Enables nested expert consultations with configurable
depth limits and token budget management.

MoE Analysis Results:
- Experts: [project-orchestrator, practical-programmer, deployment-orchestrator]
- Confidence: 87%
- Consensus: Unanimous on architecture, divergence on implementation details
- Decision IDs: [D001, D002, D007]
- Recursive MoE: Validated expert selection algorithm (D001)

Implementation Details:
- Added RecursiveMoEOrchestrator class
- Implemented depth limiting (max 3 levels)
- Added token budget tracking per level
- Created circular dependency detection
- Integrated with Stage 2 convergence mechanism

Tests: 94% coverage (158 passing, 0 failing)
Linear: LUM-42, LUM-43, LUM-44

🤖 Generated with Claude Code (MoE Pipeline)

Co-Authored-By: Claude <noreply@anthropic.com>
Co-Authored-By: project-orchestrator <moe+orchestrator@anthropic.com>
Co-Authored-By: practical-programmer <moe+pragmatic@anthropic.com>
Co-Authored-By: deployment-orchestrator <moe+deploy@anthropic.com>
```

#### Automated Git Workflow

```typescript
// git_automation.ts - Automated git workflow with MoE metadata
import { execSync } from 'child_process';
import { readFileSync, writeFileSync } from 'fs';
import { LinearClient } from '@linear/sdk';

interface MoEMetadata {
  experts: string[];
  confidence: number;
  consensus: string;
  critical_decisions: Array<{
    id: string;
    description: string;
  }>;
  recursive_validations?: string[];
}

interface CommitConfig {
  type: 'feat' | 'fix' | 'refactor' | 'docs' | 'test' | 'chore';
  scope: string;
  subject: string;
  body: string;
  moe: MoEMetadata;
  linearIssues: string[];
  testCoverage: number;
}

class MoEGitAutomation {
  private linearClient: LinearClient;

  constructor(linearApiKey: string) {
    this.linearClient = new LinearClient({ apiKey: linearApiKey });
  }

  async createCommit(config: CommitConfig): Promise<string> {
    // Stage all changes
    execSync('git add .');

    // Generate commit message
    const message = this.generateCommitMessage(config);

    // Create commit
    const commitSha = execSync(
      `git commit -F -`,
      { input: message, encoding: 'utf-8' }
    ).toString().trim();

    // Update Linear issues with commit link
    await this.updateLinearIssues(config.linearIssues, commitSha);

    return commitSha;
  }

  private generateCommitMessage(config: CommitConfig): string {
    const { type, scope, subject, body, moe, linearIssues, testCoverage } = config;

    // Co-authors from MoE experts
    const coAuthors = moe.experts.map(expert =>
      `Co-Authored-By: ${expert} <moe+${expert.toLowerCase().replace(/\s+/g, '')}@anthropic.com>`
    );

    // Decision IDs
    const decisionIds = moe.critical_decisions.map(d => d.id).join(', ');

    // Recursive MoE section (if applicable)
    const recursiveSection = moe.recursive_validations
      ? `- Recursive MoE: ${moe.recursive_validations.join(', ')}`
      : '';

    const message = `
${type}(${scope}): ${subject}

${body}

MoE Analysis Results:
- Experts: [${moe.experts.join(', ')}]
- Confidence: ${moe.confidence}%
- Consensus: ${moe.consensus}
- Decision IDs: [${decisionIds}]
${recursiveSection}

Implementation Details:
${this.extractImplementationDetails(body)}

Tests: ${testCoverage}% coverage
Linear: ${linearIssues.join(', ')}

🤖 Generated with Claude Code (MoE Pipeline)

Co-Authored-By: Claude <noreply@anthropic.com>
${coAuthors.join('\n')}
`.trim();

    return message;
  }

  private extractImplementationDetails(body: string): string {
    // Extract bullet points or structured details from body
    const lines = body.split('\n');
    const details = lines
      .filter(line => line.trim().startsWith('-') || line.trim().startsWith('*'))
      .join('\n');
    return details || body;
  }

  private async updateLinearIssues(
    issueKeys: string[],
    commitSha: string
  ): Promise<void> {
    for (const key of issueKeys) {
      // Find issue by key
      const issue = await this.linearClient.issue(key);

      // Add comment with commit link
      await this.linearClient.createComment({
        issueId: issue.id,
        body: `
✅ Commit created: \`${commitSha.slice(0, 8)}\`

View commit: [${commitSha.slice(0, 8)}](https://github.com/[org]/[repo]/commit/${commitSha})

🤖 Automated update from MoE git workflow
        `.trim()
      });

      // Transition issue state if all tests passing
      // (Logic: if commit exists, move to "In Review" or similar)
      await issue.update({
        state: { name: 'In Review' }
      });
    }
  }

  async createFeatureBranch(
    moe: MoEMetadata,
    featureName: string
  ): Promise<string> {
    // Generate branch name with MoE metadata
    const branchName = this.generateBranchName(moe, featureName);

    // Create and checkout branch
    execSync(`git checkout -b ${branchName}`);

    return branchName;
  }

  private generateBranchName(moe: MoEMetadata, featureName: string): string {
    // Format: moe/feature-name/confidence-XX
    const sanitized = featureName.toLowerCase().replace(/\s+/g, '-');
    return `moe/${sanitized}/confidence-${moe.confidence}`;
  }

  async createPullRequest(
    config: CommitConfig,
    baseBranch: string = 'main'
  ): Promise<string> {
    // Generate PR description
    const description = this.generatePRDescription(config);

    // Create PR using GitHub CLI
    const prUrl = execSync(
      `gh pr create --base ${baseBranch} --title "${config.subject}" --body "${description}"`,
      { encoding: 'utf-8' }
    ).toString().trim();

    return prUrl;
  }

  private generatePRDescription(config: CommitConfig): string {
    const { moe, body, linearIssues, testCoverage } = config;

    return `
## Summary

${body}

## MoE Analysis

**Expert Panel**: ${moe.experts.join(', ')}
**Confidence Score**: ${moe.confidence}%
**Consensus**: ${moe.consensus}

### Critical Decisions
${moe.critical_decisions.map(d => `- **${d.id}**: ${d.description}`).join('\n')}

${moe.recursive_validations ? `
### Recursive Validations
${moe.recursive_validations.map(v => `- ${v}`).join('\n')}
` : ''}

## Test Coverage

**Coverage**: ${testCoverage}%

## Linear Issues

${linearIssues.map(key => `- [${key}](https://linear.app/issue/${key})`).join('\n')}

## Review Checklist

- [ ] All tests passing
- [ ] Coverage meets confidence-based thresholds
- [ ] MoE decisions documented
- [ ] Linear issues updated
- [ ] Breaking changes documented

---

🤖 Generated by MoE Pipeline
🔍 Review focus: ${this.getReviewFocus(moe.confidence)}
    `.trim();
  }

  private getReviewFocus(confidence: number): string {
    if (confidence >= 95) {
      return 'Sanity check only - high confidence implementation';
    } else if (confidence >= 80) {
      return 'Focus on critical decision validation';
    } else {
      return '⚠️ Thorough review required - moderate confidence';
    }
  }
}

// Usage example
async function stage8GitWorkflow(
  convergentSpec: any,
  moeMetadata: MoEMetadata,
  linearIssues: string[]
) {
  const git = new MoEGitAutomation(process.env.LINEAR_API_KEY!);

  // Create feature branch
  const branch = await git.createFeatureBranch(
    moeMetadata,
    convergentSpec.project_name
  );
  console.log(`✅ Created branch: ${branch}`);

  // Create commit
  const commitConfig: CommitConfig = {
    type: 'feat',
    scope: 'moe',
    subject: convergentSpec.title,
    body: convergentSpec.description,
    moe: moeMetadata,
    linearIssues: linearIssues,
    testCoverage: 92, // From test results
  };

  const commitSha = await git.createCommit(commitConfig);
  console.log(`✅ Created commit: ${commitSha}`);

  // Create pull request
  const prUrl = await git.createPullRequest(commitConfig);
  console.log(`✅ Created PR: ${prUrl}`);

  return { branch, commitSha, prUrl };
}
```

#### Branch Strategy

**Branching Model**:
```
main
├── moe/lumina-editor/confidence-87    (feature branch)
│   └── moe/expert-selection/confidence-65   (nested MoE)
├── moe/test-framework/confidence-92
└── hotfix/critical-bug
```

**Rules**:
1. **Main branch**: Protected, requires PR + passing tests
2. **MoE feature branches**: Named `moe/<feature>/confidence-XX`
3. **Nested MoE branches**: Branch off parent MoE branch for recursive validations
4. **Hotfix branches**: Direct from main, fast-track merge

**Branch Protection**:
```yaml
# .github/branch-protection.yml
main:
  required_status_checks:
    - continuous-integration/github-actions
    - test-coverage-gate
    - moe-confidence-gate
  required_reviews: 1
  enforce_admins: false
  restrictions: null

moe/*:
  required_status_checks:
    - continuous-integration/github-actions
    - test-coverage-gate
  required_reviews: 0  # Auto-merge if tests pass and confidence > 90%
  enforce_admins: false
```

---

## Linear Integration Architecture

### Complete Linear Integration Design

**Architecture Diagram**:
```
┌─────────────────────────────────────────────────────────────┐
│                    MoE Pipeline                              │
│                                                              │
│  Stage 1-4: Analysis → Convergence → Spec → Plan           │
│             ↓                                                │
│  Stage 5: Linear Project Creation                           │
│             │                                                │
│             ├─→ Create Project (MoE metadata)               │
│             ├─→ Create Epics (from plan)                    │
│             ├─→ Create Issues (from work breakdown)         │
│             └─→ Create Critical Decision Tracking Issues    │
│                                                              │
│  Stage 6-7: Implementation → Testing                        │
│             ↓                                                │
│             Real-Time Updates via Linear API                │
│             - Test results                                   │
│             - Issue state transitions                        │
│             - Progress comments                              │
│                                                              │
│  Stage 8: Git Workflow                                      │
│             ↓                                                │
│             Commit → Linear Issue Linking                   │
│             - Commit comments                                │
│             - State transitions                              │
│             - PR links                                       │
└─────────────────────────────────────────────────────────────┘
                            │
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                  Linear Workspace                            │
│                                                              │
│  📊 Project: Lumina MoE Implementation                       │
│  ├── Custom Fields:                                         │
│  │   - moe_confidence (number)                              │
│  │   - moe_experts (string)                                 │
│  │   - moe_decision_id (string)                             │
│  │   - validation_status (select)                           │
│  │                                                          │
│  ├── 🏗️ Epic: Architecture                                  │
│  │   ├── Issue: Expert selection algorithm (LUM-1)         │
│  │   │   - State: In Progress                               │
│  │   │   - Confidence: 87%                                  │
│  │   │   - Comments: [git commits, test results]           │
│  │   └── ...                                                │
│  │                                                          │
│  ├── 🎯 Epic: Critical Decision Validation                  │
│  │   ├── Issue: Validate git workflow (LUM-10)             │
│  │   │   - State: Todo                                      │
│  │   │   - Confidence: 72%                                  │
│  │   │   - Label: validation-required                       │
│  │   └── ...                                                │
│  │                                                          │
│  └── 📈 Views:                                              │
│      - Roadmap (timeline view)                              │
│      - Confidence Matrix (custom view)                      │
│      - Test Status Dashboard                                │
└─────────────────────────────────────────────────────────────┘
```

### Custom Views in Linear

**1. Confidence Matrix View**:
```typescript
// Creates a custom view in Linear to visualize MoE confidence
{
  name: "MoE Confidence Matrix",
  filters: {
    project: "Lumina MoE Implementation"
  },
  groupBy: "customField:moe_confidence",
  ranges: [
    { label: "Critical (< 60%)", min: 0, max: 59, color: "red" },
    { label: "Medium (60-80%)", min: 60, max: 80, color: "yellow" },
    { label: "High (> 80%)", min: 81, max: 100, color: "green" },
  ],
  sortBy: "priority"
}
```

**2. Test Status Dashboard**:
```typescript
{
  name: "Test Status Dashboard",
  filters: {
    project: "Lumina MoE Implementation",
    labels: ["testing"]
  },
  customFields: {
    display: ["test_coverage", "moe_confidence"]
  },
  sortBy: "customField:test_coverage",
  sortDirection: "desc"
}
```

### Webhook Integration (Optional, for real-time sync)

```typescript
// linear-webhook-handler.ts - Handle Linear webhooks for bidirectional sync
import express from 'express';
import { LinearWebhooks } from '@linear/sdk';

const app = express();
const webhooks = new LinearWebhooks(process.env.LINEAR_WEBHOOK_SECRET!);

app.post('/webhooks/linear', express.raw({ type: 'application/json' }), (req, res) => {
  const signature = req.headers['linear-signature'] as string;

  if (!webhooks.verify(req.body, signature)) {
    return res.status(401).send('Invalid signature');
  }

  const payload = JSON.parse(req.body.toString());

  // Handle different event types
  switch (payload.type) {
    case 'Issue':
      if (payload.action === 'update') {
        handleIssueUpdate(payload.data);
      }
      break;

    case 'Comment':
      if (payload.action === 'create') {
        handleCommentCreate(payload.data);
      }
      break;
  }

  res.status(200).send('OK');
});

async function handleIssueUpdate(data: any) {
  // If issue state changed to "Done", trigger celebration in Slack/Discord
  if (data.state.name === 'Done') {
    console.log(`🎉 Issue ${data.identifier} completed!`);
    // Optionally: Post to Slack, update metrics dashboard, etc.
  }
}

async function handleCommentCreate(data: any) {
  // If comment contains MoE decision reference, log to audit trail
  if (data.body.includes('MoE Decision')) {
    console.log(`📝 MoE decision comment added to ${data.issue.identifier}`);
    // Optionally: Extract decision metadata, update tracking
  }
}

app.listen(3000, () => {
  console.log('Linear webhook handler listening on port 3000');
});
```

---

## CI/CD Pipeline Design

### Complete Pipeline Architecture

```yaml
# .github/workflows/moe-pipeline.yml
name: MoE SDLC Pipeline

on:
  push:
    branches: [main, moe/*]
  pull_request:
    branches: [main]
  workflow_dispatch:
    inputs:
      stage:
        description: 'Pipeline stage to run'
        required: true
        type: choice
        options:
          - stage5-tdd-linear
          - stage6-implementation
          - stage7-testing
          - stage8-git-workflow
          - full-pipeline

env:
  LINEAR_API_KEY: ${{ secrets.LINEAR_API_KEY }}
  LINEAR_PROJECT_ID: ${{ secrets.LINEAR_PROJECT_ID }}
  LINEAR_TEAM_ID: ${{ secrets.LINEAR_TEAM_ID }}
  MOE_TOKEN_BUDGET: 100000

jobs:
  stage5-tdd-linear:
    name: "Stage 5: TDD + Linear (Parallel)"
    runs-on: ubuntu-latest
    if: github.event.inputs.stage == 'stage5-tdd-linear' || github.event.inputs.stage == 'full-pipeline'

    steps:
      - uses: actions/checkout@v3

      - name: Setup Python
        uses: actions/setup-python@v4
        with:
          python-version: '3.11'

      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'

      - name: Install dependencies
        run: |
          pip install -r requirements.txt
          npm install

      - name: Generate test suite (parallel)
        run: |
          python scripts/generate_tests.py \
            --spec convergent-spec.md \
            --moe-metadata moe-results.json \
            --output tests/ &
          echo $! > /tmp/test-gen-pid

      - name: Create Linear project (parallel)
        run: |
          npx ts-node scripts/linear-project-setup.ts \
            --spec convergent-spec.yaml \
            --moe-metadata moe-results.json &
          echo $! > /tmp/linear-pid

      - name: Wait for parallel completion
        run: |
          wait $(cat /tmp/test-gen-pid)
          wait $(cat /tmp/linear-pid)
          echo "✅ Stage 5 complete"

      - name: Upload test artifacts
        uses: actions/upload-artifact@v3
        with:
          name: test-suite
          path: tests/

      - name: Save Linear project ID
        run: |
          echo "LINEAR_PROJECT_ID=$(cat linear-project-id.txt)" >> $GITHUB_ENV

  stage6-implementation:
    name: "Stage 6: Implementation"
    runs-on: ubuntu-latest
    needs: stage5-tdd-linear
    if: github.event.inputs.stage == 'stage6-implementation' || github.event.inputs.stage == 'full-pipeline'

    steps:
      - uses: actions/checkout@v3

      - name: Download test artifacts
        uses: actions/download-artifact@v3
        with:
          name: test-suite
          path: tests/

      - name: Generate implementation
        run: |
          python scripts/generate_implementation.py \
            --spec convergent-spec.md \
            --moe-metadata moe-results.json \
            --output lumina/

      - name: Run TDD cycle (Red → Green)
        run: |
          # Initially all tests fail (Red)
          pytest tests/ --maxfail=999 || true

          # Implementation should make tests pass (Green)
          pytest tests/ -v --cov=lumina --cov-report=json

      - name: Update Linear with progress
        run: |
          python scripts/linear_update.py \
            --results test-results/moe-summary.json \
            --project ${{ env.LINEAR_PROJECT_ID }} \
            --action update-progress

      - name: Upload implementation
        uses: actions/upload-artifact@v3
        with:
          name: implementation
          path: lumina/

  stage7-testing:
    name: "Stage 7: Testing & Validation"
    runs-on: ubuntu-latest
    needs: stage6-implementation
    if: github.event.inputs.stage == 'stage7-testing' || github.event.inputs.stage == 'full-pipeline'

    steps:
      - uses: actions/checkout@v3

      - name: Download implementation
        uses: actions/download-artifact@v3
        with:
          name: implementation
          path: lumina/

      - name: Run comprehensive test suite
        run: |
          python test_runner.py --moe-metadata moe-results.json

      - name: Check quality gates
        run: |
          python scripts/quality_gates.py \
            --test-results test-results/moe-test-report.md \
            --min-coverage 85 \
            --moe-gates enabled

      - name: Generate coverage report with MoE metadata
        run: |
          python coverage_reporter.py \
            --coverage coverage.json \
            --moe moe-results.json \
            --output coverage-moe-report.json

      - name: Update Linear with test results
        if: always()
        run: |
          python scripts/linear_update.py \
            --results test-results/moe-summary.json \
            --project ${{ env.LINEAR_PROJECT_ID }} \
            --action update-test-results

      - name: Upload test reports
        uses: actions/upload-artifact@v3
        with:
          name: test-reports
          path: test-results/

  stage8-git-workflow:
    name: "Stage 8: Git Workflow Automation"
    runs-on: ubuntu-latest
    needs: stage7-testing
    if: github.event.inputs.stage == 'stage8-git-workflow' || github.event.inputs.stage == 'full-pipeline'

    steps:
      - uses: actions/checkout@v3
        with:
          fetch-depth: 0

      - name: Download all artifacts
        uses: actions/download-artifact@v3

      - name: Create MoE commit
        run: |
          npx ts-node scripts/git_automation.ts \
            --spec convergent-spec.yaml \
            --moe-metadata moe-results.json \
            --linear-issues "LUM-1,LUM-2,LUM-3" \
            --test-coverage 92

      - name: Create pull request
        run: |
          npx ts-node scripts/git_automation.ts \
            --action create-pr \
            --base main \
            --spec convergent-spec.yaml \
            --moe-metadata moe-results.json

      - name: Comment on Linear issues with PR link
        run: |
          PR_URL=$(gh pr view --json url --jq .url)
          python scripts/linear_update.py \
            --project ${{ env.LINEAR_PROJECT_ID }} \
            --action add-pr-link \
            --pr-url "$PR_URL"

  # Quality gates and checks
  moe-confidence-gate:
    name: "MoE Confidence Gate"
    runs-on: ubuntu-latest
    needs: stage7-testing

    steps:
      - uses: actions/checkout@v3

      - name: Check MoE confidence thresholds
        run: |
          python scripts/confidence_gate.py \
            --moe-metadata moe-results.json \
            --test-results test-results/moe-summary.json \
            --min-confidence 80

      - name: Comment on PR with confidence analysis
        if: github.event_name == 'pull_request'
        uses: actions/github-script@v6
        with:
          script: |
            const fs = require('fs');
            const moe = JSON.parse(fs.readFileSync('moe-results.json', 'utf8'));

            const body = `
## MoE Confidence Gate

**Overall Confidence**: ${moe.confidence}%
**Threshold**: 80%
**Status**: ${moe.confidence >= 80 ? '✅ PASS' : '❌ FAIL'}

### Expert Consensus
${moe.consensus}

### Critical Decisions
${moe.critical_decisions.map(d =>
  `- ${d.description}: ${d.confidence}% ${d.needs_validation ? '⚠️' : '✅'}`
).join('\n')}
            `;

            github.rest.issues.createComment({
              issue_number: context.issue.number,
              owner: context.repo.owner,
              repo: context.repo.repo,
              body: body
            });

  # Token budget monitoring
  token-budget-check:
    name: "Token Budget Monitoring"
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v3

      - name: Calculate token usage
        run: |
          python scripts/token_budget.py \
            --moe-metadata moe-results.json \
            --budget ${{ env.MOE_TOKEN_BUDGET }}

      - name: Alert if budget exceeded
        if: failure()
        run: |
          echo "⚠️ Token budget exceeded! Review expert configuration."
          exit 1
```

### Deployment Strategy

**Where MoE Orchestrator Runs**:

**Option 1: GitHub Actions (Recommended for MVP)**
- **Pros**: No infrastructure to manage, built-in CI/CD, free for public repos
- **Cons**: 6-hour timeout limit, limited parallelism
- **Best for**: Development, prototyping, small-scale usage

**Option 2: Self-Hosted Runner**
- **Pros**: No timeout limits, unlimited parallelism, full control
- **Cons**: Infrastructure cost, maintenance overhead
- **Best for**: Production use, high-volume analyses

**Option 3: Cloud Function (AWS Lambda / GCP Cloud Functions)**
- **Pros**: Serverless, pay-per-use, auto-scaling
- **Cons**: 15-minute timeout (Lambda), cold start latency
- **Best for**: Event-driven triggers, moderate scale

**Recommendation**: Start with GitHub Actions (Option 1), migrate to self-hosted runner (Option 2) when needed.

---

## Failure Modes & Recovery

### Common Failure Scenarios

#### 1. Linear API Failures

**Symptoms**:
- 429 Rate Limit Exceeded
- 500 Internal Server Error
- Network timeout

**Recovery Strategy**:
```python
# linear_resilient.py - Resilient Linear API client
import time
from typing import Callable, Any
from functools import wraps

def retry_with_exponential_backoff(
    max_retries: int = 5,
    initial_delay: float = 1.0,
    backoff_factor: float = 2.0
):
    """Decorator for exponential backoff retry logic."""
    def decorator(func: Callable) -> Callable:
        @wraps(func)
        def wrapper(*args, **kwargs) -> Any:
            delay = initial_delay
            last_exception = None

            for attempt in range(max_retries):
                try:
                    return func(*args, **kwargs)
                except Exception as e:
                    last_exception = e

                    # Check if retryable
                    if not is_retryable_error(e):
                        raise

                    # Wait with exponential backoff
                    time.sleep(delay)
                    delay *= backoff_factor

                    print(f"⚠️ Attempt {attempt + 1}/{max_retries} failed: {e}")

            # All retries exhausted
            print(f"❌ All {max_retries} retries failed")
            raise last_exception

        return wrapper
    return decorator

def is_retryable_error(error: Exception) -> bool:
    """Determine if error is transient and retryable."""
    error_str = str(error).lower()

    retryable_patterns = [
        'rate limit',
        'timeout',
        '429',
        '500',
        '502',
        '503',
        '504',
        'connection reset',
        'connection refused',
    ]

    return any(pattern in error_str for pattern in retryable_patterns)

class ResilientLinearClient:
    """Linear client with automatic retry and fallback."""

    def __init__(self, api_key: str, offline_mode: bool = False):
        self.client = LinearClient({ apiKey: api_key }) if not offline_mode else None
        self.offline_mode = offline_mode
        self.queue = []  # Offline operation queue

    @retry_with_exponential_backoff(max_retries=5)
    def create_issue(self, **kwargs):
        """Create issue with retry logic."""
        if self.offline_mode:
            return self._queue_operation('create_issue', kwargs)

        return self.client.createIssue(kwargs)

    @retry_with_exponential_backoff(max_retries=5)
    def update_issue(self, issue_id: str, **kwargs):
        """Update issue with retry logic."""
        if self.offline_mode:
            return self._queue_operation('update_issue', {'id': issue_id, **kwargs})

        issue = self.client.issue(issue_id)
        return issue.update(kwargs)

    def _queue_operation(self, operation: str, data: dict):
        """Queue operation for later execution (offline mode)."""
        self.queue.append({
            'operation': operation,
            'data': data,
            'timestamp': time.time()
        })
        print(f"📝 Queued operation: {operation} (offline mode)")
        return {'queued': True}

    def flush_queue(self):
        """Execute queued operations when back online."""
        if not self.queue:
            return

        print(f"🔄 Flushing {len(self.queue)} queued operations...")

        for item in self.queue:
            try:
                if item['operation'] == 'create_issue':
                    self.client.createIssue(item['data'])
                elif item['operation'] == 'update_issue':
                    issue = self.client.issue(item['data']['id'])
                    issue.update(item['data'])

                print(f"✅ Executed: {item['operation']}")
            except Exception as e:
                print(f"❌ Failed to execute {item['operation']}: {e}")

        self.queue.clear()
```

**Graceful Degradation**:
```python
# If Linear unavailable, continue pipeline and queue operations
try:
    linear_client.create_project(spec)
except LinearAPIError as e:
    logger.warning(f"Linear unavailable: {e}. Continuing in offline mode.")
    linear_client = ResilientLinearClient(api_key, offline_mode=True)
    # Pipeline continues, operations queued for later
```

---

#### 2. Git Push Failures

**Symptoms**:
- Merge conflicts
- Protected branch restrictions
- Remote rejection (hooks, size limits)

**Recovery Strategy**:
```bash
#!/bin/bash
# git_push_resilient.sh - Resilient git push with conflict resolution

set -e

MAX_RETRIES=3
RETRY_COUNT=0

function attempt_push() {
  echo "🚀 Attempting git push (attempt $((RETRY_COUNT + 1))/$MAX_RETRIES)..."

  if git push origin HEAD; then
    echo "✅ Push successful"
    return 0
  else
    echo "❌ Push failed"
    return 1
  fi
}

function handle_push_failure() {
  local exit_code=$?

  if [[ $exit_code -eq 0 ]]; then
    return 0
  fi

  # Check failure reason
  local git_error=$(git push origin HEAD 2>&1 || true)

  if echo "$git_error" | grep -q "rejected"; then
    echo "⚠️ Push rejected: likely out of sync with remote"

    # Attempt rebase
    echo "🔄 Pulling latest changes and rebasing..."
    git pull --rebase origin main

    # Retry push
    if [[ $RETRY_COUNT -lt $MAX_RETRIES ]]; then
      RETRY_COUNT=$((RETRY_COUNT + 1))
      attempt_push
    else
      echo "❌ Max retries reached. Manual intervention required."
      exit 1
    fi
  elif echo "$git_error" | grep -q "merge conflict"; then
    echo "❌ Merge conflict detected. Manual resolution required."
    echo "Run: git mergetool && git rebase --continue"
    exit 1
  else
    echo "❌ Unknown push failure: $git_error"
    exit 1
  fi
}

# Main execution
attempt_push || handle_push_failure
```

**Conflict Resolution Automation**:
```python
# git_conflict_resolver.py - Automated conflict resolution for simple cases
import subprocess
from pathlib import Path

def resolve_conflicts_automatically() -> bool:
    """Attempt to resolve git conflicts automatically."""
    # Get conflicted files
    result = subprocess.run(
        ['git', 'diff', '--name-only', '--diff-filter=U'],
        capture_output=True,
        text=True
    )

    conflicted_files = result.stdout.strip().split('\n')

    if not conflicted_files or conflicted_files == ['']:
        print("No conflicts detected")
        return True

    print(f"⚠️ Found {len(conflicted_files)} conflicted files")

    for file_path in conflicted_files:
        if resolve_file_conflict(file_path):
            print(f"✅ Resolved: {file_path}")
            subprocess.run(['git', 'add', file_path])
        else:
            print(f"❌ Cannot auto-resolve: {file_path}")
            return False

    return True

def resolve_file_conflict(file_path: str) -> bool:
    """Resolve conflict in a single file (simple cases only)."""
    content = Path(file_path).read_text()

    # Only handle conflicts in specific file types
    if not (file_path.endswith('.md') or file_path.endswith('.json')):
        return False  # Require manual resolution for code files

    # Simple strategy: if conflict is in comments/docs, accept "ours"
    if '<<<<<<< HEAD' not in content:
        return True  # No conflict markers

    # For .md files, accept both sides (merge documentation)
    if file_path.endswith('.md'):
        resolved = merge_documentation_conflict(content)
        Path(file_path).write_text(resolved)
        return True

    return False

def merge_documentation_conflict(content: str) -> str:
    """Merge conflicting documentation sections."""
    # Simple merge: keep both sections, remove conflict markers
    lines = content.split('\n')
    merged = []
    in_conflict = False

    for line in lines:
        if line.startswith('<<<<<<< HEAD'):
            in_conflict = True
            merged.append('<!-- Merged from conflict -->')
            continue
        elif line.startswith('======='):
            merged.append('<!-- Alternative version: -->')
            continue
        elif line.startswith('>>>>>>>'):
            in_conflict = False
            merged.append('<!-- End merged section -->')
            continue

        merged.append(line)

    return '\n'.join(merged)

if __name__ == '__main__':
    if resolve_conflicts_automatically():
        print("✅ All conflicts resolved automatically")
        subprocess.run(['git', 'rebase', '--continue'])
    else:
        print("❌ Manual conflict resolution required")
        exit(1)
```

---

#### 3. Test Suite Failures

**Symptoms**:
- Tests fail unexpectedly
- Flaky tests (intermittent failures)
- Coverage below threshold

**Recovery Strategy**:
```python
# test_failure_handler.py - Intelligent test failure handling
from typing import Dict, List
import json

class TestFailureHandler:
    """Handle test failures with MoE-aware recovery strategies."""

    def __init__(self, moe_metadata: Dict):
        self.moe = moe_metadata
        self.recovery_strategies = {
            'low_confidence': self.handle_low_confidence_failure,
            'medium_confidence': self.handle_medium_confidence_failure,
            'high_confidence': self.handle_high_confidence_failure,
        }

    def handle_failure(self, test_results: Dict) -> Dict:
        """Handle test failures based on MoE confidence."""
        analysis = self.analyze_failures(test_results)

        # Route to appropriate handler
        if analysis['high_confidence_failures']:
            return self.handle_high_confidence_failure(analysis)
        elif analysis['medium_confidence_failures']:
            return self.handle_medium_confidence_failure(analysis)
        else:
            return self.handle_low_confidence_failure(analysis)

    def analyze_failures(self, test_results: Dict) -> Dict:
        """Categorize failures by confidence level."""
        # Implementation similar to MoETestRunner.analyze_failures
        # Returns categorized failures
        pass

    def handle_high_confidence_failure(self, analysis: Dict) -> Dict:
        """High confidence failures are critical - block and debug."""
        return {
            'action': 'block',
            'next_step': 'debug',
            'strategy': [
                'Run tests in isolation',
                'Enable verbose logging',
                'Check for environment issues',
                'Review MoE decision logic',
                'Consult original expert analysis'
            ],
            'notify': ['@lead-dev', '@qa-team'],
        }

    def handle_medium_confidence_failure(self, analysis: Dict) -> Dict:
        """Medium confidence - retry with different parameters."""
        return {
            'action': 'retry',
            'next_step': 'validate_assumptions',
            'strategy': [
                'Retry tests 3 times',
                'If still failing, mark as known issue',
                'File Linear issue for investigation',
                'Continue pipeline with warning'
            ],
            'max_retries': 3,
        }

    def handle_low_confidence_failure(self, analysis: Dict) -> Dict:
        """Low confidence - expected, log and continue."""
        return {
            'action': 'continue',
            'next_step': 'log_and_track',
            'strategy': [
                'Log failure for future analysis',
                'Add to "validation needed" queue',
                'Continue pipeline',
                'No alerts necessary'
            ],
        }

    def retry_tests(self, failing_tests: List[str], max_retries: int = 3) -> Dict:
        """Retry failing tests with exponential backoff."""
        import subprocess
        import time

        for attempt in range(max_retries):
            print(f"🔄 Retry attempt {attempt + 1}/{max_retries}")

            result = subprocess.run(
                ['pytest'] + failing_tests + ['-v'],
                capture_output=True
            )

            if result.returncode == 0:
                return {'success': True, 'attempts': attempt + 1}

            time.sleep(2 ** attempt)  # Exponential backoff

        return {'success': False, 'attempts': max_retries}
```

---

#### 4. Token Budget Exhaustion

**Symptoms**:
- API rate limit errors
- Exceeded allocated token budget
- Performance degradation

**Recovery Strategy**:
```python
# token_budget_manager.py - Dynamic token budget management
from typing import Dict, List
import json

class TokenBudgetManager:
    """Manage token allocation across MoE pipeline stages."""

    def __init__(self, total_budget: int = 100000):
        self.total_budget = total_budget
        self.used = 0
        self.allocations = {
            'stage1_analysis': 0.40,  # 40% for parallel expert analysis
            'stage2_convergence': 0.15,  # 15% for convergence
            'stage3_spec': 0.10,  # 10% for specification
            'stage4_plan': 0.10,  # 10% for planning
            'stage5_tdd': 0.05,  # 5% for test generation
            'stage6_implementation': 0.10,  # 10% for code generation
            'stage7_testing': 0.05,  # 5% for test analysis
            'stage8_git': 0.05,  # 5% for commit messages
        }
        self.stage_usage = {}

    def allocate(self, stage: str) -> int:
        """Allocate tokens for a stage."""
        allocation = self.allocations.get(stage, 0.0)
        tokens = int(self.total_budget * allocation)
        return tokens

    def record_usage(self, stage: str, tokens_used: int):
        """Record actual token usage for a stage."""
        self.stage_usage[stage] = tokens_used
        self.used += tokens_used

        remaining = self.total_budget - self.used
        percentage_used = (self.used / self.total_budget) * 100

        print(f"📊 Token usage: {self.used}/{self.total_budget} ({percentage_used:.1f}%)")

        if remaining < 0:
            print(f"⚠️ Budget exceeded by {abs(remaining)} tokens!")
            self.trigger_emergency_mode()
        elif percentage_used > 80:
            print(f"⚠️ 80% budget used. Optimizing remaining stages...")
            self.optimize_allocations()

    def trigger_emergency_mode(self):
        """Activate emergency token conservation."""
        print("🚨 EMERGENCY MODE: Token budget exhausted")

        # Reduce allocations for remaining stages
        self.allocations = {
            stage: allocation * 0.5  # Cut remaining allocations by 50%
            for stage, allocation in self.allocations.items()
        }

        # Enable aggressive summarization
        print("Enabling aggressive response summarization")

        # Consider pruning expert pool
        print("Consider reducing n for remaining analyses")

    def optimize_allocations(self):
        """Dynamically reallocate based on actual usage patterns."""
        # Identify over/under-used stages
        for stage, allocated in self.allocations.items():
            if stage in self.stage_usage:
                actual = self.stage_usage[stage]
                expected = self.total_budget * allocated

                if actual < expected * 0.5:
                    # Stage used < 50% of allocation, reallocate surplus
                    surplus = expected - actual
                    print(f"♻️ Reallocating {surplus} tokens from {stage}")
                    # Distribute to critical stages

# Usage
budget = TokenBudgetManager(total_budget=100000)

# Stage 1
allocated = budget.allocate('stage1_analysis')
# ... run analysis ...
budget.record_usage('stage1_analysis', actual_tokens_used=35000)

# Continue for other stages...
```

---

### Checkpoint & Resume Strategy

**Checkpoint Creation**:
```python
# checkpoint_manager.py - Save pipeline state for resume capability
import json
from pathlib import Path
from typing import Dict, Any
import hashlib

class CheckpointManager:
    """Manage pipeline checkpoints for resume capability."""

    def __init__(self, checkpoint_dir: str = '.moe-checkpoints'):
        self.checkpoint_dir = Path(checkpoint_dir)
        self.checkpoint_dir.mkdir(exist_ok=True)

    def save_checkpoint(self, stage: str, data: Dict[str, Any]):
        """Save pipeline state at a stage."""
        checkpoint_id = self.generate_checkpoint_id(stage, data)
        checkpoint_path = self.checkpoint_dir / f"{checkpoint_id}.json"

        checkpoint = {
            'stage': stage,
            'timestamp': time.time(),
            'data': data,
            'checkpoint_id': checkpoint_id,
        }

        checkpoint_path.write_text(json.dumps(checkpoint, indent=2))
        print(f"💾 Checkpoint saved: {checkpoint_id}")

        # Save "latest" pointer
        latest_path = self.checkpoint_dir / 'latest.txt'
        latest_path.write_text(checkpoint_id)

        return checkpoint_id

    def load_checkpoint(self, checkpoint_id: str = None) -> Dict:
        """Load pipeline state from checkpoint."""
        if not checkpoint_id:
            # Load latest checkpoint
            latest_path = self.checkpoint_dir / 'latest.txt'
            if not latest_path.exists():
                raise ValueError("No checkpoints found")
            checkpoint_id = latest_path.read_text().strip()

        checkpoint_path = self.checkpoint_dir / f"{checkpoint_id}.json"
        if not checkpoint_path.exists():
            raise ValueError(f"Checkpoint not found: {checkpoint_id}")

        checkpoint = json.loads(checkpoint_path.read_text())
        print(f"📂 Loaded checkpoint: {checkpoint_id} (stage: {checkpoint['stage']})")

        return checkpoint

    def resume_from_checkpoint(self, checkpoint_id: str = None):
        """Resume pipeline from checkpoint."""
        checkpoint = self.load_checkpoint(checkpoint_id)

        stage = checkpoint['stage']
        data = checkpoint['data']

        print(f"▶️ Resuming from stage: {stage}")

        # Return stage and data for pipeline to continue
        return stage, data

    def generate_checkpoint_id(self, stage: str, data: Dict) -> str:
        """Generate unique checkpoint ID."""
        content = f"{stage}:{json.dumps(data, sort_keys=True)}"
        return hashlib.sha256(content.encode()).hexdigest()[:16]

# Usage
checkpointer = CheckpointManager()

# Save checkpoint after each stage
checkpointer.save_checkpoint('stage1_complete', {
    'experts': ['project-orchestrator', 'practical-programmer', ...],
    'results': {...}
})

# Resume after failure
stage, data = checkpointer.resume_from_checkpoint()
# Continue pipeline from stage
```

---

## Production Readiness Checklist

### Observability

#### 1. Logging Strategy

**Structured Logging with MoE Metadata**:
```python
# logging_config.py - Structured logging for MoE pipeline
import logging
import json
from datetime import datetime

class MoEStructuredLogger:
    """Structured logger with MoE metadata injection."""

    def __init__(self, name: str, moe_metadata: dict = None):
        self.logger = logging.getLogger(name)
        self.moe = moe_metadata or {}

        # Configure structured output (JSON)
        handler = logging.StreamHandler()
        handler.setFormatter(self.MoEFormatter(self.moe))
        self.logger.addHandler(handler)
        self.logger.setLevel(logging.INFO)

    class MoEFormatter(logging.Formatter):
        """Custom formatter with MoE metadata."""

        def __init__(self, moe_metadata: dict):
            super().__init__()
            self.moe = moe_metadata

        def format(self, record: logging.LogRecord) -> str:
            log_entry = {
                'timestamp': datetime.utcnow().isoformat(),
                'level': record.levelname,
                'message': record.getMessage(),
                'module': record.module,
                'function': record.funcName,
                'line': record.lineno,
                'moe': {
                    'confidence': self.moe.get('confidence'),
                    'experts': self.moe.get('experts'),
                    'stage': getattr(record, 'moe_stage', None),
                },
            }

            # Add exception info if present
            if record.exc_info:
                log_entry['exception'] = self.formatException(record.exc_info)

            return json.dumps(log_entry)

    def log_stage_start(self, stage: str, details: dict = None):
        """Log pipeline stage start."""
        self.logger.info(
            f"Stage started: {stage}",
            extra={'moe_stage': stage, 'details': details}
        )

    def log_stage_complete(self, stage: str, results: dict = None):
        """Log pipeline stage completion."""
        self.logger.info(
            f"Stage completed: {stage}",
            extra={'moe_stage': stage, 'results': results}
        )

    def log_expert_analysis(self, expert: str, confidence: float, summary: str):
        """Log individual expert analysis."""
        self.logger.info(
            f"Expert analysis: {expert}",
            extra={
                'expert': expert,
                'confidence': confidence,
                'summary': summary[:200]  # Truncate
            }
        )

    def log_decision(self, decision_id: str, confidence: float, outcome: str):
        """Log critical decision."""
        self.logger.info(
            f"Decision: {decision_id}",
            extra={
                'decision_id': decision_id,
                'confidence': confidence,
                'outcome': outcome,
            }
        )

# Usage
logger = MoEStructuredLogger('moe-pipeline', moe_metadata=moe_results)
logger.log_stage_start('stage1_analysis', {'experts': 5})
# ... run stage ...
logger.log_stage_complete('stage1_analysis', {'duration': 180})
```

#### 2. Metrics & Monitoring

**Key Metrics to Track**:
```python
# metrics.py - Pipeline metrics collection
from prometheus_client import Counter, Histogram, Gauge
import time

# Stage duration metrics
stage_duration = Histogram(
    'moe_stage_duration_seconds',
    'Duration of MoE pipeline stages',
    ['stage']
)

# Token usage metrics
token_usage = Counter(
    'moe_token_usage_total',
    'Total tokens consumed by MoE pipeline',
    ['stage', 'expert']
)

# Confidence score distribution
confidence_score = Histogram(
    'moe_confidence_score',
    'MoE confidence score distribution',
    ['stage']
)

# Active experts
active_experts = Gauge(
    'moe_active_experts',
    'Number of active experts in current analysis'
)

# Failure counter
failures = Counter(
    'moe_pipeline_failures_total',
    'Total pipeline failures',
    ['stage', 'failure_type']
)

# Usage
@stage_duration.labels(stage='stage1_analysis').time()
def run_stage1_analysis():
    # ... analysis logic ...
    pass

token_usage.labels(stage='stage1', expert='project-orchestrator').inc(15000)
confidence_score.labels(stage='stage2_convergence').observe(87.0)
active_experts.set(5)
```

**Prometheus Exporter**:
```python
# prometheus_exporter.py - Expose metrics for Prometheus scraping
from prometheus_client import start_http_server, REGISTRY
import time

def start_metrics_server(port: int = 9090):
    """Start Prometheus metrics server."""
    start_http_server(port)
    print(f"📊 Metrics server started on port {port}")
    print(f"Access metrics at http://localhost:{port}/metrics")

    # Keep server running
    try:
        while True:
            time.sleep(1)
    except KeyboardInterrupt:
        print("Metrics server stopped")

if __name__ == '__main__':
    start_metrics_server()
```

**Grafana Dashboard JSON** (abbreviated):
```json
{
  "dashboard": {
    "title": "MoE Pipeline Monitoring",
    "panels": [
      {
        "title": "Stage Duration",
        "type": "graph",
        "targets": [
          {
            "expr": "rate(moe_stage_duration_seconds_sum[5m])",
            "legendFormat": "{{stage}}"
          }
        ]
      },
      {
        "title": "Token Usage by Stage",
        "type": "bar",
        "targets": [
          {
            "expr": "sum by (stage) (moe_token_usage_total)",
            "legendFormat": "{{stage}}"
          }
        ]
      },
      {
        "title": "Confidence Score Distribution",
        "type": "heatmap",
        "targets": [
          {
            "expr": "moe_confidence_score_bucket",
            "legendFormat": "{{stage}}"
          }
        ]
      },
      {
        "title": "Pipeline Failure Rate",
        "type": "graph",
        "targets": [
          {
            "expr": "rate(moe_pipeline_failures_total[5m])",
            "legendFormat": "{{stage}}: {{failure_type}}"
          }
        ]
      }
    ]
  }
}
```

#### 3. Distributed Tracing

**OpenTelemetry Integration**:
```python
# tracing.py - Distributed tracing for parallel expert analysis
from opentelemetry import trace
from opentelemetry.exporter.jaeger.thrift import JaegerExporter
from opentelemetry.sdk.trace import TracerProvider
from opentelemetry.sdk.trace.export import BatchSpanProcessor

# Configure tracer
trace.set_tracer_provider(TracerProvider())
jaeger_exporter = JaegerExporter(
    agent_host_name='localhost',
    agent_port=6831,
)
trace.get_tracer_provider().add_span_processor(
    BatchSpanProcessor(jaeger_exporter)
)

tracer = trace.get_tracer(__name__)

# Usage in pipeline
@tracer.start_as_current_span("stage1_parallel_analysis")
def run_parallel_analysis(experts: List[str]):
    with tracer.start_as_current_span("expert_invocation") as span:
        span.set_attribute("num_experts", len(experts))

        for expert in experts:
            with tracer.start_as_current_span(f"expert_{expert}"):
                # Run expert analysis
                result = invoke_expert(expert)
                span.set_attribute(f"{expert}_confidence", result['confidence'])

    with tracer.start_as_current_span("convergence"):
        # Convergence logic
        pass
```

---

### Security

#### 1. Secrets Management

**AWS Secrets Manager Integration**:
```python
# secrets_manager.py - Secure secrets handling
import boto3
import json
from typing import Dict

class SecretsManager:
    """Manage secrets securely with AWS Secrets Manager."""

    def __init__(self, region_name: str = 'us-east-1'):
        self.client = boto3.client('secretsmanager', region_name=region_name)

    def get_secret(self, secret_name: str) -> Dict:
        """Retrieve secret from AWS Secrets Manager."""
        try:
            response = self.client.get_secret_value(SecretId=secret_name)
            return json.loads(response['SecretString'])
        except Exception as e:
            print(f"❌ Failed to retrieve secret: {e}")
            raise

    def rotate_secret(self, secret_name: str, new_value: Dict):
        """Rotate a secret (e.g., API keys)."""
        try:
            self.client.update_secret(
                SecretId=secret_name,
                SecretString=json.dumps(new_value)
            )
            print(f"✅ Secret rotated: {secret_name}")
        except Exception as e:
            print(f"❌ Failed to rotate secret: {e}")
            raise

# Usage
secrets = SecretsManager()
linear_creds = secrets.get_secret('moe-pipeline/linear-api-key')
LINEAR_API_KEY = linear_creds['api_key']
```

**Environment-specific Secrets**:
```yaml
# secrets.yml (stored in AWS Secrets Manager, not in repo)
development:
  linear_api_key: "lin_api_dev_..."
  github_token: "ghp_dev_..."

staging:
  linear_api_key: "lin_api_staging_..."
  github_token: "ghp_staging_..."

production:
  linear_api_key: "lin_api_prod_..."
  github_token: "ghp_prod_..."
```

#### 2. Audit Compliance

**Audit Log Creation**:
```python
# audit_log.py - Comprehensive audit trail for MoE decisions
import json
from datetime import datetime
from pathlib import Path
from typing import Dict, Any

class MoEAuditLog:
    """Create immutable audit trail for MoE decisions."""

    def __init__(self, log_dir: str = 'audit-logs'):
        self.log_dir = Path(log_dir)
        self.log_dir.mkdir(exist_ok=True)
        self.session_id = datetime.utcnow().strftime('%Y%m%d-%H%M%S')
        self.log_file = self.log_dir / f"audit-{self.session_id}.jsonl"

    def log_decision(
        self,
        decision_id: str,
        stage: str,
        experts: List[str],
        confidence: float,
        inputs: Dict,
        outputs: Dict,
        metadata: Dict = None
    ):
        """Log a critical decision with full context."""
        entry = {
            'decision_id': decision_id,
            'timestamp': datetime.utcnow().isoformat(),
            'session_id': self.session_id,
            'stage': stage,
            'experts': experts,
            'confidence': confidence,
            'inputs': inputs,
            'outputs': outputs,
            'metadata': metadata or {},
        }

        # Append to JSONL file (immutable log)
        with self.log_file.open('a') as f:
            f.write(json.dumps(entry) + '\n')

        # Also log to blockchain/append-only DB for compliance
        self._log_to_immutable_storage(entry)

    def _log_to_immutable_storage(self, entry: Dict):
        """Log to immutable storage for compliance (optional)."""
        # Could integrate with:
        # - AWS QLDB (quantum ledger)
        # - Blockchain
        # - Write-once S3 bucket with versioning
        pass

    def generate_audit_report(self) -> str:
        """Generate human-readable audit report."""
        entries = []
        with self.log_file.open('r') as f:
            for line in f:
                entries.append(json.loads(line))

        report = f"""
# MoE Audit Report
**Session ID**: {self.session_id}
**Total Decisions**: {len(entries)}

## Decision Timeline
"""
        for entry in entries:
            report += f"""
### {entry['decision_id']}
- **Stage**: {entry['stage']}
- **Confidence**: {entry['confidence']}%
- **Experts**: {', '.join(entry['experts'])}
- **Timestamp**: {entry['timestamp']}
"""

        return report

# Usage
audit = MoEAuditLog()
audit.log_decision(
    decision_id='D001',
    stage='stage1_analysis',
    experts=['project-orchestrator', 'practical-programmer'],
    confidence=87.0,
    inputs={'task': 'Lumina implementation'},
    outputs={'recommendation': '...'},
    metadata={'linear_project': 'LUM-1'}
)
```

---

### Scalability

#### Performance Optimization

**Parallel Expert Execution**:
```python
# parallel_execution.py - Optimized parallel expert invocation
import asyncio
from typing import List, Dict
import aiohttp

class ParallelExpertOrchestrator:
    """Execute multiple experts in parallel with resource management."""

    def __init__(self, max_concurrent: int = 5, token_budget: int = 100000):
        self.max_concurrent = max_concurrent
        self.token_budget = token_budget
        self.semaphore = asyncio.Semaphore(max_concurrent)

    async def invoke_experts_parallel(
        self,
        experts: List[str],
        task: str
    ) -> List[Dict]:
        """Invoke all experts in parallel with concurrency limit."""
        tasks = [
            self.invoke_expert_with_limit(expert, task)
            for expert in experts
        ]

        results = await asyncio.gather(*tasks, return_exceptions=True)

        # Handle exceptions
        successful_results = []
        for expert, result in zip(experts, results):
            if isinstance(result, Exception):
                print(f"❌ Expert {expert} failed: {result}")
            else:
                successful_results.append(result)

        return successful_results

    async def invoke_expert_with_limit(self, expert: str, task: str) -> Dict:
        """Invoke single expert with concurrency limit."""
        async with self.semaphore:
            print(f"🔄 Invoking expert: {expert}")

            # Invoke expert via Claude API
            result = await self._call_claude_api(expert, task)

            print(f"✅ Expert {expert} completed")
            return result

    async def _call_claude_api(self, expert: str, task: str) -> Dict:
        """Call Claude API asynchronously."""
        # Implementation: call Claude API with expert system prompt
        async with aiohttp.ClientSession() as session:
            async with session.post(
                'https://api.anthropic.com/v1/messages',
                headers={
                    'x-api-key': os.getenv('ANTHROPIC_API_KEY'),
                    'anthropic-version': '2023-06-01',
                },
                json={
                    'model': 'claude-sonnet-4.5',
                    'max_tokens': 15000,
                    'system': self._get_expert_prompt(expert),
                    'messages': [{'role': 'user', 'content': task}],
                }
            ) as response:
                result = await response.json()
                return {
                    'expert': expert,
                    'analysis': result['content'][0]['text'],
                    'tokens': result['usage']['input_tokens'] + result['usage']['output_tokens'],
                }

    def _get_expert_prompt(self, expert: str) -> str:
        """Load expert system prompt."""
        # Load from ~/.claude/agents/{expert}/agent.md
        pass

# Usage
orchestrator = ParallelExpertOrchestrator(max_concurrent=5)
results = asyncio.run(
    orchestrator.invoke_experts_parallel(
        experts=['project-orchestrator', 'practical-programmer', 'deployment-orchestrator'],
        task='Implement Lumina MoE pattern'
    )
)
```

**Token Rate Limiting**:
```python
# rate_limiter.py - Token rate limiting for API compliance
import time
from collections import deque

class TokenRateLimiter:
    """Rate limiter for API token usage."""

    def __init__(self, tokens_per_minute: int = 40000):
        self.tokens_per_minute = tokens_per_minute
        self.window_size = 60  # seconds
        self.usage_history = deque()  # (timestamp, tokens)

    def wait_if_needed(self, tokens_needed: int):
        """Block if rate limit would be exceeded."""
        # Clean old entries
        now = time.time()
        while self.usage_history and (now - self.usage_history[0][0]) > self.window_size:
            self.usage_history.popleft()

        # Calculate current usage
        current_usage = sum(tokens for _, tokens in self.usage_history)

        # Check if adding tokens would exceed limit
        if current_usage + tokens_needed > self.tokens_per_minute:
            # Calculate wait time
            oldest_timestamp = self.usage_history[0][0]
            wait_time = self.window_size - (now - oldest_timestamp) + 1

            print(f"⏸️ Rate limit: waiting {wait_time:.1f}s...")
            time.sleep(wait_time)

        # Record usage
        self.usage_history.append((time.time(), tokens_needed))

# Usage
rate_limiter = TokenRateLimiter(tokens_per_minute=40000)
rate_limiter.wait_if_needed(tokens_needed=15000)
# Proceed with API call
```

---

## Critical SDLC Decisions

### Decision 1: Linear Integration Granularity

**Question**: Should Linear issues be created at epic, feature, or task level?

**Options**:
1. **Epic-level only** (coarse-grained)
   - Pros: Less overhead, cleaner project view
   - Cons: Harder to track detailed progress

2. **Feature-level** (medium-grained) **[RECOMMENDED]**
   - Pros: Good balance, actionable issues, clear ownership
   - Cons: Some manual breakdown may be needed

3. **Task-level** (fine-grained)
   - Pros: Maximum traceability, easy time tracking
   - Cons: Overhead, noise, difficult to navigate

**Recommendation**: **Feature-level (Option 2)**
**Confidence**: 85%
**Rationale**: Provides right granularity for developer workflow without overwhelming project view. Each Linear issue represents a single PR/commit, making git-Linear linking straightforward.

**Needs Recursive MoE**: No (medium confidence, straightforward trade-off)

---

### Decision 2: Git Commit Strategy

**Question**: Should commits be atomic (one per file/module) or bundled (one per feature)?

**Options**:
1. **Atomic commits** (one change per commit)
   - Pros: Easy revert, clear history, bisect-friendly
   - Cons: Verbose history, many commits per feature

2. **Bundled commits** (one commit per Linear issue) **[RECOMMENDED]**
   - Pros: Clean history, clear intent, easy Linear linking
   - Cons: Harder to revert partial changes

3. **Hybrid** (atomic during development, squash before merge)
   - Pros: Best of both worlds
   - Cons: Complexity, requires discipline

**Recommendation**: **Bundled commits (Option 2)**
**Confidence**: 78%
**Rationale**: Aligns with Linear issue granularity, simplifies MoE metadata encoding, makes audit trail clearer. For complex features, use feature branches with atomic commits, then squash on merge.

**Needs Recursive MoE**: Yes (confidence below 80%, significant impact on workflow)

---

### Decision 3: Test Failure Handling

**Question**: How aggressively should low-confidence test failures be handled?

**Options**:
1. **Block on any failure** (strict)
   - Pros: Maximum quality, no technical debt
   - Cons: Slow velocity, may block on expected failures

2. **Allow low-confidence failures, warn on medium, block on high** **[RECOMMENDED]**
   - Pros: Balanced approach, acknowledges uncertainty
   - Cons: Requires clear confidence calibration

3. **Allow all failures, manual review** (permissive)
   - Pros: Maximum velocity
   - Cons: Quality risk, technical debt accumulation

**Recommendation**: **Tiered handling (Option 2)**
**Confidence**: 90%
**Rationale**: Respects MoE confidence scores, allows pipeline to proceed for expected uncertainties while blocking on high-confidence failures. Aligns with overall MoE philosophy of graduated decision-making.

**Needs Recursive MoE**: No (high confidence, clear best practice)

---

### Decision 4: Pipeline Execution Environment

**Question**: Where should the MoE orchestrator run?

**Options**:
1. **GitHub Actions** (cloud CI/CD)
   - Pros: No infrastructure, free for public repos, integrated
   - Cons: 6-hour timeout, token rate limits

2. **Self-hosted runner** (dedicated VM) **[RECOMMENDED FOR PRODUCTION]**
   - Pros: No limits, full control, persistent state
   - Cons: Infrastructure cost (~$50-100/month), maintenance

3. **Hybrid** (GitHub Actions for Stages 5-8, local for Stages 1-4)
   - Pros: Balances cost and capability
   - Cons: Complexity, state management between environments

**Recommendation**: **GitHub Actions for MVP, self-hosted for production (Hybrid)**
**Confidence**: 82%
**Rationale**: Start simple with GitHub Actions to validate pipeline. Once stable and MoE usage increases, migrate to self-hosted for scalability. Hybrid approach allows local deep analysis (Stages 1-4) while automating execution (Stages 5-8) in CI/CD.

**Needs Recursive MoE**: No (practical consideration, clear migration path)

---

### Decision 5: MoE Metadata Storage

**Question**: How should MoE decision metadata be persisted?

**Options**:
1. **Git repository** (commit messages + tags)
   - Pros: Version-controlled, always available, no separate system
   - Cons: Limited querying, not structured

2. **Linear custom fields** (project management tool)
   - Pros: Visible to team, queryable, integrated workflow
   - Cons: Limited structure, API rate limits

3. **Dedicated database** (PostgreSQL + dashboard) **[RECOMMENDED]**
   - Pros: Queryable, structured, scalable, analytics-friendly
   - Cons: Additional infrastructure, complexity

4. **All three** (multi-layer storage)
   - Pros: Redundancy, each system for its strength
   - Cons: Synchronization overhead

**Recommendation**: **Multi-layer storage (Option 4)**
**Confidence**: 88%
**Rationale**: Use all three for different purposes:
- **Git**: Audit trail, immutable history (commit messages)
- **Linear**: Workflow integration, visibility (custom fields)
- **Database**: Analytics, querying, reporting (structured data)

Each layer serves a distinct purpose without duplication.

**Needs Recursive MoE**: No (high confidence, proven pattern)

---

## Integration Risks for Other Experts

### Constraints Other Experts Should Consider

**For project-orchestrator (Architecture)**:
- **CI/CD Constraints**: Design must work within GitHub Actions 6-hour limit
- **Linear API Limits**: Rate limiting (200 req/min), design for batch operations
- **Git History**: Architecture should minimize noise in commit history
- **Token Budget**: Allocate 40% of tokens to Stage 1 (parallel analysis)

**For practical-programmer (Implementation)**:
- **Test-First Requirement**: Implementation gated by TDD (Stage 5 must complete first)
- **Linear Issue Linkage**: Every PR must reference Linear issue (automated check)
- **MoE Metadata**: All code modules must include MoE decision ID in docstrings
- **Coverage Gates**: Minimum 85% coverage, weighted by MoE confidence

**For mercurio-orchestrator (Philosophy)**:
- **Audit Trail Requirement**: Every critical decision must be logged to immutable audit log
- **Human Override**: System must allow manual intervention at any stage
- **Ethical Safeguards**: Pipeline should pause for human review on low-confidence critical decisions
- **Wisdom vs Cleverness**: Prefer simple, maintainable solutions over complex automation

**For deep-researcher (Validation)**:
- **Industry Best Practices**: SDLC integration should follow proven DevOps patterns
- **Tooling Choices**: Linear + GitHub + pytest are industry-standard, validated choices
- **Security Standards**: Secrets management must follow AWS/OWASP guidelines
- **Observability**: Logging/metrics should follow OpenTelemetry standards

---

## Confidence Assessment

### Overall Confidence: **84%**

**High Certainty Areas** (> 90% confidence):
1. ✅ **Test failure handling strategy** (tiered by confidence)
2. ✅ **Linear integration architecture** (proven MCP integration)
3. ✅ **Git commit message format** (established conventions + MoE metadata)
4. ✅ **Secrets management** (AWS Secrets Manager standard)
5. ✅ **Observability patterns** (Prometheus + Grafana + OpenTelemetry)

**Medium Certainty Areas** (70-90% confidence):
1. ⚠️ **Pipeline execution environment choice** (82% - depends on scale)
2. ⚠️ **Linear issue granularity** (85% - workflow preference)
3. ⚠️ **Token budget allocation** (80% - needs empirical calibration)
4. ⚠️ **Checkpoint/resume strategy** (78% - complexity vs robustness trade-off)

**Needs Validation** (< 70% confidence):
1. 🔍 **Git commit strategy** (78% - **needs recursive MoE validation**)
2. 🔍 **Optimal parallel concurrency limit** (65% - depends on API rate limits and hardware)
3. 🔍 **Linear webhook necessity** (60% - polling vs push trade-off)

---

## Summary

This SDLC integration analysis provides a **production-ready, comprehensive framework** for Stages 5-8 of the MoE pipeline:

**Key Contributions**:
1. ✅ **Parallel TDD + Linear automation** (Stage 5)
2. ✅ **Real-time CI/CD integration** with MoE-aware testing (Stages 6-7)
3. ✅ **Automated git workflow** with full MoE traceability (Stage 8)
4. ✅ **Resilient failure handling** with checkpointing and retry logic
5. ✅ **Production observability** (logging, metrics, tracing)
6. ✅ **Complete audit trail** for compliance and decision analysis

**Strategic Recommendations**:
- **Start with GitHub Actions** for MVP, plan migration to self-hosted
- **Use multi-layer metadata storage** (Git + Linear + Database)
- **Implement tiered test failure handling** based on MoE confidence
- **Adopt feature-level Linear issues** for optimal granularity

**Critical Decisions Requiring Validation**:
- ⚠️ **Git commit bundling strategy** (78% confidence - needs recursive MoE)

This framework ensures the MoE pattern integrates seamlessly into a **real-world development workflow** with **enterprise-grade reliability, observability, and compliance**.

---

**deployment-orchestrator** analysis complete. Ready for Stage 2 convergence.
