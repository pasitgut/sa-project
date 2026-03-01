import { ExamResult, ScenarioResult, UserProfile } from "@/types";
import {
  collection,
  doc,
  getDoc,
  getDocs,
  serverTimestamp,
  setDoc,
  updateDoc,
} from "firebase/firestore";
import { db, getFirebaseDb } from "./firebase";

export async function getUserProfile(uid: string): Promise<UserProfile | null> {
  const docRef = doc(getFirebaseDb()!, "users", uid);
  const docSnap = await getDoc(docRef);
  if (docSnap.exists()) {
    return docSnap.data() as UserProfile;
  }
  return null;
}

export async function createUserProfile(
  uid: string,
  data: { email: string; displayName: string; photoURL: string },
): Promise<void> {
  const docRef = doc(getFirebaseDb()!, "users", uid);
  const existing = await getDoc(docRef);
  if (existing.exists()) return;

  await setDoc(docRef, {
    uid,
    email: data.email,
    displayName: data.displayName,
    photoURL: data.photoURL,
    year: null,
    preTestCompleted: false,
    preTestSetId: null,
    preTestScore: null,
    simulationCompleted: false,
    postTestCompleted: false,
    postTestScore: null,
    surveyCompleted: false,
    certificateUnlocked: false,
    certificatedAt: null,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
}

export async function updateUserYear(uid: string, year: number): Promise<void> {
  const docRef = doc(getFirebaseDb()!, "users", uid);
  await setDoc(docRef, { year, updatedAt: serverTimestamp() }, { merge: true });
}

export async function saveExamResult(
  uid: string,
  type: "pretest" | "posttest",
  result: ExamResult,
): Promise<void> {
  const docId = `${uid}_${type}`;
  const docRef = doc(getFirebaseDb()!, "examResults", docId);
  const existing = await getDoc(docRef);

  if (existing.exists()) return;

  await setDoc(docRef, {
    ...result,
    completedAt: serverTimestamp(),
  });

  const userRef = doc(getFirebaseDb()!, "users", uid);
  if (type === "pretest") {
    await setDoc(
      userRef,
      {
        preTestCompleted: true,
        preTestSetId: result.setId,
        preTestScore: result.score,
        updatedAt: serverTimestamp(),
      },
      { merge: true },
    );
  } else {
    await updateDoc(userRef, {
      postTestCompleted: true,
      postTestScore: result.score,
      updatedAt: serverTimestamp(),
    });
  }
}

export async function getExamResult(
  uid: string,
  type: "pretest" | "posttest",
): Promise<ExamResult | null> {
  const docId = `${uid}_${type}`;
  const docRef = doc(getFirebaseDb()!, "examResults", docId);
  const docSnap = await getDoc(docRef);
  if (docSnap.exists()) {
    return docSnap.data() as ExamResult;
  }

  return null;
}

export async function saveSimulationResult(
  uid: string,
  result: ScenarioResult,
): Promise<void> {
  const docRef = doc(getFirebaseDb()!, "simulationResults", uid);
  const existing = await getDoc(docRef);

  if (existing.exists()) return;

  await setDoc(docRef, {
    ...result,
    completedAt: serverTimestamp(),
  });

  const userRef = doc(getFirebaseDb()!, "users", uid);
  await setDoc(
    userRef,
    {
      simulationCompleted: true,
      updatedAt: serverTimestamp(),
    },
    { merge: true },
  );
}

export async function saveSurveyResult(
  uid: string,
  payload: {
    confidence: number[];
    satisfaction: number[];
    comment?: string;
  },
): Promise<void> {
  const docRef = doc(getFirebaseDb()!, "serveyResults", uid);

  const existing = await getDoc(docRef);

  if (existing.exists()) return;

  await setDoc(docRef, {
    ...payload,
    completedAt: serverTimestamp(),
  });

  const userRef = doc(getFirebaseDb()!, "users", uid);
  await setDoc(
    userRef,
    {
      surveyCompleted: true,
      certificateUnlocked: true,
      certificatedAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    },
    {
      merge: true,
    },
  );
}

// ===== Admin: Fetch All Data =====

export async function getAllUsers(): Promise<Record<string, unknown>[]> {
  const snapshot = await getDocs(collection(getFirebaseDb()!, "users"));
  return snapshot.docs.map((d) => ({ docId: d.id, ...d.data() }));
}

export async function getAllExamResults(): Promise<Record<string, unknown>[]> {
  const snapshot = await getDocs(collection(getFirebaseDb()!, "examResults"));
  return snapshot.docs.map((d) => ({ docId: d.id, ...d.data() }));
}

export async function getAllSimulationResults(): Promise<
  Record<string, unknown>[]
> {
  const snapshot = await getDocs(
    collection(getFirebaseDb()!, "simulationResults"),
  );
  return snapshot.docs.map((d) => ({ docId: d.id, ...d.data() }));
}

export async function getAllSurveyResults(): Promise<
  Record<string, unknown>[]
> {
  const snapshot = await getDocs(collection(getFirebaseDb()!, "serveyResults"));
  return snapshot.docs.map((d) => ({ docId: d.id, ...d.data() }));
}
