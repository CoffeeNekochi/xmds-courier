/**
 * Centralized community & no-login feedback configuration.
 *
 * SECURITY / ANTI-BOT RULE (TASKS.md M1-2):
 * Never store a raw LINE group invite link in public HTML or this Git repository
 * to prevent spam bots from raiding the player group. Use a no-login intake form
 * (Tally / Google Form) or manual approval flow instead.
 */
export const COMMUNITY_CONFIG = {
  legacyWixUrl: 'https://xmdstaiwan.wixsite.com/xmdstaiwan',
  /** Paste Google Form / Tally URL here when ready; null renders safe "籌備中" state. */
  errataFormUrl: null as string | null,
  /** Paste Google Form / Tally URL for LINE group manual screening when ready. */
  communityIntakeFormUrl: null as string | null,
  antiBotNotice:
    '為防止廣告機器人騷擾原玩家群友，本站不公開 LINE 群組直接邀請連結；入群聯絡與勘誤回報統一透過無登入審核表單進行。',
} as const;
