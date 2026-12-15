import { collection, addDoc, deleteDoc, doc, getDocs, query, where, updateDoc, writeBatch } from 'firebase/firestore';
import { db } from '../config/firebase';
import { Vocabulary } from '../types';
import { getDeviceId } from '../services/device';

// Personal words live in Firestore (collection "privateVocabulary"),
// tagged with this browser's device id instead of a login uid.
const ownWordsQuery = () =>
  query(collection(db, 'privateVocabulary'), where('userId', '==', getDeviceId()));

export const getPrivateVocabulary = async (): Promise<Vocabulary[]> => {
  const snapshot = await getDocs(ownWordsQuery());
  return snapshot.docs.map((d) => ({ ...(d.data() as Omit<Vocabulary, 'id'>), id: d.id }));
};

export const addPrivateVocabulary = async (word: Omit<Vocabulary, 'id'>): Promise<Vocabulary> => {
  const now = new Date().toISOString();
  const data = { ...word, isCustom: true, createdAt: now, lastModified: now };
  const ref = await addDoc(collection(db, 'privateVocabulary'), { ...data, userId: getDeviceId() });
  return { ...data, id: ref.id };
};

export const updatePrivateVocabulary = async (
  vocabularyId: string,
  updates: Partial<Vocabulary>
): Promise<void> => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { id, ...rest } = updates;
  await updateDoc(doc(db, 'privateVocabulary', vocabularyId), {
    ...rest,
    lastModified: new Date().toISOString()
  });
};

export const deletePrivateVocabulary = async (vocabularyId: string): Promise<void> => {
  await deleteDoc(doc(db, 'privateVocabulary', vocabularyId));
};

export const deleteAllPrivateVocabulary = async (): Promise<void> => {
  const snapshot = await getDocs(ownWordsQuery());
  const batch = writeBatch(db);
  snapshot.forEach((d) => batch.delete(d.ref));
  await batch.commit();
};

export const getPrivateVocabularyByCategory = async (category: string): Promise<Vocabulary[]> =>
  (await getPrivateVocabulary()).filter((w) => w.category === category);
