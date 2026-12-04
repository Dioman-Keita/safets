import ts from "typescript";

/**
 * SafeTS needs the JavaScript TypeScript compiler API (`createProgram`,
 * `TypeChecker`, `createScanner`, ...). TypeScript 7+ ships the native
 * compiler, whose `typescript` package no longer exposes that API, so
 * analysis would silently fall back to finding nothing. Returns a
 * user-facing error when the installed TypeScript cannot be used.
 */
export function getTypeScriptSupportError(): string | null {
  const api = ts as Partial<typeof ts> | undefined;
  if (
    typeof api?.createProgram === "function" &&
    typeof api.createScanner === "function" &&
    typeof api.SyntaxKind === "object"
  ) {
    return null;
  }

  const version = typeof api?.version === "string" ? api.version : "unknown";
  return (
    `TypeScript ${version} does not expose the compiler API SafeTS needs ` +
    "(TypeScript 7+ ships a native compiler without it). " +
    "Install TypeScript 6 or earlier: npm install --save-dev typescript@6"
  );
}
