import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from '../config/firebase';
import { User } from '../types';
import { getDeviceId } from '../services/device';

export const defaultUser: User = {
  name: 'Lernender',
  progress: {
    level: 'beginner',
    score: 0,
    wordsLearned: 0,
    learningStreak: 0,
    longestStreak: 0,
    quizAccuracy: 0
  }
};

// Profile document for this device: users/{deviceId}
export const loadUserProfile = async (): Promise<User | null> => {
  const snap = await getDoc(doc(db, 'users', getDeviceId()));
  return snap.exists() ? (snap.data() as User) : null;
};

export const saveUserProfile = async (user: User): Promise<void> => {
  await setDoc(doc(db, 'users', getDeviceId()), user, { merge: true });
};
