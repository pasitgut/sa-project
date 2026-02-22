import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut as firebaseSignOut,
  User,
  onAuthStateChanged,
} from "firebase/auth";
import { removeSession } from "../actions/auth";
import { auth } from "./firebase";

const provider = new GoogleAuthProvider();
provider.setCustomParameters({
  prompt: "select_account",
  hd: "kkumail.com",
});

export const signInWithGoogle = async (): Promise<{
  success: boolean;
  error?: string;
  user?: User;
}> => {
  try {
    const result = await signInWithPopup(auth, provider);
    const user = result.user;

    if (!user.email?.endsWith("@kkumail.com")) {
      await firebaseSignOut(auth);
      return {
        success: false,
        error: "กรุณาใช้อีเมล @kkumail.com เท่านั้น",
      };
    }

    return { success: true, user: user };
  } catch (error: unknown) {
    const err = error as { code?: string; message?: string };
    return {
      success: false,
      error: err.message || "เกิดข้อผิดพลาดในการเข้าสู่ระบบ",
    };
  }
};

export const signOut = async (): Promise<void> => {
  await firebaseSignOut(auth);
};

export const onAuthChange = async (callback: (user: User | null) => void) => {
  return onAuthStateChanged(auth, callback);
};
