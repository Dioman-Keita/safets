# Getting Started

## Installation

SafeTS works with npm, pnpm, and Bun projects. Install the scoped package as a dev dependency, then run the `safets` binary with your package manager.

<PackageManagerTabs mode="install" />

If TypeScript 4.9–6.x is already installed in your project, you can omit `typescript@6` from the install command. TypeScript 7 is not supported yet: it ships a native compiler without the JavaScript compiler API SafeTS relies on, and SafeTS exits with an error when it finds it.

## Your first scan

Run `doctor` to scan your project:

<PackageManagerTabs mode="doctor" />

SafeTS will find your `tsconfig.json`, build a type-checked program, and report potential runtime crashes:

```text
SafeTS Runtime Safety Report
--------------------------------------------
3 potential crashes

  src/services/auth.ts

   HIGH  Line 12:10  Unsafe property access
    user.profile.email
    type: { email: string } | undefined

    Crash simulation:
      -> user.profile -> { email: string } | undefined
      -> user.profile may be undefined at runtime
      -> user.profile.email -> Cannot read properties of undefined

   HIGH  Line 34:5  Unprotected JSON.parse
    JSON.parse(content)
    type: unknown

    Crash simulation:
      -> JSON.parse(input) - throws SyntaxError if input is malformed
      -> Unhandled exception -> process crash
```

## Fix suggestions

<PackageManagerTabs mode="fix" />

SafeTS is **read-only**. It never touches your source files. Fix suggestions are printed to stdout for you to apply manually.

## Debt overview

<PackageManagerTabs mode="debt" />

Groups findings by category:

```text
Unprotected JSON.parse          12
Non-null assertion on nullable  34
Unsafe property access           8
--------------------------------------------
Total                           54
```

## Baseline for CI

Use a baseline when you want CI to block only new findings instead of all existing debt.

<PackageManagerTabs mode="baseline" />

## Next steps

- [The 9 Patterns](/guide/patterns) - understand what SafeTS detects
- [Baseline & CI](/guide/baseline) - set up CI integration
- [CLI Reference](/guide/cli) - all available commands and flags
