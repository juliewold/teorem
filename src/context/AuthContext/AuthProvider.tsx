import { useEffect, useState, type ReactNode } from "react";
import type { User } from "@supabase/supabase-js";

import { COURSE_CONTENT_EDITABLE } from "../../config/courseContentEditing";
import { supabase } from "../../lib/supabase";
import { getUserRole } from "../../services/account/profileService";
import { AuthContext } from "./AuthContext";
import type { UserRole } from "./types";

type AuthProviderProps = {
  children: ReactNode;
};

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<User | null>(null);
  const [role, setRole] = useState<UserRole | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;
    let version = 0;
    let currentUserId: string | null | undefined;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        const currentUser = session?.user ?? null;
        const requestVersion = ++version;
        clearTimeout(timer);
        setUser(currentUser);
        // Refreshing the same session must not unmount an open note editor.
        if (currentUserId !== (currentUser?.id ?? null)) {
          setRole(null);
          setIsLoading(Boolean(currentUser));
        }
        currentUserId = currentUser?.id ?? null;
        if (!currentUser) return;

        // Supabase holds its auth lock while notifying listeners. Query the
        // profile in a later task so token refresh cannot deadlock this client.
        timer = setTimeout(() => {
          const loadRole = async () => {
            // A session can outlive its account (a deleted or reset account). Such a session makes every write fail
            // with a foreign-key error, so it is ended here and the student is asked to sign in again.
            const { error: userError } = await supabase.auth.getUser();
            if (userError?.status === 403 && userError.code === "user_not_found") {
              await supabase.auth.signOut({ scope: "local" });
              return;
            }
            let nextRole: UserRole = "user";
            try {
              nextRole = await getUserRole(currentUser.id);
            } catch (error) {
              console.error("Kunne ikke hente brukerrolle:", error);
            }
            if (active && requestVersion === version) {
              setRole(nextRole);
              setIsLoading(false);
            }
          };
          void loadRole();
        }, 0);
      },
    );

    return () => {
      active = false;
      clearTimeout(timer);
      subscription.unsubscribe();
    };
  }, []);

  const signOut = async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error(error.message);
    }
  };

  const isAdmin = role === "admin";
  const canEditCourseContent = isAdmin && COURSE_CONTENT_EDITABLE;

  return (
    <AuthContext.Provider
      value={{
        user,
        role,
        isAdmin,
        canEditCourseContent,
        isLoading,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
