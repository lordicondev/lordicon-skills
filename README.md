<a href="https://lordicon.com/?utm_source=github&utm_medium=readme&utm_campaign=mcp&utm_content=repo-banner">
    <picture>
        <source media="(prefers-color-scheme: dark)" srcset="https://media.lordicon.com/upload/files/lordicon-mcp-banner-dark.gif">
        <img src="https://media.lordicon.com/upload/files/lordicon-mcp-banner-light.gif" width="100%" alt="Lordicon for AI agents: animated icons through the MCP server and the skill">
    </picture>
</a>

# Animated Icons for AI Agents | Lordicon Skills

Bring professionally animated icons to AI-generated websites, apps and user interfaces.

Ask your AI agent for animated [Lordicon](https://lordicon.com/) icons, and it puts them directly into your project: it finds the right icons, saves the files, installs the player and writes the code, with triggers and animation states that fit each interaction.

Powered by Agent Skills and the official Lordicon MCP server, it enables AI coding agents like Claude Code and Cursor to work with animated Lottie and static SVG icons.

Build more expressive interfaces with ready-to-use animations, interactive triggers and motion design best practices.


```
Add animated icons to the navigation and the contact form.
```

Two parts, used together:

- **The Lordicon MCP server**, `https://lordicon.com/mcp`: search, previews and downloads, with
  your Lordicon account.
- **The `lordicon` skill**: how to use the icons well - the workflow, the animation rules of
  the Lordicon team, the players for each stack. Without it the agent still gets the essential
  rules from the server.

## Install

### Claude Code

```sh
claude plugin marketplace add lordicondev/lordicon-skills
claude plugin install lordicon@lordicon
```

The plugin brings both parts. Then run `/mcp`, pick `lordicon`, choose Authenticate and sign in
with your Lordicon account.

### Claude (claude.ai, Desktop)

1. Customize > Connectors > Add > Add custom connector, with the URL `https://lordicon.com/mcp`.
   Then Connect, and sign in with your Lordicon account.
2. Download [lordicon-skill.zip](https://github.com/lordicondev/lordicon-skills/releases/latest/download/lordicon-skill.zip),
   add it under Customize > Skills and turn it on.

### VS Code

Command Palette > "MCP: Add Server" > HTTP > `https://lordicon.com/mcp`, or in your MCP
configuration:

```json
{ "servers": { "lordicon": { "type": "http", "url": "https://lordicon.com/mcp" } } }
```

Start the server and sign in with your Lordicon account.

### Cursor

In `~/.cursor/mcp.json`, or `.cursor/mcp.json` in a project:

```json
{
    "mcpServers": {
        "lordicon": {
            "url": "https://lordicon.com/mcp",
            "auth": { "CLIENT_ID": "lordicon-connector" }
        }
    }
}
```

Keep the `CLIENT_ID`: it is how Cursor signs in to Lordicon.

### Other agents

Connect `https://lordicon.com/mcp` (Streamable HTTP, OAuth 2.1 with PKCE). An agent that asks
for a client id can use `lordicon-connector`, a public client that redirects to a loopback
address. Give the agent the `skills/lordicon` folder as an
[Agent Skill](https://agentskills.io/) if it takes them.

## What you can ask

| You ask                                                     | You get                                                       |
| ----------------------------------------------------------- | ------------------------------------------------------------- |
| "Add animated icons to the navigation and the buttons."     | Icon files in the project, the player installed, the code.    |
| "Build a landing page for a travel app, with icons."        | A new page with icons chosen and wired for each section.      |
| "Show me Lordicon icons for notifications."                 | Matching icons with their states, and a preview sheet.        |
| "The cart icon as SVG, #ff5a36, bold."                      | A static SVG for an e-mail, a favicon or a slide.             |
| "Use the icons from my collection Wayfare."                 | The icons in the colours and stroke set on lordicon.com.      |
| "Save the icons you used here as a collection 'Dashboard'." | A collection on your Lordicon account.                        |
| "This page has many icons, make it load fast."              | Icons that load on first hover or in view, with still images. |

Plain conversation: no exact words needed. Searching, previews and downloads change nothing on
your account; the only thing the agent can change there is your collections.

## How it works

The agent picks the player for your project and saves the icons as files next to your code:
`public/icons/` (SvelteKit `static/icons/`, React Native `assets/icons/`). Your site loads
them from itself, not from Lordicon.

| Project                                     | Player                                                                           |
| ------------------------------------------- | -------------------------------------------------------------------------------- |
| HTML, Vue, Angular, Svelte and other stacks | [`@lordicon/element`](https://www.npmjs.com/package/@lordicon/element)           |
| React, Next.js                              | [`@lordicon/react`](https://www.npmjs.com/package/@lordicon/react)               |
| React Native, Expo                          | [`@lordicon/react-native`](https://www.npmjs.com/package/@lordicon/react-native) |

AI agents often remember the old Lordicon players (`lord-icon-element`, `cdn.lordicon.com`).
The server and the skill give them the current ones, so the code works with today's packages.

The server's tools:

| Tool              | What it does                                                                         |
| ----------------- | ------------------------------------------------------------------------------------ |
| `icons_search`    | Finds icons by phrase or number, with families, styles and states; optional preview. |
| `icon_download`   | Links to the files (JSON or SVG), the setup for your stack and the code per icon.    |
| `collections`     | Your collections and the ones shared with you, with each icon's look.                |
| `collection_save` | Creates a collection, renames it, adds and removes icons.                            |

## Where it works

The agent writes the icon files into your project, so it works best where it has both your
project and the internet: Claude Code, Cursor or VS Code on your computer.

Cloud sandboxes (Claude Code on the web, Claude with file creation) often let only a few hosts
through, such as package registries. When the agent cannot download from lordicon.com there, it
asks for the files inline instead: they come in the server's answer, packed, about 1 MB of icons
an answer. You can also allow `lordicon.com` in the environment's network settings (Claude Code
on the web: the environment's Network access, Allowed domains). Searching, previews and
collections need no download and work everywhere.

## Your account

- A free account finds every icon and downloads the free ones; PRO icons are marked, and the
  agent picks icons you can download. With PRO, all of them.
- An icon from a collection a PRO member shared with you downloads on a free account too.
- You need a confirmed e-mail address.
- Disconnect any time on lordicon.com: Account > Settings > Connected applications. You can also
  connect read-only, so the agent cannot save collections.

Limits per minute: 120 points on a free account, 300 with PRO (a search costs 1, an icon in a
download 1). A whole landing page takes about 20; when the limit is reached, the agent is told
how long to wait.

## Still images

For a still of an icon before it plays (faster loading, see the table above), the skill
renders it on your computer from the downloaded JSON, with the same player the page uses, so
it matches the first frame exactly. The agent runs it for you; by hand, from your project's
folder:

```sh
node path/to/lordicon/scripts/still.mjs public/icons/system-outline-193-bell.json
```

It writes `system-outline-193-bell.still.svg` beside the JSON. Node 20 or newer. Nothing is
added to your project: the player and jsdom come from the project or a cache folder,
`~/.cache/lordicon-still`.

## Contents

```
skills/lordicon/SKILL.md            the skill
skills/lordicon/references/         animation best practices, players, patterns for web controls
skills/lordicon/scripts/still.mjs   still images of icons
.claude-plugin/                     the Claude Code plugin and its marketplace
.mcp.json                           the MCP server, for the Claude plugin
.cursor-plugin/                     the Cursor plugin: the skill (add the MCP server by hand, above)
server.json                         the entry in the MCP Registry (com.lordicon/icons)
```

## Support

Questions and problems: [lordicon.com/contact](https://lordicon.com/contact). Your data:
[privacy policy](https://lordicon.com/privacy-policy).

## Development

- The rules in `SKILL.md` and the MCP server's own instructions are one list in two places:
  change them together.
- `SKILL.md` and the server's instructions name the current major versions of the players. On
  a new major version, update both; for details the skill already sends the agent to the
  installed package's `README.md` and `CHANGELOG.md`.
- The MCP server is set up once, in `.mcp.json`, for Claude. The Cursor plugin carries only
  the skill: Cursor needs `CLIENT_ID` (it has no client metadata documents), and Anthropic's
  plugin directory refused, from an organization that is not Verified, both a root `mcp.json`
  and `mcpServers` in `.cursor-plugin/plugin.json`. Cursor users add the server by hand
  (Cursor, above). Keep the server's URL the same everywhere (`.mcp.json`, `server.json`, this
  README) and the versions in `.claude-plugin/plugin.json` and `.cursor-plugin/plugin.json` the
  same.
- No large images in the repository: the plugin directory flags an image whose compressed
  bytes happen to read like a shell command. The README banners live on media.lordicon.com
  for that reason.
- The skill for claude.ai, `lordicon-skill.zip`, goes with each release. Build it from
  `skills/`: `zip -r lordicon-skill.zip lordicon` - the folder inside stays `lordicon`, the
  skill's name.

## License

[MIT](LICENSE)
