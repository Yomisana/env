# @yomisana/env

A Vite plugin for managing environment variables with type safety.

## Features

- Generate `.env.development` and `.env.production` from single config file
- Auto-generate TypeScript types (`src/env.d.ts`)
- Auto-update VSCode settings (readonly, search exclude)
- Support ternary syntax for dev/prod values

## Install

```bash
npm install @yomisana/env
# or
pnpm add @yomisana/env
```

## Usage

### 1. Create `env.config.js`

```javascript
const dev = process.env.NODE_ENV === 'development'

/** @type {import('./src/env').Env} */
export const env = {
  BETTER_AUTH_URL: dev ? 'http://localhost:3000' : 'https://your-domain.xyz',
  BETTER_AUTH_SECRET: dev ? 'dev-secret' : 'prod-secret',
  DATABASE_URL: dev ? 'postgresql://localhost:5432/dev' : 'postgresql://localhost:5432/prod',
}
```

### 2. Add to `vite.config.ts`

```typescript
import { defineConfig } from 'vite'
import env from '@yomisana/env'

export default defineConfig({
  plugins: [env()],
})
```

### 3. Use in code

```typescript
import.meta.env.VITE_YOUR_KEY
```

## Config Format

```javascript
const dev = process.env.NODE_ENV === 'development'

export const env = {
  // Use ternary for dev/prod values
  KEY: dev ? 'dev_value' : 'prod_value',
  
  // Or plain string for all modes
  KEY: 'common_value',
}
```

## Generated Files

- `.env.development` - Development variables
- `.env.production` - Production variables
- `src/env.d.ts` - TypeScript interface

## API

```typescript
import env from '@yomisana/env'

env({
  configFile: 'env.config.js',   // default
  outputFile: '.env',            // default
  watchFiles: false,            // watch for changes
  autoCreate: true,             // create default config
})
```

## VSCode Integration

The plugin automatically updates `.vscode/settings.json`:

- `files.readonlyInclude['**/src/env.d.ts']` - Make env.d.ts readonly
- `search.exclude['**/src/env.d.ts']` - Exclude from search
- `files.watcherExclude['**/src/env.d.ts']` - Exclude from watcher

## License

MIT