#!/usr/bin/env node

/**
 * Linear Issue Creation Script for LUMINA TUI Navigator
 *
 * Creates 25 issues across 4 phases with dependencies, labels, and estimates.
 *
 * Usage:
 *   export LINEAR_API_KEY="lin_api_..."
 *   node create-linear-issues.js
 */

const https = require('https');

const LINEAR_API_KEY = process.env.LINEAR_API_KEY;
const LINEAR_GRAPHQL_ENDPOINT = 'https://api.linear.app/graphql';

if (!LINEAR_API_KEY) {
  console.error('❌ Error: LINEAR_API_KEY environment variable not set');
  console.error('\nPlease set your Linear API key:');
  console.error('  export LINEAR_API_KEY="lin_api_..."');
  console.error('\nGet your API key from: https://linear.app/settings/api');
  process.exit(1);
}

// GraphQL query helper
async function linearQuery(query, variables = {}) {
  return new Promise((resolve, reject) => {
    const data = JSON.stringify({ query, variables });

    const options = {
      hostname: 'api.linear.app',
      path: '/graphql',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': LINEAR_API_KEY,
        'Content-Length': data.length
      }
    };

    const req = https.request(options, (res) => {
      let body = '';
      res.on('data', (chunk) => body += chunk);
      res.on('end', () => {
        try {
          const json = JSON.parse(body);
          if (json.errors) {
            reject(new Error(json.errors[0].message));
          } else {
            resolve(json.data);
          }
        } catch (e) {
          reject(e);
        }
      });
    });

    req.on('error', reject);
    req.write(data);
    req.end();
  });
}

// Get team ID (required for creating issues)
async function getTeamId() {
  const query = `
    query {
      teams {
        nodes {
          id
          name
          key
        }
      }
    }
  `;

  const data = await linearQuery(query);
  const teams = data.teams.nodes;

  if (teams.length === 0) {
    throw new Error('No teams found');
  }

  // Use first team or find "Engineering" team
  const team = teams.find(t => t.name.toLowerCase().includes('engineering')) || teams[0];
  console.log(`✅ Using team: ${team.name} (${team.key})`);
  return { id: team.id, key: team.key };
}

// Create or get project
async function createProject(teamId) {
  const query = `
    mutation ProjectCreate($input: ProjectCreateInput!) {
      projectCreate(input: $input) {
        success
        project {
          id
          name
          url
        }
      }
    }
  `;

  const variables = {
    input: {
      name: 'LUMINA - Claude Code TUI Navigator',
      description: 'Glow-inspired terminal UI for Claude Code workflow management. Handles 6+ document workflows with vim keybindings and split-screen layouts.',
      teamIds: [teamId],
      state: 'planned'
    }
  };

  try {
    const data = await linearQuery(query, variables);
    const project = data.projectCreate.project;
    console.log(`✅ Project created: ${project.name}`);
    console.log(`   URL: ${project.url}`);
    return project.id;
  } catch (error) {
    console.error('⚠️  Project creation error (may already exist):', error.message);
    return null;
  }
}

// Create label if it doesn't exist
async function createLabel(teamId, name, color = '#5E6AD2') {
  const query = `
    mutation IssueLabelCreate($input: IssueLabelCreateInput!) {
      issueLabelCreate(input: $input) {
        success
        issueLabel {
          id
          name
        }
      }
    }
  `;

  const variables = {
    input: {
      name,
      color,
      teamId
    }
  };

  try {
    const data = await linearQuery(query, variables);
    return data.issueLabelCreate.issueLabel.id;
  } catch (error) {
    // Label might already exist, that's okay
    console.log(`⚠️  Label "${name}" may already exist`);
    return null;
  }
}

// Create issue
async function createIssue(teamId, projectId, labelIds, issue) {
  const query = `
    mutation IssueCreate($input: IssueCreateInput!) {
      issueCreate(input: $input) {
        success
        issue {
          id
          identifier
          title
          url
        }
      }
    }
  `;

  const variables = {
    input: {
      teamId,
      projectId,
      title: issue.title,
      description: issue.description,
      priority: issue.priority,
      estimate: issue.estimate,
      labelIds: labelIds.filter(Boolean)
    }
  };

  const data = await linearQuery(query, variables);
  const createdIssue = data.issueCreate.issue;
  console.log(`✅ ${createdIssue.identifier}: ${createdIssue.title}`);
  return createdIssue;
}

// Create issue relation (blocking dependency)
async function createDependency(issueId, blocksIssueId) {
  const query = `
    mutation IssueRelationCreate($input: IssueRelationCreateInput!) {
      issueRelationCreate(input: $input) {
        success
      }
    }
  `;

  const variables = {
    input: {
      issueId,
      relatedIssueId: blocksIssueId,
      type: 'blocks'
    }
  };

  try {
    await linearQuery(query, variables);
  } catch (error) {
    console.error(`⚠️  Dependency creation error: ${error.message}`);
  }
}

// Issue definitions
const issues = [
  // Phase 1: Research & Prototype (Week 1)
  {
    phase: 1,
    title: 'Research Glow source code for markdown rendering',
    description: `Study Glow's markdown rendering implementation to understand:
- Terminal styling and color schemes
- Syntax highlighting approach
- Layout and wrapping algorithms
- Performance optimizations

**Resources:**
- https://github.com/charmbracelet/glow
- https://github.com/charmbracelet/glamour (underlying renderer)

**Deliverable:** Research notes documenting key patterns and decisions`,
    priority: 2,
    estimate: 3
  },
  {
    phase: 1,
    title: 'Research Helix editor for vim keybindings',
    description: `Study Helix's modal editing and keybinding system:
- Motion commands (hjkl, gg, G, w, b, e)
- Search and navigation (/, ?, n, N)
- Marks and jumps
- Visual mode patterns

**Resources:**
- https://github.com/helix-editor/helix
- https://docs.helix-editor.com/keymap.html

**Deliverable:** Keybinding specification document`,
    priority: 2,
    estimate: 2
  },
  {
    phase: 1,
    title: 'Research Zellij for pane management',
    description: `Study Zellij's terminal multiplexing and layout system:
- Split pane creation and management
- Layout persistence and restoration
- Focus and navigation between panes
- Session management

**Resources:**
- https://github.com/zellij-org/zellij
- https://zellij.dev/documentation

**Deliverable:** Pane management design document`,
    priority: 2,
    estimate: 2
  },
  {
    phase: 1,
    title: 'Create Rust TUI prototype with Ratatui',
    description: `Build minimal working prototype:
- Basic Ratatui app structure
- Simple file tree widget
- Markdown viewer pane
- Event handling loop

**Technology:**
- ratatui = "0.24"
- crossterm = "0.27"

**Deliverable:** \`ccn-prototype/\` with runnable binary`,
    priority: 1,
    estimate: 5
  },
  {
    phase: 1,
    title: 'Implement basic file browsing in prototype',
    description: `Add file system navigation:
- Directory traversal with walkdir
- File tree rendering
- Basic navigation (up/down, enter, backspace)
- .gitignore support

**Dependencies:**
- walkdir = "2.0"
- ignore = "0.4"

**Deliverable:** Working file browser prototype`,
    priority: 1,
    estimate: 3
  },

  // Phase 2: Core Features (Week 2-3)
  {
    phase: 2,
    title: 'Implement vim motion keybindings (hjkl, gg, G)',
    description: `Add core vim navigation:
- hjkl movement
- gg (top), G (bottom)
- w, b, e (word navigation)
- 0, $ (line start/end)
- Number prefix multipliers (5j, 10k)

**Testing:** Create test suite for all motions

**Deliverable:** Functional vim navigation`,
    priority: 1,
    estimate: 5
  },
  {
    phase: 2,
    title: 'Implement vim search and marks (/, n, N, m)',
    description: `Add search and bookmark functionality:
- / search forward, ? search backward
- n next match, N previous match
- m{a-z} set mark
- '{a-z} jump to mark
- Search history

**Deliverable:** Working search and marks system`,
    priority: 1,
    estimate: 5
  },
  {
    phase: 2,
    title: 'Implement horizontal/vertical split panes',
    description: `Add split pane functionality:
- :split (horizontal)
- :vsplit (vertical)
- Ctrl-w navigation between panes
- Dynamic pane resizing
- Pane close/focus management

**Deliverable:** Multi-pane layout system`,
    priority: 1,
    estimate: 8
  },
  {
    phase: 2,
    title: 'Add fuzzy file finder (telescope-style)',
    description: `Implement fuzzy finding:
- Ctrl-p or :find to open finder
- Nucleo-based fuzzy matching
- Preview pane for selected file
- Recently used files priority
- Ripgrep integration for content search

**Dependencies:**
- nucleo = "0.2"

**Deliverable:** Working fuzzy finder`,
    priority: 2,
    estimate: 5
  },
  {
    phase: 2,
    title: 'Implement Glow-style markdown rendering',
    description: `Add rich markdown rendering:
- pulldown-cmark parser integration
- Syntax highlighting with syntect
- Code block rendering
- Table support
- Link highlighting
- Image placeholder support

**Dependencies:**
- pulldown-cmark = "0.9"
- syntect = "5.0"

**Deliverable:** Production-quality markdown viewer`,
    priority: 1,
    estimate: 8
  },
  {
    phase: 2,
    title: 'Integrate ripgrep for content search',
    description: `Add fast content search:
- :grep or :rg command
- Ripgrep integration via grep-regex
- Quickfix-style results list
- Jump to match in file
- Search across all files in directory

**Dependencies:**
- grep-regex = "0.1"

**Deliverable:** Working content search`,
    priority: 2,
    estimate: 5
  },
  {
    phase: 2,
    title: 'Add text editing with tui-textarea',
    description: `Enable basic text editing:
- Insert mode with tui-textarea
- Save edited files
- Undo/redo support
- Dirty buffer tracking
- :w :q :wq commands

**Dependencies:**
- tui-textarea = "0.4"

**Deliverable:** Basic text editing capability`,
    priority: 3,
    estimate: 5
  },

  // Phase 3: Workflow Integration (Week 4)
  {
    phase: 3,
    title: 'Implement workflow detection (6-doc sequences)',
    description: `Add workflow awareness:
- Detect related documents (MOE-*, expert-*, moe-*)
- Group files by workflow pattern
- Workflow navigation commands
- Visual indicators for workflow membership

**Deliverable:** Workflow detection and grouping`,
    priority: 2,
    estimate: 5
  },
  {
    phase: 3,
    title: 'Create layout presets (spec review, code building, MoE review)',
    description: `Add predefined layouts:
- Spec Review: spec (left 30%) + code (right 70%)
- Code Building: tree (left 20%) + code (center 50%) + preview (right 30%)
- MoE Review: expert analysis grid (2x2 or 3x2)
- Quick switching with :layout <name>

**Deliverable:** 3-5 layout presets with switching`,
    priority: 2,
    estimate: 5
  },
  {
    phase: 3,
    title: 'Implement session management',
    description: `Add session persistence:
- Save current layout, open files, cursor positions
- Auto-save on exit
- :session save/load commands
- Session picker on startup
- Named sessions

**Deliverable:** Working session system`,
    priority: 2,
    estimate: 5
  },
  {
    phase: 3,
    title: 'Add bookmarks and jump list',
    description: `Enhanced navigation:
- Global marks (A-Z) across files
- Jump list (Ctrl-o, Ctrl-i)
- :marks command to list all marks
- Persistent bookmarks across sessions

**Deliverable:** Complete bookmark system`,
    priority: 3,
    estimate: 3
  },
  {
    phase: 3,
    title: 'Implement context saving/loading',
    description: `Save and restore full context:
- Open files and their positions
- Search history
- Command history
- Split pane layout
- Working directory
- Auto-restore last session

**Deliverable:** Context persistence system`,
    priority: 2,
    estimate: 5
  },
  {
    phase: 3,
    title: 'Add workflow-specific commands',
    description: `Commands for common workflows:
- :next-expert, :prev-expert (cycle through expert-*.md)
- :show-convergence (open moe-convergence-*.md)
- :workflow-summary (generate TOC)
- :export-workflow (bundle all related docs)

**Deliverable:** 5-10 workflow commands`,
    priority: 3,
    estimate: 3
  },

  // Phase 4: Claude Code Integration (Week 5-6)
  {
    phase: 4,
    title: 'Add terminal pane for Claude Code integration',
    description: `Embedded terminal support:
- Dedicated terminal pane
- Run Claude Code commands
- Capture output in real-time
- Terminal scrollback buffer

**Dependencies:**
- vte or portable-pty for terminal emulation

**Deliverable:** Working terminal pane`,
    priority: 1,
    estimate: 8
  },
  {
    phase: 4,
    title: 'Create shortcuts for /moe and /workflows commands',
    description: `Quick access to Claude Code workflows:
- :moe [type] - run MoE workflow
- :workflow [name] - run workflow
- Command completion for workflow names
- Output capture to new pane

**Deliverable:** Claude Code command shortcuts`,
    priority: 2,
    estimate: 3
  },
  {
    phase: 4,
    title: 'Implement real-time file watching',
    description: `Auto-reload on file changes:
- notify-based file watching
- Reload current file on external change
- Visual indicator for modified files
- Conflict resolution for concurrent edits

**Dependencies:**
- notify = "6.0"

**Deliverable:** Real-time file watching`,
    priority: 2,
    estimate: 5
  },
  {
    phase: 4,
    title: 'Add git integration (status, diff, log)',
    description: `Basic git operations:
- :git status in status bar
- Visual git diff indicators
- :git log browser
- Stage/unstage hunks
- Commit from TUI

**Dependencies:**
- git2 = "0.18" or shell out to git

**Deliverable:** Git integration features`,
    priority: 3,
    estimate: 8
  },
  {
    phase: 4,
    title: 'Implement MCP server awareness',
    description: `MCP integration:
- Detect available MCP servers
- Show MCP tool availability
- Quick commands to invoke MCP tools
- Status indicators for MCP connections

**Deliverable:** MCP server integration`,
    priority: 3,
    estimate: 5
  },
  {
    phase: 4,
    title: 'Create configuration system',
    description: `User configuration:
- ~/.ccn/config.toml
- Customizable keybindings
- Theme/color customization
- Default layout settings
- Performance tuning options

**Deliverable:** Configuration system with docs`,
    priority: 2,
    estimate: 5
  },
  {
    phase: 4,
    title: 'Write comprehensive documentation and examples',
    description: `User documentation:
- README with installation
- Keybinding reference
- Workflow examples
- Configuration guide
- Architecture overview
- Contributing guide

**Deliverable:** Complete documentation suite`,
    priority: 2,
    estimate: 5
  }
];

// Main execution
async function main() {
  console.log('🚀 LUMINA Linear Issue Creation\n');

  try {
    // Get team
    const team = await getTeamId();

    // Create project
    const projectId = await createProject(team.id);

    // Create labels
    console.log('\n📝 Creating labels...');
    const labels = {
      lumina: await createLabel(team.id, 'lumina', '#6E40C9'),
      tui: await createLabel(team.id, 'tui', '#5E6AD2'),
      claudeCode: await createLabel(team.id, 'claude-code', '#4CB782'),
      phase1: await createLabel(team.id, 'phase-1', '#F2C94C'),
      phase2: await createLabel(team.id, 'phase-2', '#F2994A'),
      phase3: await createLabel(team.id, 'phase-3', '#EB5757'),
      phase4: await createLabel(team.id, 'phase-4', '#BB6BD9')
    };

    // Create issues
    console.log('\n📋 Creating issues...\n');
    const createdIssues = [];

    for (const issue of issues) {
      const labelIds = [
        labels.lumina,
        labels.tui,
        labels.claudeCode,
        labels[`phase${issue.phase}`]
      ];

      const created = await createIssue(team.id, projectId, labelIds, issue);
      createdIssues.push(created);

      // Small delay to avoid rate limiting
      await new Promise(resolve => setTimeout(resolve, 100));
    }

    // Create dependencies (each phase blocks next phase's first issue)
    console.log('\n🔗 Creating dependencies...');
    const phaseStarts = [0, 5, 12, 18]; // Issue indices where each phase starts

    for (let i = 0; i < phaseStarts.length - 1; i++) {
      const currentPhaseLastIssue = createdIssues[phaseStarts[i + 1] - 1];
      const nextPhaseFirstIssue = createdIssues[phaseStarts[i + 1]];

      await createDependency(
        currentPhaseLastIssue.id,
        nextPhaseFirstIssue.id
      );

      console.log(`✅ Phase ${i + 1} blocks Phase ${i + 2}`);
    }

    // Summary
    console.log('\n✅ Success! Created 25 issues across 4 phases\n');
    console.log('📊 Summary:');
    console.log(`   Project: LUMINA - Claude Code TUI Navigator`);
    if (projectId) {
      console.log(`   Project ID: ${projectId}`);
    }
    console.log(`   Team: ${team.name} (${team.key})`);
    console.log(`   Issues: ${createdIssues[0].identifier} - ${createdIssues[createdIssues.length - 1].identifier}`);
    console.log('\n📍 View in Linear:');
    console.log(`   ${createdIssues[0].url.split('/')[0]}//${createdIssues[0].url.split('/')[2]}/team/${team.key}/project/lumina`);

    console.log('\n🎯 Next Steps:');
    console.log('   1. Review issues in Linear');
    console.log('   2. Adjust priorities and estimates as needed');
    console.log('   3. Start Phase 1 research tomorrow');
    console.log('   4. Set up ccn-prototype/ repository\n');

  } catch (error) {
    console.error('❌ Error:', error.message);
    console.error('\nTroubleshooting:');
    console.error('  1. Verify LINEAR_API_KEY is correct');
    console.error('  2. Check API key has write permissions');
    console.error('  3. Ensure you have access to create projects');
    process.exit(1);
  }
}

main();
