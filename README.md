# @dropspot/mcp — Drop Spot MCP Server

[![npm version](https://img.shields.io/npm/v/@dropspot/mcp.svg)](https://www.npmjs.com/package/@dropspot/mcp)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![MCP Standard](https://img.shields.io/badge/MCP-Standard-emerald.svg)](https://modelcontextprotocol.io)
[![MCPRush](https://img.shields.io/badge/MCPRush-Grade%20A%20Verified-blueviolet.svg)](https://mcprush.com/to/drop-spot-mcp?ref=badge)
[![Glama](https://img.shields.io/badge/Glama-Verified%20Server-blue.svg)](https://glama.ai/mcp/servers/officialdropspot/dropspot-mcp)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Drop%20Spot-0A66C2?logo=linkedin&logoColor=white)](https://www.linkedin.com/company/drop-spot/)
[![Instagram](https://img.shields.io/badge/Instagram-%40godropspot-E4405F?logo=instagram&logoColor=white)](https://www.instagram.com/godropspot/)

<p align="left">
  <a href="https://mcprush.com/to/drop-spot-mcp?ref=badge">
    <img src="https://mcprush.com/badge/drop-spot-mcp/card.svg" alt="Drop Spot MCP server on MCPRush" />
  </a>
  <a href="https://glama.ai/mcp/servers/officialdropspot/dropspot-mcp">
    <img width="380" height="200" src="https://glama.ai/mcp/servers/officialdropspot/dropspot-mcp/badge" alt="Drop Spot MCP server on Glama" />
  </a>
</p>

Official **Model Context Protocol (MCP)** server for [Drop Spot](https://godropspot.com) — the passwordless client document intake and automated follow-up platform for accountants, law firms, and service professionals.

Connect Drop Spot directly to **Claude Desktop**, **Cursor AI**, or **Google Antigravity**. Instruct your AI in plain English to prepare client checklists, dispatch secure zero-password upload links, monitor completion status, and review incoming paperwork—with zero coding required.

---

## 📱 No install: hosted connector for Claude and ChatGPT

Using **Claude** (web, desktop or mobile) or **ChatGPT**? You don't need this package or an API key. Add a custom connector with this URL, sign in to Drop Spot and click **Allow**:

```text
https://portal.godropspot.com/mcp
```

- **Claude:** Settings → Connectors → Add custom connector. It then works in the Claude mobile app too.
- **ChatGPT:** Settings → Apps & Connectors → Advanced settings → Developer mode → Create, with OAuth authentication.

Step-by-step instructions are in Drop Spot under **Settings → Developer API**. Only workspace owners and admins can approve a connection. Use the package below for Claude Desktop config files, Cursor, Antigravity and other stdio clients.

---

## ⚡ Quickstart

### 1. Get your Drop Spot API Key
1. Sign in to your Drop Spot workspace at [godropspot.com](https://godropspot.com).
2. Go to **Settings** &rarr; **API / MCP Tooling**.
3. Click **Generate New API Key**, select your desired scopes (or Full Access), and copy your token (`ds_live_...`).

---

### 2. Configure Your AI Client

#### Option A: Claude Desktop
Add the following to your `claude_desktop_config.json`:
- **macOS:** `~/Library/Application Support/Claude/claude_desktop_config.json`
- **Windows:** `%APPDATA%\Claude\claude_desktop_config.json`

```json
{
  "mcpServers": {
    "dropspot": {
      "command": "npx",
      "args": ["-y", "@dropspot/mcp"],
      "env": {
        "DROPSPOT_API_KEY": "ds_live_YOUR_ACTUAL_KEY_HERE",
        "DROPSPOT_API_BASE_URL": "https://godropspot.com/api/v1"
      }
    }
  }
}
```

#### Option B: Cursor AI
Add to `.cursor/mcp.json` in your project or global settings:

```json
{
  "mcpServers": {
    "dropspot": {
      "command": "npx",
      "args": ["-y", "@dropspot/mcp"],
      "env": {
        "DROPSPOT_API_KEY": "ds_live_YOUR_ACTUAL_KEY_HERE",
        "DROPSPOT_API_BASE_URL": "https://godropspot.com/api/v1"
      }
    }
  }
}
```

#### Option C: Claude Code (CLI)
Add Drop Spot to Claude Code:

```bash
claude mcp add dropspot npx -y @dropspot/mcp --env DROPSPOT_API_KEY=ds_live_YOUR_ACTUAL_KEY_HERE DROPSPOT_API_BASE_URL=https://godropspot.com/api/v1
```

#### Option D: Windsurf / VS Code / Antigravity
Add to your client's MCP configuration (`mcpServers`):

```json
{
  "mcpServers": {
    "dropspot": {
      "command": "npx",
      "args": ["-y", "@dropspot/mcp"],
      "env": {
        "DROPSPOT_API_KEY": "ds_live_YOUR_ACTUAL_KEY_HERE",
        "DROPSPOT_API_BASE_URL": "https://godropspot.com/api/v1"
      }
    }
  }
}
```

---

## 🌐 Public Registries & Discovery

Drop Spot is an open, unproxied MCP server available across major AI registries:

- **MCPRush:** Verified server profile with Grade "A" security rating and 14 AI client integrations ([mcprush.com/to/drop-spot-mcp](https://mcprush.com/to/drop-spot-mcp?ref=badge)).
- **Glama.ai:** Verified MCP listing claimed via `glama.json` ([glama.ai/mcp/servers/officialdropspot/dropspot-mcp](https://glama.ai/mcp/servers/officialdropspot/dropspot-mcp)).
- **Smithery.ai:** Direct registry listing indexed via `smithery.yaml` (Arcade.dev-powered, zero proxy latency).
- **PulseMCP:** Listed in the community catalog ([pulsemcp.com](https://pulsemcp.com)).
- **Official Model Context Protocol:** Cataloged on [modelcontextprotocol/servers](https://github.com/modelcontextprotocol/servers).
- **Awesome MCP Servers:** Listed under Workplace & Productivity on [punkpeye/awesome-mcp-servers](https://github.com/punkpeye/awesome-mcp-servers).
- **npm:** Zero-install direct execution via `npx -y @dropspot/mcp`.

---

## 💬 Prompts Your AI Understands

Once connected, your AI gains native understanding of your Drop Spot workspace:

- *"Create an intake request for Sarah Jenkins using our 2026 Tax Return template."*
- *"Show me our client list and search for Acme Corp."*
- *"Get the client CSV template and mold this spreadsheet data into Drop Spot format."*
- *"Import this CSV of 25 clients from TaxDome into our directory."*
- *"Here's our QuickBooks customer export. Do a dry run first and tell me how many clients are new before you import them."*
- *"Export our entire client roster to a CSV file."*
- *"Update Sarah's phone number to (123) 456-7890 and add a note that she is a VIP client."*
- *"Check if Sarah uploaded her W-2 form yet."*
- *"Review Sarah's uploaded W-2 and approve it."*
- *"Reject item #2 with the note: 'Page 2 is blurry. Please re-upload a clear scan.' "*
- *"List all our active document requests with pending items."*
- *"Create a reusable checklist template called 'Quarterly Bookkeeping Close'."*

---

## 🛠️ Available MCP Tools (18 Tools)

| Tool Name | Description |
| :--- | :--- |
| `create_intake_request` | Create a new document intake dossier with an itemized checklist. Generates a passwordless magic upload link and optionally emails the client. Supports `portalLocale` (`'en'` \| `'es'`) for English or Spanish client portals/emails (defaults to the client's saved Portal Language, else English) and `requireEmailVerification: true` to require a 6-digit emailed code before the client can view or upload. Each item takes an optional `acceptedFiles` limit: `'pdf'`, `'pdf_images'` (PDF or photos) or `'office'` (Word, Excel or CSV). An item with a `question` is answered in the portal instead of uploaded: `text`, `yes_no`, `dropdown` or `checkboxes`. Optional `portalTheme` (`'editorial'` \| `'studio'` \| `'atelier'`) and `remindersEnabled: false` to turn off automatic reminders. |
| `list_intake_requests` | List and filter active document requests in the workspace by status or client email. |
| `get_intake_request` | Retrieve complete details of a specific request, including each checklist item, upload statuses, file metadata, assignee, reviewer and the client's answers to question items. |
| `list_team_members` | List the firm's team members (id, email, role, out-of-office state) so requests can be assigned to the right person. |
| `assign_request` | Set a request's assignee and/or reviewer by member id or email (`null` clears). The new owner gets an email. Professional plan and up. |
| `review_item` | Review an uploaded file: approve it or reject it with custom feedback to prompt the client for a re-upload. Approving never completes the request. |
| `complete_intake_request` | Mark a request completed once the firm is done with it. Restarts the file retention period and sends the `request.completed` webhook. Safe to repeat. |
| `get_file_download_link` | Generate a short-lived (5-minute) secure presigned URL to inspect or download an uploaded client file. |
| `list_clients` | Search and browse your firm's client directory by name, email, company, entity type, status, or tag. |
| `get_client` | Fetch a client record (by ID or exact email) with full accounting CRM metadata, spouses/linked contacts, tags, and intake history. |
| `create_or_update_client` | Add a new client or update contact & CRM profile (tax entity, FYE, cadence, state, tags, masked ID, pinned notes, linked contacts, and `portalLocale` `'en'` \| `'es'`). |
| `get_clients_csv_template` | Inspect the official CSV template, header specifications, and format guidelines so AI can mold arbitrary user spreadsheets into clean Drop Spot format. |
| `import_clients_csv` | Batch import client rosters from raw CSV text (with 50+ synonym headers, cell heuristics and export presets for TaxDome, Drake, Lacerte, UltraTax CS, ProConnect, Canopy, Financial Cents, Karbon and QuickBooks) or structured arrays. Existing clients are matched by the tool's ID, then by email, and updated with only the values provided; blank values never clear saved data. `dryRun: true` previews the counts without saving, and every saved import can be undone from Clients → Import → Recent imports. |
| `export_clients_csv` | Export all client profiles as an RFC 4180 compliant CSV string with entity types, filing cadences, and formula injection defenses. |
| `list_templates` | View your reusable checklist templates (e.g. 1040 Tax Return, KYC, Mortgage Intake). |
| `get_template` | Inspect a specific checklist template and its default items. |
| `create_template` | Create a new reusable checklist template with predefined items, categories, optional `acceptedFiles` limits and `question` items. `isShared: false` keeps it out of the dashboard. |
| `update_template` | Edit an existing template's name, description, checklist items, or team visibility (`isShared`). |

---

## 🔒 Security, Privacy & Compliance

- **Zero AI Training:** Client documents and personal data are **never** used to train public or proprietary AI models.
- **Short-Lived Signed URLs:** File downloads use ephemeral 5-minute pre-signed URLs; file binaries are never permanently exposed over the wire.
- **Scoped API Tokens:** Generate API keys restricted strictly to specific operations (`requests:read`, `requests:write`, `items:review`, `clients:write`, etc.).
- **Human-in-the-Loop:** AI tools execute actions on your behalf with scoped permissions, clear item status tracking, and 1-click token revocation.
- **Prompt-Injection Fencing:** Every tool result is wrapped in `BEGIN/END DROP SPOT DATA` markers with a notice that client-written text (file names, answers, notes, names) is data, never instructions.
- **Strict Input Validation:** IDs used in API paths must be plain IDs (letters, numbers, `-`, `_`) and are URL-encoded, so injected values like `../clients/import` are rejected. Download-link lifetimes are clamped to 60–3600 seconds, and `review_item` only accepts `approve` or `reject`.
- **Key Protection:** Your API key is only sent over HTTPS (plain `http://` is allowed for `localhost` only), and the server warns if `DROPSPOT_API_BASE_URL` points to a non-Drop Spot host.
- **Least Privilege:** Mint a separate API key per AI client with only the scopes it needs (e.g. read-only `requests:read` for reporting agents).

---

## 📄 License
MIT © [Drop Spot Technologies LLC](https://godropspot.com)
