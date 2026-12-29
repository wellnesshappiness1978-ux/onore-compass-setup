import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { invitationMessages, normalizeInvitationCode, toInvitationResult } from './invitation-code';
describe('invitation code', () => {
  it('trims and ignores case', () => expect(normalizeInvitationCode('  agolmen2026vip ')).toBe('AGOLMEN2026VIP'));
  it('maps unknown server results to error', () => { expect(toInvitationResult('full')).toBe('full'); expect(toInvitationResult('x')).toBe('error'); });
  it('states no fixed head-count because each platform has its own cap', () => expect(invitationMessages.full).not.toMatch(/\d+名/));
  it('keeps the deadline and per-platform cap on new redemptions', () => {
    const redeem = readFileSync('drizzle/migrations/0033_invitation_codes.sql', 'utf8').split('FUNCTION public.redeem_invitation_code')[1]?.split('FUNCTION public.effective_membership_plan')[0] ?? '';
    expect(redeem).toContain("c.expires_at <= now()) THEN RETURN 'invalid'");
    expect(redeem).toContain("c.current_uses_ios >= c.max_uses_ios THEN RETURN 'full'");
    expect(redeem).toContain("c.current_uses_android >= c.max_uses_android THEN RETURN 'full'");
  });
  it('keeps an applied invitation after the redemption deadline', () => {
    const plan = readFileSync('drizzle/migrations/0035_invitation_grant_survives_deadline.sql', 'utf8');
    const invited = plan.split('INTO invited')[0]?.split('user_invitations')[1] ?? '';
    expect(invited).toContain('i.user_id = p_user_id AND c.is_active');
    expect(invited).not.toContain('expires_at');
  });
});
