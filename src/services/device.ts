const DEVICE_ID_KEY = 'vocab_device_id';

const createId = (): string =>
  typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`;

// Anonymous id for this browser. Replaces the old Firebase login uid,
// so personal words and progress stay separate per device without an account.
export const getDeviceId = (): string => {
  let id = localStorage.getItem(DEVICE_ID_KEY);
  if (!id) {
    id = createId();
    localStorage.setItem(DEVICE_ID_KEY, id);
  }
  return id;
};
