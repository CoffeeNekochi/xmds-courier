export type WorldTheme = 'memorial' | 'nocturnal';
export type EnvMode = 'offline' | 'coop';

export function parseEnvMode(raw: string | null | undefined): EnvMode {
  return raw === 'coop' || raw === 'tutu_ps' ? 'coop' : 'offline';
}

/**
 * Resolve effective world theme according to BRAND.md §2.3:
 * - Default world is determined by route purpose (memorial vs nocturnal).
 * - When coop overlay query (?env=coop or legacy ?env=tutu_ps) is active,
 *   switch to `nocturnal` as a visual safety cue separating baseline vs coop data.
 */
export function resolveWorld(defaultWorld: WorldTheme, env: EnvMode): WorldTheme {
  if (env === 'coop') return 'nocturnal';
  return defaultWorld;
}
