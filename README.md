# @yomisana/env

A Vite plugin for managing environment variables with type safety.

## Features

- Generate `.env.development` and `.env.production` from single config file
- Auto-generate TypeScript types (`src/env.d.ts`)
- Support `_dev` / `_prod` suffix format
- Auto-update VSCode settings (readonly, search exclude)

## Install

```bash
npm install @yomisana/env
# or
pnpm add @yomisana/env
```

## Usage

### 1. Create `env.config.mjs`

```bash
KEY_dev=value_dev
KEY_prod=value_prod
# Or without suffix for all modes
KEY=value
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

```
# Format: KEY_dev, KEY_prod
# _dev = development only
# _prod = production only

BETTER_AUTH_URL_dev=http://localhost:3000
BETTER_AUTH_URL_prod=https://your-domain.xyz

DATABASE_URL_dev=postgresql://localhost:5432/dev
DATABASE_URL_prod=postgresql://localhost:5432/prod
```

## Generated Files

- `.env.development` - Development variables
- `.env.production` - Production variables
- `src/env.d.ts` - TypeScript interface

## API

```typescript
import env from '@yomisana/env'

env({
  configFile: 'env.config.mjs',   // default
  outputFile: '.env',            // default
  watchFiles: false,            // watch for changes
  autoCreate: true,           // create default config
})
```

## License

MIT