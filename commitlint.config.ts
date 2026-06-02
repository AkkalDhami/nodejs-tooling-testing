export default {
  /**
   * Extends the official Conventional Commits rule set.
   * https://www.conventionalcommits.org/
   */
  extends: ["@commitlint/config-conventional"],

  rules: {
    "type-enum": [
      2,
      "always",
      [
        "feat", // New features
        "fix", // Bug fixes
        "docs", // Documentation changes only
        "style", // Formatting, missing semicolons, etc (no logic change)
        "refactor", // Code restructuring without behavior change
        "test", // Adding or updating tests
        "chore", // Tooling, config, or maintenance tasks
        "ci", // CI/CD configuration changes
        "perf", // Performance improvements
        "build", // Build system or dependency changes
        "release", // Release-related commits
        "workflow", // GitHub Actions or workflow changes
        "security" // Security patches and fixes
      ]
    ],

    ignores: [(commit: string) => commit === ""],

    "body-max-length": [0, "always", 300],

    "header-max-length": [0, "always", 100]
  }
};
