# Linear Issue Creation Guide

## Quick Start

### 1. Get Your Linear API Key

1. Go to https://linear.app/settings/api
2. Click "Create new API key"
3. Give it a name: "LUMINA TUI Development"
4. Copy the key (starts with `lin_api_...`)

### 2. Run the Script

```bash
cd /Users/manu/Documents/LUXOR/PROJECTS/LUMINA

# Set API key (replace with your actual key)
export LINEAR_API_KEY="lin_api_..."

# Make script executable
chmod +x create-linear-issues.js

# Run it
node create-linear-issues.js
```

### 3. Expected Output

```
🚀 LUMINA Linear Issue Creation

✅ Using team: Engineering (ENG)
✅ Project created: LUMINA - Claude Code TUI Navigator
   URL: https://linear.app/workspace/project/lumina

📝 Creating labels...
✅ lumina
✅ tui
✅ claude-code
✅ phase-1
✅ phase-2
✅ phase-3
✅ phase-4

📋 Creating issues...

✅ ENG-1: Research Glow source code for markdown rendering
✅ ENG-2: Research Helix editor for vim keybindings
...
✅ ENG-25: Write comprehensive documentation and examples

🔗 Creating dependencies...
✅ Phase 1 blocks Phase 2
✅ Phase 2 blocks Phase 3
✅ Phase 3 blocks Phase 4

✅ Success! Created 25 issues across 4 phases
```

---

## What Gets Created

### Project

**Name:** LUMINA - Claude Code TUI Navigator

**Description:** Glow-inspired terminal UI for Claude Code workflow management. Handles 6+ document workflows with vim keybindings and split-screen layouts.

**Status:** Planned

### Issues (25 Total)

#### Phase 1: Research & Prototype (5 issues)
- TUI-1: Research Glow source code for markdown rendering (3 points)
- TUI-2: Research Helix editor for vim keybindings (2 points)
- TUI-3: Research Zellij for pane management (2 points)
- TUI-4: Create Rust TUI prototype with Ratatui (5 points)
- TUI-5: Implement basic file browsing in prototype (3 points)

**Total:** 15 points (~1 week)

#### Phase 2: Core Features (7 issues)
- TUI-6: Implement vim motion keybindings (5 points)
- TUI-7: Implement vim search and marks (5 points)
- TUI-8: Implement horizontal/vertical split panes (8 points)
- TUI-9: Add fuzzy file finder (5 points)
- TUI-10: Implement Glow-style markdown rendering (8 points)
- TUI-11: Integrate ripgrep for content search (5 points)
- TUI-12: Add text editing with tui-textarea (5 points)

**Total:** 41 points (~2-3 weeks)

#### Phase 3: Workflow Integration (6 issues)
- TUI-13: Implement workflow detection (5 points)
- TUI-14: Create layout presets (5 points)
- TUI-15: Implement session management (5 points)
- TUI-16: Add bookmarks and jump list (3 points)
- TUI-17: Implement context saving/loading (5 points)
- TUI-18: Add workflow-specific commands (3 points)

**Total:** 26 points (~1 week)

#### Phase 4: Claude Code Integration (7 issues)
- TUI-19: Add terminal pane for Claude Code integration (8 points)
- TUI-20: Create shortcuts for /moe and /workflows commands (3 points)
- TUI-21: Implement real-time file watching (5 points)
- TUI-22: Add git integration (8 points)
- TUI-23: Implement MCP server awareness (5 points)
- TUI-24: Create configuration system (5 points)
- TUI-25: Write comprehensive documentation and examples (5 points)

**Total:** 39 points (~2 weeks)

**Grand Total:** 121 points (~6 weeks)

### Labels

All issues tagged with:
- `lumina` - Project identifier
- `tui` - Terminal UI feature
- `claude-code` - Claude Code integration
- `phase-1` through `phase-4` - Phase tracking

### Dependencies

- Phase 1 completion blocks Phase 2 start
- Phase 2 completion blocks Phase 3 start
- Phase 3 completion blocks Phase 4 start

---

## Priorities

- **Priority 1 (High):** Core functionality, must-have features
- **Priority 2 (Medium):** Important but not blocking
- **Priority 3 (Low):** Nice-to-have enhancements

---

## Troubleshooting

### "LINEAR_API_KEY not set"

```bash
# Make sure you export the key in your current shell
export LINEAR_API_KEY="lin_api_..."

# Verify it's set
echo $LINEAR_API_KEY
```

### "No teams found"

Your API key might not have the right permissions. Create a new one with full access.

### "Project creation error"

The project might already exist. The script will continue and create issues in your default project.

### "Rate limiting"

The script includes 100ms delays between API calls. If you still hit rate limits, increase the delay in the code:

```javascript
// Change this line (around line 340)
await new Promise(resolve => setTimeout(resolve, 200)); // Increase to 200ms
```

---

## Manual Alternative

If the script doesn't work, you can import issues via CSV:

1. Go to Linear
2. Click your team
3. Click "Import" in the sidebar
4. Upload the CSV (we can generate one if needed)

Let me know if you'd prefer this approach!

---

## After Creation

### Review in Linear

1. Navigate to your team workspace
2. Find "LUMINA - Claude Code TUI Navigator" project
3. Review all 25 issues
4. Adjust priorities, estimates, or assignments as needed

### Start Phase 1 Tomorrow

```bash
# Create prototype directory
mkdir -p ~/Documents/LUXOR/PROJECTS/ccn-prototype
cd ~/Documents/LUXOR/PROJECTS/ccn-prototype

# Initialize Rust project
cargo init --name ccn

# Add dependencies
cargo add ratatui crossterm

# Start with TUI-1: Research Glow
open https://github.com/charmbracelet/glow
```

---

## Questions?

- **Where are the issues?** Check your Linear team workspace
- **Can I modify after creation?** Yes, edit freely in Linear
- **Want different estimates?** Adjust in Linear after creation
- **Need more issues?** Easy to add via Linear UI

---

**Created:** 2025-10-20
**Script:** `create-linear-issues.js`
**Total Issues:** 25 across 4 phases
**Estimated Duration:** 6 weeks
