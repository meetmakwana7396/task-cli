# Task CLI

A lightweight Node.js command-line helper for tracking personal tasks. Tasks are stored in a local `tasks.json` file in whichever directory you run the CLI from, so you can keep separate task lists for different projects.

## Prerequisites

- Node.js 18+ (includes `npm`)

## Installation & Setup

```bash
# install dependencies
npm install

# compile the TypeScript source into dist/
npm run build
```

## Running the CLI

You can run the compiled script directly with `npm start`:

```bash
npm start -- add "Write documentation"
```

For repeated use, make it available globally with `npm link`:

```bash
npm link
# now you can call the binary anywhere
task-cli add "Write documentation"
```

> The first time you run the CLI in a directory it will create `tasks.json` automatically.

## Commands

| Command                      | Example                                   | Notes                                                                                         |
| ---------------------------- | ----------------------------------------- | --------------------------------------------------------------------------------------------- |
| `add <description> [status]` | `task-cli add "Ship feature" in-progress` | Adds a task. Status defaults to `todo`.                                                       |
| `list [status]`              | `task-cli list done`                      | Lists every task, or only those matching the optional status (`todo`, `in-progress`, `done`). |
| `update <id> <description>`  | `task-cli update 3 "Refine metrics"`      | Changes the description of an existing task.                                                  |
| `delete <id>`                | `task-cli delete 2`                       | Removes a task permanently.                                                                   |
| `mark-<status> <id>`         | `task-cli mark-done 4`                    | Quick helper to change status. Replace `<status>` with `todo`, `in-progress`, or `done`.      |

Each successful command prints a confirmation message. Errors (like unknown IDs) are reported with a ❌ icon and explanatory text.

## Development Scripts

| Script          | Description                                   |
| --------------- | --------------------------------------------- |
| `npm run build` | Compiles TypeScript sources into `dist/`.     |
| `npm start`     | Runs the compiled CLI (`node dist/index.js`). |

## Resetting your task list

To start fresh, delete the `tasks.json` file in the directory where you run the CLI. A new empty file will be created automatically the next time you execute any command.

Project page URL: https://roadmap.sh/projects/task-tracker
