![Quack Format icon](assets/format.png)

# Quack Format

Format the draft in your editor. Use a package’s own formatter when it has one, prefer dprint otherwise, and decide which file types to format on save.

![A TypeScript draft formatted with dprint and format on save enabled for .ts](assets/format-draft-2x.png)

## Install

**In development.** Use a local build of [Quack](https://github.com/QuackEditor/quack) with extension API 2 and its matching `quack-ext`. The extension runs in local projects.

1. Clone the repository with `git clone https://github.com/QuackEditor/quack-ext-format.git`.
2. Open a project in Quack. In the command palette (`Ctrl+Shift+P`), choose **Extensions: Load Folder** and select `quack-ext-format`.
3. Search for **Quack Format** in the palette. Review the permissions the first time you run a command in this project.

After the directory release, search **Settings → Extensions** for **Quack Format** (`quack.format`) and choose **Install**.

## Try dprint

Install [dprint](https://dprint.dev/) and enable its TypeScript plugin with `dprint init` in a scratch project. For projects without a local configuration, set up dprint’s global configuration with `dprint init --global`. Save the following as `cart.ts` and open it in Quack.

```ts
export function total(price:number,quantity:number){return price*quantity}
```

1. Press **Alt+Shift+F**. Check the spaces around the parameters and multiplication. The tab now has unsaved changes.
2. Undo once to get the original line back.
3. Run **Toggle Format on Save for This File Type**. Make an edit and save. Future saves of `.ts` files in this project use the same setting. Toggle again to disable it.

## Commands

| Command | Suggested keys | What changes |
| --- | --- | --- |
| Format Document | `Alt+Shift+F` | The current draft in one undo step. Multiple carets move with the edits. |
| Format Selection | `Ctrl+Alt+K` then `F` | One selected block. Quack rejects changes outside it. |
| Toggle Format on Save for This File Type | Palette | Save and Save All for this suffix in this project. Off by default. |

Shortcuts apply when the keys are free. Change them in Settings.

## Choosing a formatter

Install the tools you use. Quack starts in the file’s folder and checks each parent for applicable settings. A nested `.prettierrc` wins over a workspace `dprint.json`. If both are beside the file, dprint wins. A configured formatter that fails will report the problem, so a save cannot silently switch style.

| Tool | Typical files | What to set up |
| --- | --- | --- |
| [dprint](https://dprint.dev/config/) | TypeScript, JavaScript, JSON, Markdown, TOML, CSS, HTML, YAML, Vue, Svelte | Enable the plugins you need. Quack passes the absolute filename for include and exclude rules. |
| [Prettier](https://prettier.io/) | JS, TS, CSS, JSON, Markdown, HTML, GraphQL | A Prettier config or the `prettier` key in `package.json` |
| [Biome](https://biomejs.dev/) | JS, TS, JSON, CSS, GraphQL | `biome.json` or `biome.jsonc` |
| gofmt | Go | Go toolchain |
| Ruff | Python and stubs | `ruff` on PATH |
| rustfmt | Rust | Rust’s `rustfmt` component |
| clang-format | C, C++, Objective-C, CUDA, Java, Protobuf | `clang-format` on PATH |

The full suffix and configuration lists are in [quack.json](quack.json). Without a matching configuration Quack tries installed tools in declaration order. The first three tools can come from the project’s `node_modules/.bin`. No packages are installed by the extension.

## Permissions and limits

The extension declares **formatters**. Quack starts them with your user permissions. Only approve trusted projects, executables and plugins. The editor sends the current text over stdin and reads formatted text from stdout. The extension requests no document, project, network or account access.

- Manual commands leave the disk alone. They time out after ten seconds. Input and output are limited to 1 MiB.
- Save and Save All share a four-second formatting budget. If formatting fails or times out, Quack warns and saves the original snapshot. A disk error or external change still fails the save.
- Keep typing while saving and Quack discards stale formatting, writes the requested version and leaves new edits dirty. Git staging saves the reviewed text without invoking a formatter.
- gofmt accepts fragments. Prettier, Ruff and clang-format use ranges. dprint, Biome and rustfmt are document-only here. The tested dprint 0.55.2 CLI has no stdin range option, and TypeScript plugin 0.95.8 lacks range support. If a tool cannot isolate the range, the draft stays untouched.

## Troubleshooting

**No changes?** Check exclusions and plugin coverage. From the file’s folder, try `dprint fmt --stdin "$PWD/cart.ts" < cart.ts`. An excluded file may be returned unchanged.

**Tool missing?** Check the PATH visible to Quack and the project’s local dependencies. For dprint, check that a project or global config enables the relevant plugin. For selection errors, select a complete syntactic block or use Format Document.

## Develop

From this checkout, with Bun and Quack’s `quack-ext` on your PATH, run the following commands.

```sh
bun install --frozen-lockfile
quack-ext types .
quack-ext check . --json
quack-ext test . --json
```

Check that `types` says `passed`. Use **Extensions: Reload** after changing the manifest or source. The tests use Quack’s fake editor. Repeat the walkthrough above in a scratch project to check the actual tools and UI.

Created from [QuackEditor/quack-ext-template](https://github.com/QuackEditor/quack-ext-template). [MIT license](LICENSE).
