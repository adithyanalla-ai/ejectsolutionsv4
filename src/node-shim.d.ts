// Minimal ambient declarations so `tsc` works without @types/node (the project has no dependencies).
declare module 'node:fs' {
  export function readFileSync(path: string, enc: 'utf8'): string;
  export function readFileSync(path: string): Uint8Array;
  export function writeFileSync(path: string, data: string | Uint8Array): void;
  export function mkdirSync(path: string, opts?: { recursive?: boolean }): void;
  export function rmSync(path: string, opts?: { recursive?: boolean; force?: boolean }): void;
  export function cpSync(src: string, dest: string, opts?: { recursive?: boolean }): void;
  export function existsSync(path: string): boolean;
  export function readdirSync(path: string, opts?: { recursive?: boolean }): string[];
  export function statSync(path: string): { isDirectory(): boolean; size: number };
}
declare module 'node:zlib' {
  export function gzipSync(b: Uint8Array | string): { length: number };
}
declare module 'node:path' {
  export function join(...p: string[]): string;
  export function dirname(p: string): string;
  export function resolve(...p: string[]): string;
}
declare module 'node:url' {
  export function fileURLToPath(u: string | URL): string;
}
declare module 'node:test' {
  export function test(name: string, fn: () => void | Promise<void>): void;
  export default test;
}
declare module 'node:assert/strict' {
  const assert: {
    (v: unknown, msg?: string): void;
    ok(v: unknown, msg?: string): void;
    equal(a: unknown, b: unknown, msg?: string): void;
    deepEqual(a: unknown, b: unknown, msg?: string): void;
    match(s: string, r: RegExp, msg?: string): void;
    doesNotMatch(s: string, r: RegExp, msg?: string): void;
    fail(msg?: string): never;
  };
  export default assert;
}
declare const process: { env: Record<string, string | undefined>; argv: string[]; exit(c?: number): never };
interface ImportMeta { url: string }
