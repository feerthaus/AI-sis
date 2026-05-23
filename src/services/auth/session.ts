import { cache } from "react";

import { createClient } from "@/lib/supabase/server";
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

  const { data } = await supabase.from("users").select("*").eq("auth_user_id", user.id).single();

  return data;
});
