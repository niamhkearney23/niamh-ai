-- Trigger functions run from their triggers only. Nobody needs to call them
-- directly, so take them off the public API.
revoke execute on function public.handle_new_user() from public, anon, authenticated;
revoke execute on function public.posts_before_update() from public, anon, authenticated;
