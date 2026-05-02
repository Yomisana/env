import type { Plugin } from 'vite'

export interface EnvOptions {
  /** Config file name */
  configFile?: string
  /** Output file name prefix */
  outputFile?: string
  /** Watch config file changes */
  watchFiles?: boolean
  /** Auto create default config */
  autoCreate?: boolean
}

export interface EnvConfig {
  [key: string]: string | undefined
}

export type Mode = 'development' | 'production'

export interface GeneratedEnv {
  mode: Mode
  generatedAt: string
  values: EnvConfig
}

export { DEFAULT_ENV_TEMPLATE }

declare function envGenerator(options?: EnvOptions): Plugin

export default envGenerator