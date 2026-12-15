import { create } from 'zustand';
import { User } from '../types';
import { getUser, setUser as setStorageUser, updateUserProgress } from '../services/storage';
import { updateStreak } from '../services/streakService';
import { loadUserProfile, saveUserProfile } from '../db/users';

// Local learner, no login. Progress is cached in localStorage and mirrored
// to Firestore under users/{deviceId}.
interface UserState {
  user: User;
  setUser: (user: User) => void;
  syncFromFirestore: () => Promise<void>;
  updateProgress: (update: Partial<User['progress']>) => void;
  checkAndUpdateStreak: () => void;
}

const persist = (user: User) => {
  setStorageUser(user);
  saveUserProfile(user).catch((error) => console.error('Could not save profile to Firestore:', error));
};

export const useUserStore = create<UserState>((set, get) => ({
  user: getUser(),
  setUser: (user) => {
    persist(user);
    set({ user });
  },
  syncFromFirestore: async () => {
    try {
      const remote = await loadUserProfile();
      if (remote) {
        const current = get().user;
        const merged: User = {
          ...current,
          ...remote,
          progress: { ...current.progress, ...remote.progress }
        };
        setStorageUser(merged);
        set({ user: merged });
      } else {
        persist(get().user);
      }
    } catch (error) {
      console.error('Could not load profile from Firestore:', error);
    }
  },
  updateProgress: (update) => {
    const updated = updateUserProgress(update);
    persist(updated);
    set({ user: updated });
  },
  checkAndUpdateStreak: () => {
    const currentUser = get().user;
    const updatedUser = updateStreak(currentUser);
    if (updatedUser !== currentUser) {
      persist(updatedUser);
      set({ user: updatedUser });
    }
  }
}));
