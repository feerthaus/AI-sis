import { cache } from "react";

import { createClient } from "@/lib/supabase/server";
import { toTenantContext, type TenantContext } from "@/modules/auth";
import type { UserProfile } from "@/types/database";

export const getCurrentUser = cache(async () => {
  const supabase = await createClient();

  if (!supabase) {
    return null;
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  return user;
});

export const getCurrentProfile = cache(async (): Promise<UserProfile | null> => {
  const supabase = await createClient();
  const user = await getCurrentUser();

  if (!supabase || !user) {
    return null;
  }

  const { data } = await supabase
    .from("users")
    .select("*")
    .eq("auth_user_id", user.id)
    .is("deleted_at", null)
    .order("created_at", { ascending: true })
    .limit(1)
    .maybeSingle();

  return data;
});

export const getCurrentProfiles = cache(async (): Promise<UserProfile[]> => {
  const supabase = await createClient();
  const user = await getCurrentUser();

  if (!supabase || !user) {
    return [];
  }

  const { data } = await supabase
    .from("users")
    .select("*")
    .eq("auth_user_id", user.id)
    .is("deleted_at", null)
    .order("created_at", { ascending: true });

  return data ?? [];
});

export const getTenantContext = cache(async (): Promise<TenantContext | null> => {
  const profile = await getCurrentProfile();

  return profile ? toTenantContext(profile) : null;
});
