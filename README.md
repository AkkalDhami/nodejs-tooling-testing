# Node.js Tooling & Testing

A minimal Node.js, Express, and TypeScript template pre-configured with modern linting, formatting, and git workflow tooling.

## 🚀 Tooling Stack

- **TypeScript** - Strongly typed programming language.
- **ESLint** - Code linting and style enforcement.
- **Prettier** - Opinionated code formatting.
- **Husky & lint-staged** - Pre-commit hooks to lint/format only modified files before commit.
- **Commitlint** - Enforces conventional commit messages.

## 🛠️ Scripts

All scripts can be run using your package manager of choice (e.g., `npm`, `pnpm`, `bun`):

| Script | Command | Description |
| :--- | :--- | :--- |
| **Lint Check** | `npm run lint:check` | Run ESLint check across the repository |
| **Lint Fix** | `npm run lint:fix` | Automatically fix fixable ESLint errors |
| **Format Check** | `npm run format:check` | Check file formatting with Prettier |
| **Format Fix** | `npm run format:fix` | Format code with Prettier |

## 📦 Getting Started

1. **Install Dependencies**:
   ```bash
   npm install # or bun install / pnpm install
   ```

2. **Prepare Husky git hooks**:
   ```bash
   npm run prepare
   ```
