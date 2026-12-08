# Developing this Pixi'VN extension

This repository is a reusable library that extends `@drincs/pixi-vn`. Keep the library generic:
do not add game-specific story content, character names, asset aliases, or UI conventions to `src/`.
Prefer small, reusable public APIs and export public symbols from the appropriate `index.ts` files.

## Tests

Use Vitest for behavior that can be checked without a real browser. Tests belong in `tests/` and
should cover new features and bug fixes whenever their behavior is observable in Vitest. Run the
suite with:

```bash
bun run test
```

The project also provides `bun run build`, `bun run lint`, and `bun run check` for build and code
quality checks. Keep tests focused on the library behavior rather than the example application.
