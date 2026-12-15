import { User } from '../types';
import { defaultUser } from '../db/users';

const USER_KEY = 'vocab_user';

// The learner profile is cached locally so the app renders instantly;
// the store mirrors every change to Firestore (users/{deviceId}).
export const getUser = (): User => {
  try {
    const raw = localStorage.getItem(USER_KEY);
    if (raw) {
      const stored = JSON.parse(raw) as Partial<User>;
      return {
        ...defaultUser,
        ...stored,
        progress: { ...defaultUser.progress, ...stored.progress }
      };
    }
  } catch {
    // ignore broken cache and start fresh
  }
  const user: User = { ...defaultUser, createdAt: new Date().toISOString() };
  setUser(user);
  return user;
};

export const setUser = (user: User): void => {
  localStorage.setItem(USER_KEY, JSON.stringify(user));
};

export const updateUserProgress = (update: Partial<User['progress']>): User => {
  const user = getUser();
  const updatedUser: User = { ...user, progress: { ...user.progress, ...update } };
  setUser(updatedUser);
  return updatedUser;
};
