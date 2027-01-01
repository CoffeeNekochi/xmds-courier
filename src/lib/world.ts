export type WorldTheme = 'memorial' | 'nocturnal';
export type EnvMode = 'offline' | 'tutu_ps';

export function parseEnvMode(raw: string | null | undefined): EnvMode {
  return raw === 'tutu_ps' ? 'tutu_ps' : 'offline';
}

/**
 * Resolve effective world theme according to BRAND.md §2.3:
 * - Default world is determined by route purpose (memorial vs nocturnal).
 * - Whenever ?env=tutu_ps is active, force `nocturnal` as a visual safety cue
 *   so players never confuse private server overrides with offline baseline data.
 */
export function resolveWorld(defaultWorld: WorldTheme, env: EnvMode): WorldTheme {
  if (env === 'tutu_ps') return 'nocturnal';
  return defaultWorld;
}
