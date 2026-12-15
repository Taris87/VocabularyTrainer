import { collection, addDoc, query, where, getDocs } from 'firebase/firestore';
import { db } from '../config/firebase';
import { getDeviceId } from '../services/device';

type LearnedDifficulty = 'beginner' | 'intermediate' | 'advanced' | 'personal';

export interface LearnedVocabulary {
  id?: string;
  userId: string;
  vocabularyId: string;
  german: string;
  english: string;
  difficulty: LearnedDifficulty;
  learnedAt: string;
}

export const addLearnedVocabulary = async (vocabulary: {
  id: string;
  german: string;
  english: string;
  difficulty: LearnedDifficulty;
}): Promise<void> => {
  const userId = getDeviceId();
  const existing = await getDocs(
    query(
      collection(db, 'learnedVocabulary'),
      where('userId', '==', userId),
      where('vocabularyId', '==', vocabulary.id),
      where('difficulty', '==', vocabulary.difficulty)
    )
  );
  if (!existing.empty) return;

  const entry: LearnedVocabulary = {
    userId,
    vocabularyId: vocabulary.id,
    german: vocabulary.german,
    english: vocabulary.english,
    difficulty: vocabulary.difficulty,
    learnedAt: new Date().toISOString()
  };
  await addDoc(collection(db, 'learnedVocabulary'), entry);
};

export const getLearnedVocabulary = async (difficulty?: LearnedDifficulty): Promise<LearnedVocabulary[]> => {
  const snapshot = await getDocs(
    query(collection(db, 'learnedVocabulary'), where('userId', '==', getDeviceId()))
  );
  const all = snapshot.docs.map((d) => ({ ...(d.data() as LearnedVocabulary), id: d.id }));
  // filter on the client, so no composite Firestore index is needed
  return difficulty ? all.filter((w) => w.difficulty === difficulty) : all;
};
