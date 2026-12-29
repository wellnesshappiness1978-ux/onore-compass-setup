-- Invitation deadline (expires_at) now gates NEW redemptions only (redeem_invitation_code).
-- A user who redeemed in time keeps the grant after the deadline; is_active remains the manual stop.
CREATE OR REPLACE FUNCTION public.effective_membership_plan(p_user_id uuid)
 RETURNS text LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $function$
DECLARE r public.plan_memberships%ROWTYPE; listed boolean; invited boolean;
BEGIN
  SELECT * INTO r FROM public.plan_memberships WHERE user_id = p_user_id;
  IF r.debug_expires_at IS NOT NULL AND r.debug_expires_at > now() THEN RETURN coalesce(r.plan, 'free'); END IF;
  SELECT EXISTS (SELECT 1 FROM auth.users u JOIN public.vip_whitelists w ON lower(trim(w.email)) = lower(trim(u.email)) WHERE u.id = p_user_id AND u.email IS NOT NULL) INTO listed;
  IF listed THEN RETURN 'b2b-premium'; END IF;
  SELECT EXISTS (SELECT 1 FROM public.user_invitations i JOIN public.invitation_codes c ON c.id = i.code_id WHERE i.user_id = p_user_id AND c.is_active) INTO invited;
  IF invited THEN RETURN 'b2b-premium'; END IF;
  IF r.debug_expires_at IS NOT NULL THEN RETURN public.expire_stripe_membership_plan(r.debug_previous_plan, r.stripe_customer_id, r.stripe_valid_until); END IF;
  RETURN public.expire_stripe_membership_plan(r.plan, r.stripe_customer_id, r.stripe_valid_until);
END $function$;