import { db, isFirebaseConfigured } from "./firebase";
import {
  doc,
  collection,
  onSnapshot,
  setDoc,
  deleteDoc,
  increment,
  query,
  orderBy,
  serverTimestamp,
  Timestamp,
} from "firebase/firestore";
import { TributeItem } from "@/data/memorialData";
import { PhotoSpread } from "@/components/YaadonKiKitaab";

/* ============================================================
   1. ESAL-E-SAWAB PRAYER COUNTER (REAL-TIME CLOUD SYNC)
   ============================================================ */
const PRAYERS_DOC = "memorial/prayers";
const PRAYERS_LOCAL_KEY = "walidain_memorial_prayers_v2";

export function subscribeCloudPrayers(callback: (counts: Record<string, number>) => void) {
  // If Firestore is available, use real-time onSnapshot listener
  if (db && isFirebaseConfigured) {
    try {
      const docRef = doc(db, "memorial", "prayers");
      const unsubscribe = onSnapshot(docRef, (snap) => {
        if (snap.exists()) {
          const data = snap.data() as Record<string, number>;
          callback(data);
          // Update local cache
          try {
            localStorage.setItem(PRAYERS_LOCAL_KEY, JSON.stringify(data));
          } catch {}
        } else {
          // Initialize doc if it doesn't exist
          callback({});
        }
      }, (err) => {
        console.warn("Firestore prayer listener error (using local cache):", err);
      });
      return unsubscribe;
    } catch (e) {
      console.warn("Firestore error:", e);
    }
  }

  // Fallback to local storage
  try {
    const saved = localStorage.getItem(PRAYERS_LOCAL_KEY);
    if (saved) {
      callback(JSON.parse(saved));
    } else {
      callback({});
    }
  } catch {}

  return () => {};
}

export async function incrementCloudPrayer(prayerId: string, currentCounts: Record<string, number>) {
  const nextCount = (currentCounts[prayerId] || 0) + 1;
  const updated = { ...currentCounts, [prayerId]: nextCount };

  // Always update local storage first for instant responsive UI
  try {
    localStorage.setItem(PRAYERS_LOCAL_KEY, JSON.stringify(updated));
  } catch {}

  // If cloud database is connected, atomically increment in Firestore
  if (db && isFirebaseConfigured) {
    try {
      const docRef = doc(db, "memorial", "prayers");
      await setDoc(docRef, { [prayerId]: increment(1) }, { merge: true });
    } catch (err) {
      console.warn("Cloud increment error:", err);
    }
  }

  return updated;
}

/* ============================================================
   2. TRIBUTES & CONDOLENCE GUESTBOOK (REAL-TIME CLOUD SYNC)
   ============================================================ */
const TRIBUTES_LOCAL_KEY = "walidain_memorial_tributes";

export function subscribeCloudTributes(callback: (tributes: TributeItem[]) => void) {
  if (db && isFirebaseConfigured) {
    try {
      const q = query(collection(db, "tributes"), orderBy("createdAt", "desc"));
      const unsubscribe = onSnapshot(q, (snapshot) => {
        const cloudTributes: TributeItem[] = snapshot.docs.map((docSnap) => {
          const d = docSnap.data();
          return {
            id: docSnap.id,
            name: d.name || "",
            relation: d.relation || "",
            date: d.date || "Recent",
            message: d.message || "",
            canDelete: true,
          };
        });
        callback(cloudTributes);
        try {
          localStorage.setItem(TRIBUTES_LOCAL_KEY, JSON.stringify(cloudTributes));
        } catch {}
      }, (err) => {
        console.warn("Firestore tributes listener error:", err);
      });
      return unsubscribe;
    } catch (e) {
      console.warn("Firestore tributes setup error:", e);
    }
  }

  // Fallback to local storage
  try {
    const saved = localStorage.getItem(TRIBUTES_LOCAL_KEY);
    if (saved) {
      callback(JSON.parse(saved));
    }
  } catch {}

  return () => {};
}

export async function addCloudTribute(tribute: TributeItem) {
  if (db && isFirebaseConfigured) {
    try {
      const colRef = collection(db, "tributes");
      await setDoc(doc(colRef, tribute.id), {
        name: tribute.name,
        relation: tribute.relation,
        message: tribute.message,
        date: tribute.date,
        createdAt: serverTimestamp(),
      });
    } catch (err) {
      console.warn("Cloud add tribute error:", err);
    }
  }
}

export async function deleteCloudTribute(id: string) {
  if (db && isFirebaseConfigured) {
    try {
      await deleteDoc(doc(db, "tributes", id));
    } catch (err) {
      console.warn("Cloud delete tribute error:", err);
    }
  }
}

/* ============================================================
   3. PHOTO ALBUM SPREADS (REAL-TIME CLOUD SYNC)
   ============================================================ */
const ALBUM_LOCAL_KEY = "walidain_album_spreads";

export function subscribeCloudAlbum(callback: (spreads: PhotoSpread[]) => void) {
  if (db && isFirebaseConfigured) {
    try {
      const docRef = doc(db, "memorial", "album");
      const unsubscribe = onSnapshot(docRef, (snap) => {
        if (snap.exists()) {
          const data = snap.data();
          if (Array.isArray(data.spreads) && data.spreads.length > 0) {
            callback(data.spreads);
            try {
              localStorage.setItem(ALBUM_LOCAL_KEY, JSON.stringify(data.spreads));
            } catch {}
          }
        }
      }, (err) => {
        console.warn("Firestore album listener error:", err);
      });
      return unsubscribe;
    } catch (e) {
      console.warn("Firestore album error:", e);
    }
  }

  // Fallback to local storage
  try {
    const saved = localStorage.getItem(ALBUM_LOCAL_KEY);
    if (saved) {
      callback(JSON.parse(saved));
    }
  } catch {}

  return () => {};
}

export async function saveCloudAlbum(spreads: PhotoSpread[]) {
  try {
    localStorage.setItem(ALBUM_LOCAL_KEY, JSON.stringify(spreads));
  } catch {}

  if (db && isFirebaseConfigured) {
    try {
      const docRef = doc(db, "memorial", "album");
      await setDoc(docRef, { spreads, updatedAt: serverTimestamp() }, { merge: true });
    } catch (err) {
      console.warn("Cloud album save error:", err);
    }
  }
}
