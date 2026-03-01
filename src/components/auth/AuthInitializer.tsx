"use client";

import { getFirebaseAuth } from "@/lib/firebase/firebase";
import { getUserProfile } from "@/lib/firebase/firestore";
import { useAuthStore } from "@/store/authStore";
import { onAuthStateChanged } from "firebase/auth";
import { useEffect } from "react";

export default function AuthInitializer({
  children,
}: {
  children: React.ReactNode;
}) {
  const { setUser, setProfile, setLoading } = useAuthStore();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(
      getFirebaseAuth()!,
      async (firebaseUser) => {
        console.log("Auth State changed");
        if (firebaseUser) {
          console.log("Have loggined");
          setUser(firebaseUser);
          const profile = await getUserProfile(firebaseUser.uid);
          console.log("Profile: ", profile);
          setProfile(profile);
        } else {
          console.log("Have not loggined");
          setUser(null);
          setProfile(null);
        }

        setLoading(false);
      },
    );
    return () => unsubscribe();
  }, []);

  return <>{children}</>;
}
