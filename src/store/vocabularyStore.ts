import { create } from 'zustand';
import { Vocabulary } from '../types';
import { loadVocabulary } from '../db/vocabulary';
import {
  addPrivateVocabulary,
  deletePrivateVocabulary,
  updatePrivateVocabulary
} from '../db/privateVocabulary';

type Difficulty = 'beginner' | 'intermediate' | 'advanced' | 'personal';

interface VocabularyStore {
  vocabulary: Vocabulary[];
  loading: boolean;
  error: string | null;
  selectedDifficulty: Difficulty;
  setSelectedDifficulty: (difficulty: Difficulty) => void;
  fetchVocabulary: () => Promise<void>;
  addVocabulary: (newWord: Omit<Vocabulary, 'id'>) => Promise<void>;
  deleteVocabulary: (id: string) => Promise<void>;
  updateVocabulary: (id: string, updates: Partial<Vocabulary>) => Promise<void>;
}

const ensurePersonal = (difficulty: Difficulty) => {
  if (difficulty !== 'personal') {
    throw new Error('Only personal vocabulary can be changed');
  }
};

export const useVocabularyStore = create<VocabularyStore>((set, get) => ({
  vocabulary: [],
  loading: false,
  error: null,
  selectedDifficulty: 'beginner',

  // Components react to selectedDifficulty and call fetchVocabulary themselves
  setSelectedDifficulty: (difficulty) => {
    set({ selectedDifficulty: difficulty });
  },

  fetchVocabulary: async () => {
    set({ loading: true, error: null });
    try {
      const vocabData = await loadVocabulary(get().selectedDifficulty);
      set({ vocabulary: vocabData });
    } catch (error) {
      set({ error: 'Failed to fetch vocabulary' });
      console.error('Error fetching vocabulary:', error);
    } finally {
      set({ loading: false });
    }
  },

  addVocabulary: async (newWord) => {
    try {
      ensurePersonal(get().selectedDifficulty);
      await addPrivateVocabulary(newWord);
      await get().fetchVocabulary();
    } catch (error) {
      set({ error: 'Failed to add vocabulary' });
      console.error('Error adding vocabulary:', error);
    }
  },

  deleteVocabulary: async (id) => {
    try {
      ensurePersonal(get().selectedDifficulty);
      await deletePrivateVocabulary(id);
      await get().fetchVocabulary();
    } catch (error) {
      set({ error: 'Failed to delete vocabulary' });
      console.error('Error deleting vocabulary:', error);
    }
  },

  updateVocabulary: async (id, updates) => {
    try {
      ensurePersonal(get().selectedDifficulty);
      await updatePrivateVocabulary(id, updates);
      await get().fetchVocabulary();
    } catch (error) {
      set({ error: 'Failed to update vocabulary' });
      console.error('Error updating vocabulary:', error);
    }
  }
}));
