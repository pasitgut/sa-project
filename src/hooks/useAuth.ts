import { getFirebaseAuth, getGoogleProvider } from "@/lib/firebase/firebase";
import { createUserProfile, getUserProfile } from "@/lib/firebase/firestore";
import { useAuthStore } from "@/store/authStore";
import { signOut as firebaseSignOut, signInWithPopup } from "firebase/auth";

export function useAuth() {
  const {
    user,
    profile,
    loading,
    error,
    setUser,
    setProfile,
    setError,
    reset,
  } = useAuthStore();

  const refreshProfile = async () => {
    const currentUser = useAuthStore.getState().user;
    if (currentUser) {
      const p = await getUserProfile(currentUser.uid);
      setProfile(p);
    }
  };

  const signInWithGoogle = async () => {
    try {
      setError(null);
      const result = await signInWithPopup(
        getFirebaseAuth()!,
        getGoogleProvider()!,
      );
      const email = result.user.email || "";

      // Domain restriction
      if (!email.endsWith("@kkumail.com")) {
        await firebaseSignOut(getFirebaseAuth()!);
        reset();
        setError("กรุณาใช้อีเมล @kkumail.com เท่านั้น");
        return;
      }

      // Create user profile in Firestore (if not exists)
      await createUserProfile(result.user.uid, {
        email,
        displayName: result.user.displayName || "",
        photoURL: result.user.photoURL || "",
      });

      setUser(result.user);
      const p = await getUserProfile(result.user.uid);
      setProfile(p);
      console.log("Profile: ", p);
    } catch (err) {
      console.error("Sign-in error:", err);
      setError("เกิดข้อผิดพลาดในการเข้าสู่ระบบ");
    }
  };

  const signOut = async () => {
    await firebaseSignOut(getFirebaseAuth()!);
    reset();
  };

  return {
    user,
    profile,
    loading,
    error,
    signInWithGoogle,
    signOut,
    refreshProfile,
  };
}
