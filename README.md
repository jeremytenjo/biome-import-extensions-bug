# Biome useImportExtensions Bug Reproduction

This repository demonstrates a bug in Biome's `useImportExtensions` rule where it incorrectly flags external package imports as relative imports requiring file extensions.

## The Bug

The `useImportExtensions` rule with `forceJsExtensions: true` incorrectly flags external package imports (from npm packages) as relative imports that need `.js` extensions added.

## Expected Behavior

- ✅ **Package imports** (e.g., `import { useAsync } from 'react-use'`) should NOT require file extensions
- ✅ **Relative imports** (e.g., `import { something } from './file'`) SHOULD require `.js` extensions

## Current Behavior

- ❌ **Package imports** are incorrectly flagged: "Add a file extension for relative imports"
- ✅ **Relative imports** correctly require `.js` extensions

## Reproduction Steps

1. Clone this repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the linter:
   ```bash
   npm run lint
   ```
4. Observe the errors on lines 5-6 in `src/example.tsx`:
   ```
   import { useAsync } from 'react-use'  // ❌ Incorrectly flagged
   import { useState } from 'react'      // ❌ Incorrectly flagged
   ```

## Configuration

See `biome.json` for the Biome configuration with `useImportExtensions` enabled.

## Environment

- Biome: ^2.3.7
- Node.js: Latest LTS
- TypeScript/React project

## Expected Fix

The `useImportExtensions` rule should:
1. Only apply to relative imports (starting with `./` or `../`)
2. Ignore all package imports (imports that don't start with `.` or `/`)
3. Ignore Node.js built-in modules

## Related Issue

[Link to Biome issue once created]

## Files

- `src/example.tsx` - Demonstrates the bug with package imports
- `src/local-file.ts` - Local file for testing relative imports
- `biome.json` - Biome configuration with the problematic rule
- `package.json` - Dependencies
