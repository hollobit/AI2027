# AI 2027 Outlook MCP

**Add one address to the AI you already use and ask it about 1,239 forecasts on AI in 2027.** Each has a probability, evidence for and against, sources and a judging rule. Free, with nothing to install, no sign-in and no key.

The source text is Korean; your AI can answer in your language. [한국어](README.md) · as of 2027-01-02

[![Add to Claude](https://img.shields.io/badge/Add_to_Claude-000000?style=for-the-badge&logo=claude)](https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=AI%202027%20%EC%A0%84%EB%A7%9D&connectorUrl=https%3A%2F%2Fwjpiywycwydaemwfbfzx.supabase.co%2Ffunctions%2Fv1%2Fmcp) [![Add to Cursor](https://img.shields.io/badge/Add_to_Cursor-000000?style=for-the-badge&logo=cursor)](https://cursor.com/en/install-mcp?name=ai2027&config=eyJ1cmwiOiJodHRwczovL3dqcGl5d3ljd3lkYWVtd2ZiZnp4LnN1cGFiYXNlLmNvL2Z1bmN0aW9ucy92MS9tY3AifQ%3D%3D) [![Add to VS Code](https://img.shields.io/badge/Add_to_VS_Code-000000?style=for-the-badge)](https://insiders.vscode.dev/redirect/mcp/install?name=ai2027&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fwjpiywycwydaemwfbfzx.supabase.co%2Ffunctions%2Fv1%2Fmcp%22%7D)

```
https://wjpiywycwydaemwfbfzx.supabase.co/functions/v1/mcp
```

## Connect

- **Claude**: open [Add to Claude](https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=AI%202027%20%EC%A0%84%EB%A7%9D&connectorUrl=https%3A%2F%2Fwjpiywycwydaemwfbfzx.supabase.co%2Ffunctions%2Fv1%2Fmcp), check the address, press “Add”, then turn it on under “+” → “Connectors” in a chat. Free plans allow one custom connector; on Team and Enterprise an owner adds it first.
- **ChatGPT**: on the [plugins page](https://chatgpt.com/plugins) press plus → “Add custom MCP server”, paste the address, choose “No authentication”, then “Create as a plugin” and install it. The menu may be missing on some plans.
- **Cursor, VS Code**: use the buttons above.
- **Terminal tools**:

**Claude Code**

```bash
claude mcp add --scope user --transport http ai2027 https://wjpiywycwydaemwfbfzx.supabase.co/functions/v1/mcp
```

**Codex**

```bash
codex mcp add ai2027 --url https://wjpiywycwydaemwfbfzx.supabase.co/functions/v1/mcp
```

**Gemini CLI**

```bash
gemini mcp add --scope user --transport http ai2027 https://wjpiywycwydaemwfbfzx.supabase.co/functions/v1/mcp
```

- **Other apps** with remote MCP (Streamable HTTP). Some use `serverUrl` or `httpUrl` instead of `url`.

```json
{
  "mcpServers": {
    "ai2027": {
      "url": "https://wjpiywycwydaemwfbfzx.supabase.co/functions/v1/mcp"
    }
  }
}
```

## Try asking

- List the 2027 forecasts on jobs, most likely first
- What do you expect for Korean chip exports, and what speaks against it? Give sources
- Where do the report and the AI panel disagree most?
- If the AI bubble bursts, what happens to Korean chips and jobs? Explain the chain of cause and effect
- We make car parts. Analyse what the 2027 AI forecasts mean for us
- Write a one-page policy brief on AI and youth employment, with source links
- Which forecasts changed their probability recently?

## Tools (all read-only)

| Tool | What it does |
|---|---|
| `search_forecasts` | find forecasts by words, field or probability |
| `get_forecast` | evidence, counter-evidence, sources and judging rule, up to 10 at a time |
| `summarize_forecasts` | statistics for a field or topic |
| `compare_forecasts` | side-by-side table of 2 to 10 forecasts, with shared sources |
| `list_sources` | original source links by topic, field or organisation |
| `list_deadlines` | judging dates and where to check |
| `list_event_groups` | forecasts about the same event |
| `analysis_template` | steps for an impact analysis, counter-argument review, policy brief or signal calendar |
| `deep_context` | graph-based material for cause, effect and what-if questions (GraphRAG) |
| `find_links` | causes and effects of one forecast |
| `find_path` | how one thing leads to another |
| `simulate` | what-if estimates |
| `list_drivers` | the 40 drivers behind the forecasts |
| `check_answer` | check ids and probabilities in a drafted answer |
| `compare_with_panel` | where the report and the AI panel differ |
| `list_changes` | history of probability changes, with the recorded reason if any |
| `about` | what the data is, and its fields |

Four analysis templates (impact, challenge, brief, signals) are also offered as MCP prompts in apps that show them.

## Without connecting

Attach [forecasts.csv](https://hollobit.github.io/AI2027/mcp/forecasts.csv) to a chat, or use [forecasts.json](https://hollobit.github.io/AI2027/mcp/forecasts.json) and [links.json](https://hollobit.github.io/AI2027/mcp/links.json) in a program.

## Good to know

- Probabilities are the author's estimates, not facts or investment advice. Check important points on the page of the forecast number in the answer.
- The server never receives your whole conversation: only the search words, the question you want analysed in depth, and any draft your AI asks it to check. None of it is stored.
- What-if figures are model estimates from the relations between forecasts, not report probabilities. Access logs follow the host's (Supabase) policy.
- More than 600 calls a minute from one address are refused for a short while.
- Data licence: [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/).
