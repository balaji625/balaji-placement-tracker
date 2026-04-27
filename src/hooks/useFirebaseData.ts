import { useEffect, useState } from "react";
import { db, ref, onValue, set, userPath } from "@/lib/firebase";
import { useAuth } from "@/contexts/AuthContext";

export function useFirebaseData<T>(
  path: string,
  defaultValue: T
): [T, (val: T) => void, boolean] {
  const { user } = useAuth();
  const [value, setValue] = useState<T>(defaultValue);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setValue(defaultValue);
      setLoading(false);
      return;
    }
    const r = ref(db, userPath(user.uid, path));
    const unsub = onValue(r, (snap) => {
      const v = snap.val();
      setValue(v ?? defaultValue);
      setLoading(false);
    });
    return () => unsub();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [path, user?.uid]);

  const updateValue = (val: T) => {
    setValue(val);
    if (user) set(ref(db, userPath(user.uid, path)), val);
  };

  return [value, updateValue, loading];
}
