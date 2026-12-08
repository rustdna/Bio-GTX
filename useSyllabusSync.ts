import { useCallback, useEffect, useRef, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import { auth, db, googleProvider, handleFirestoreError, OperationType } from '../firebase';
import {
  ConfidenceLevel,
  MeTrackChoice,
  UnitNoteRecord,
  UserProgressState,
} from '../types/syllabus';
import { SYLLABUS_SEMESTERS } from '../data/syllabusData';
import {
  expandLegacyUnitProgress,
  isValidConfidence,
  isValidEntityId,
  isValidMeTrack,
  MAX_PRACTICAL_IDS,
  MAX_UNIT_IDS,
  mergeUniqueIds,
  sanitizeIdList,
  sanitizeNoteText,
} from '../utils/syllabusMetrics';

const STORAGE_PROGRESS_KEY = 'snu_biotech_progress_v1';
const STORAGE_NOTES_KEY = 'snu_biotech_notes_v1';

export type SyncStatus = 'local' | 'syncing' | 'synced' | 'error';

function loadLocalProgress(): UserProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_PROGRESS_KEY);
    if (!raw) {
      return {
        completedUnitIds: [],
        completedPracticalIds: [],
        selectedMePath: 'research_plus_electives',
      };
    }
    const parsed = JSON.parse(raw);
    return {
      completedUnitIds: expandLegacyUnitProgress(
        sanitizeIdList(parsed?.completedUnitIds, MAX_UNIT_IDS),
        SYLLABUS_SEMESTERS
      ),
      completedPracticalIds: sanitizeIdList(parsed?.completedPracticalIds, MAX_PRACTICAL_IDS),
      selectedMePath: isValidMeTrack(parsed?.selectedMePath)
        ? parsed.selectedMePath
        : 'research_plus_electives',
      updatedAt: typeof parsed?.updatedAt === 'string' ? parsed.updatedAt : undefined,
    };
  } catch {
    return {
      completedUnitIds: [],
      completedPracticalIds: [],
      selectedMePath: 'research_plus_electives',
    };
  }
}

function saveLocalProgress(progress: UserProgressState) {
  try {
    localStorage.setItem(
      STORAGE_PROGRESS_KEY,
      JSON.stringify({
        ...progress,
        updatedAt: new Date().toISOString(),
      })
    );
  } catch {
    // Ignore storage quota errors
  }
}

function loadLocalNotes(): Record<string, UnitNoteRecord> {
  try {
    const raw = localStorage.getItem(STORAGE_NOTES_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return {};
    const clean: Record<string, UnitNoteRecord> = {};
    for (const [key, val] of Object.entries(parsed)) {
      if (isValidEntityId(key, 64) && val && typeof val === 'object') {
        const rec = val as Partial<UnitNoteRecord>;
        clean[key] = {
          unitId: key,
          note: sanitizeNoteText(rec.note),
          confidence: isValidConfidence(rec.confidence) ? rec.confidence : 'unstarted',
          updatedAt: typeof rec.updatedAt === 'string' ? rec.updatedAt : undefined,
        };
      }
    }
    return clean;
  } catch {
    return {};
  }
}

function saveLocalNotes(notes: Record<string, UnitNoteRecord>) {
  try {
    localStorage.setItem(STORAGE_NOTES_KEY, JSON.stringify(notes));
  } catch {
    // Ignore storage quota errors
  }
}

export function useSyllabusSync() {
  const [progress, setProgress] = useState<UserProgressState>(() => loadLocalProgress());
  const [notes, setNotes] = useState<Record<string, UnitNoteRecord>>(() => loadLocalNotes());
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [syncStatus, setSyncStatus] = useState<SyncStatus>('local');
  const [authError, setAuthError] = useState<string | null>(null);
  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(null);

  const progressRef = useRef(progress);
  progressRef.current = progress;

  const cloudNotesExistRef = useRef<Set<string>>(new Set());
  const pendingWriteTimerRef = useRef<number | null>(null);
  const hasEnsuredUserDocRef = useRef<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setAuthReady(true);
      if (!firebaseUser) {
        setSyncStatus('local');
        hasEnsuredUserDocRef.current = null;
        cloudNotesExistRef.current.clear();
      }
    });
    return unsubscribe;
  }, []);

  // Initialize user progress doc and attach real-time listeners when authenticated
  useEffect(() => {
    if (!authReady || !user) return;
    const uid = user.uid;
    if (!isValidEntityId(uid)) return;

    let cancelled = false;
    const userDocPath = `users/${uid}`;
    const userDocRef = doc(db, 'users', uid);

    async function bootstrapAndSync() {
      setSyncStatus('syncing');
      try {
        const snap = await getDoc(userDocRef);
        if (cancelled) return;

        const currentLocal = progressRef.current;

        if (!snap.exists()) {
          const initialPayload: Record<string, unknown> = {
            uid,
            completedUnitIds: sanitizeIdList(currentLocal.completedUnitIds, MAX_UNIT_IDS),
            completedPracticalIds: sanitizeIdList(
              currentLocal.completedPracticalIds,
              MAX_PRACTICAL_IDS
            ),
            selectedMePath: currentLocal.selectedMePath,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          };
          if (user?.email) initialPayload.email = user.email.slice(0, 320);
          if (user?.displayName) initialPayload.displayName = user.displayName.slice(0, 120);

          await setDoc(userDocRef, initialPayload);
          hasEnsuredUserDocRef.current = uid;
        } else {
          hasEnsuredUserDocRef.current = uid;
          const remoteData = snap.data();
          const remoteUnits = expandLegacyUnitProgress(
            sanitizeIdList(remoteData.completedUnitIds, MAX_UNIT_IDS),
            SYLLABUS_SEMESTERS
          );
          const remotePracticals = sanitizeIdList(
            remoteData.completedPracticalIds,
            MAX_PRACTICAL_IDS
          );
          const remoteMe = isValidMeTrack(remoteData.selectedMePath)
            ? remoteData.selectedMePath
            : 'research_plus_electives';

          const mergedUnits = expandLegacyUnitProgress(
            mergeUniqueIds(currentLocal.completedUnitIds, remoteUnits, MAX_UNIT_IDS),
            SYLLABUS_SEMESTERS
          );
          const mergedPracticals = mergeUniqueIds(
            currentLocal.completedPracticalIds,
            remotePracticals,
            MAX_PRACTICAL_IDS
          );

          const hasNewLocalUnits = mergedUnits.length > remoteUnits.length;
          const hasNewLocalPracticals = mergedPracticals.length > remotePracticals.length;

          const nextProgress: UserProgressState = {
            completedUnitIds: mergedUnits,
            completedPracticalIds: mergedPracticals,
            selectedMePath: remoteMe,
          };
          setProgress(nextProgress);
          saveLocalProgress(nextProgress);

          if (hasNewLocalUnits || hasNewLocalPracticals) {
            await updateDoc(userDocRef, {
              completedUnitIds: mergedUnits,
              completedPracticalIds: mergedPracticals,
              updatedAt: serverTimestamp(),
            });
          }
        }

        setSyncStatus('synced');
        setLastSyncedAt(new Date().toLocaleTimeString());
      } catch (err) {
        if (!cancelled) {
          setSyncStatus('error');
          handleFirestoreError(err, OperationType.GET, userDocPath);
        }
      }
    }

    void bootstrapAndSync();

    // Real-time read-only listener for progress updates from other devices
    const unsubProgress = onSnapshot(
      userDocRef,
      (snapshot) => {
        if (!snapshot.exists()) return;
        const data = snapshot.data();
        const next: UserProgressState = {
          completedUnitIds: expandLegacyUnitProgress(
            sanitizeIdList(data.completedUnitIds, MAX_UNIT_IDS),
            SYLLABUS_SEMESTERS
          ),
          completedPracticalIds: sanitizeIdList(data.completedPracticalIds, MAX_PRACTICAL_IDS),
          selectedMePath: isValidMeTrack(data.selectedMePath)
            ? data.selectedMePath
            : 'research_plus_electives',
        };
        setProgress(next);
        saveLocalProgress(next);
        setSyncStatus('synced');
        setLastSyncedAt(new Date().toLocaleTimeString());
      },
      (err) => {
        setSyncStatus('error');
        handleFirestoreError(err, OperationType.GET, userDocPath);
      }
    );

    // Real-time read-only listener for unitNotes subcollection
    const notesPath = `users/${uid}/unitNotes`;
    const notesQuery = query(
      collection(db, 'users', uid, 'unitNotes'),
      where('ownerId', '==', uid),
      limit(150)
    );
    const unsubNotes = onSnapshot(
      notesQuery,
      (snapshot) => {
        const remoteNotes: Record<string, UnitNoteRecord> = {};
        const existSet = new Set<string>();
        snapshot.forEach((docSnap) => {
          const d = docSnap.data();
          if (isValidEntityId(docSnap.id, 64)) {
            existSet.add(docSnap.id);
            remoteNotes[docSnap.id] = {
              unitId: docSnap.id,
              note: sanitizeNoteText(d.note),
              confidence: isValidConfidence(d.confidence) ? d.confidence : 'unstarted',
              updatedAt: new Date().toISOString(),
            };
          }
        });
        cloudNotesExistRef.current = existSet;
        setNotes((prev) => {
          const merged = { ...prev, ...remoteNotes };
          saveLocalNotes(merged);
          return merged;
        });
      },
      (err) => {
        setSyncStatus('error');
        handleFirestoreError(err, OperationType.LIST, notesPath);
      }
    );

    return () => {
      cancelled = true;
      unsubProgress();
      unsubNotes();
    };
  }, [authReady, user]);

  const scheduleCloudProgressWrite = useCallback(
    (nextProgress: UserProgressState) => {
      if (!user || !isValidEntityId(user.uid)) return;
      if (pendingWriteTimerRef.current) {
        window.clearTimeout(pendingWriteTimerRef.current);
      }
      setSyncStatus('syncing');
      pendingWriteTimerRef.current = window.setTimeout(async () => {
        const uid = user.uid;
        const path = `users/${uid}`;
        const userDocRef = doc(db, 'users', uid);
        try {
          const payload = {
            completedUnitIds: sanitizeIdList(nextProgress.completedUnitIds, MAX_UNIT_IDS),
            completedPracticalIds: sanitizeIdList(
              nextProgress.completedPracticalIds,
              MAX_PRACTICAL_IDS
            ),
            selectedMePath: nextProgress.selectedMePath,
            updatedAt: serverTimestamp(),
          };

          if (hasEnsuredUserDocRef.current !== uid) {
            const snap = await getDoc(userDocRef);
            if (!snap.exists()) {
              await setDoc(userDocRef, {
                uid,
                ...(user.email ? { email: user.email.slice(0, 320) } : {}),
                ...(user.displayName ? { displayName: user.displayName.slice(0, 120) } : {}),
                ...payload,
                createdAt: serverTimestamp(),
              });
              hasEnsuredUserDocRef.current = uid;
              setSyncStatus('synced');
              setLastSyncedAt(new Date().toLocaleTimeString());
              return;
            }
            hasEnsuredUserDocRef.current = uid;
          }

          await updateDoc(userDocRef, payload);
          setSyncStatus('synced');
          setLastSyncedAt(new Date().toLocaleTimeString());
        } catch (err) {
          setSyncStatus('error');
          handleFirestoreError(err, OperationType.UPDATE, path);
        }
      }, 450);
    },
    [user]
  );

  const toggleUnit = useCallback(
    (unitId: string) => {
      if (!isValidEntityId(unitId, 64)) return;
      setProgress((prev) => {
        const exists = prev.completedUnitIds.includes(unitId);
        const completedUnitIds = exists
          ? prev.completedUnitIds.filter((id) => id !== unitId)
          : sanitizeIdList([...prev.completedUnitIds, unitId], MAX_UNIT_IDS);
        const next: UserProgressState = { ...prev, completedUnitIds };
        saveLocalProgress(next);
        scheduleCloudProgressWrite(next);
        return next;
      });
    },
    [scheduleCloudProgressWrite]
  );

  const setManyUnitItems = useCallback(
    (itemIds: string[], checked: boolean) => {
      const cleanIds = sanitizeIdList(itemIds, MAX_UNIT_IDS);
      if (cleanIds.length === 0) return;
      const targetSet = new Set(cleanIds);
      setProgress((prev) => {
        const completedUnitIds = checked
          ? sanitizeIdList([...prev.completedUnitIds, ...cleanIds], MAX_UNIT_IDS)
          : prev.completedUnitIds.filter((id) => !targetSet.has(id));
        const next: UserProgressState = { ...prev, completedUnitIds };
        saveLocalProgress(next);
        scheduleCloudProgressWrite(next);
        return next;
      });
    },
    [scheduleCloudProgressWrite]
  );

  const togglePractical = useCallback(
    (practicalId: string) => {
      if (!isValidEntityId(practicalId, 64)) return;
      setProgress((prev) => {
        const exists = prev.completedPracticalIds.includes(practicalId);
        const completedPracticalIds = exists
          ? prev.completedPracticalIds.filter((id) => id !== practicalId)
          : sanitizeIdList([...prev.completedPracticalIds, practicalId], MAX_PRACTICAL_IDS);
        const next: UserProgressState = { ...prev, completedPracticalIds };
        saveLocalProgress(next);
        scheduleCloudProgressWrite(next);
        return next;
      });
    },
    [scheduleCloudProgressWrite]
  );

  const setMePath = useCallback(
    (selectedMePath: MeTrackChoice) => {
      setProgress((prev) => {
        const next: UserProgressState = { ...prev, selectedMePath };
        saveLocalProgress(next);
        scheduleCloudProgressWrite(next);
        return next;
      });
    },
    [scheduleCloudProgressWrite]
  );

  const saveUnitNote = useCallback(
    async (unitId: string, noteText: string, confidence: ConfidenceLevel) => {
      if (!isValidEntityId(unitId, 64)) return;
      const cleanNote = sanitizeNoteText(noteText);
      const cleanConfidence: ConfidenceLevel = isValidConfidence(confidence)
        ? confidence
        : 'unstarted';

      const record: UnitNoteRecord = {
        unitId,
        note: cleanNote,
        confidence: cleanConfidence,
        updatedAt: new Date().toISOString(),
      };

      setNotes((prev) => {
        const next = { ...prev, [unitId]: record };
        saveLocalNotes(next);
        return next;
      });

      if (!user || !isValidEntityId(user.uid)) return;

      const uid = user.uid;
      const notePath = `users/${uid}/unitNotes/${unitId}`;
      const noteRef = doc(db, 'users', uid, 'unitNotes', unitId);

      setSyncStatus('syncing');
      try {
        // Ensure parent exists before creating subcollection doc (Master Gate)
        if (hasEnsuredUserDocRef.current !== uid) {
          const userRef = doc(db, 'users', uid);
          const userSnap = await getDoc(userRef);
          if (!userSnap.exists()) {
            await setDoc(userRef, {
              uid,
              ...(user.email ? { email: user.email.slice(0, 320) } : {}),
              ...(user.displayName ? { displayName: user.displayName.slice(0, 120) } : {}),
              completedUnitIds: progressRef.current.completedUnitIds,
              completedPracticalIds: progressRef.current.completedPracticalIds,
              selectedMePath: progressRef.current.selectedMePath,
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            });
          }
          hasEnsuredUserDocRef.current = uid;
        }

        const alreadyExists = cloudNotesExistRef.current.has(unitId);
        if (alreadyExists) {
          await updateDoc(noteRef, {
            note: cleanNote,
            confidence: cleanConfidence,
            updatedAt: serverTimestamp(),
          });
        } else {
          const existingSnap = await getDoc(noteRef);
          if (existingSnap.exists()) {
            await updateDoc(noteRef, {
              note: cleanNote,
              confidence: cleanConfidence,
              updatedAt: serverTimestamp(),
            });
          } else {
            await setDoc(noteRef, {
              ownerId: uid,
              unitId,
              note: cleanNote,
              confidence: cleanConfidence,
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            });
          }
          cloudNotesExistRef.current.add(unitId);
        }

        setSyncStatus('synced');
        setLastSyncedAt(new Date().toLocaleTimeString());
      } catch (err) {
        setSyncStatus('error');
        handleFirestoreError(err, OperationType.WRITE, notePath);
      }
    },
    [user]
  );

  const resetProgress = useCallback(() => {
    const empty: UserProgressState = {
      completedUnitIds: [],
      completedPracticalIds: [],
      selectedMePath: 'research_plus_electives',
    };
    setProgress(empty);
    saveLocalProgress(empty);
    scheduleCloudProgressWrite(empty);
  }, [scheduleCloudProgressWrite]);

  const importBackupJson = useCallback(
    (rawJson: string): { ok: boolean; error?: string } => {
      try {
        const parsed = JSON.parse(rawJson);
        const importedUnits = expandLegacyUnitProgress(
          sanitizeIdList(parsed?.progress?.completedUnitIds, MAX_UNIT_IDS),
          SYLLABUS_SEMESTERS
        );
        const importedPracticals = sanitizeIdList(
          parsed?.progress?.completedPracticalIds,
          MAX_PRACTICAL_IDS
        );
        const importedMe = isValidMeTrack(parsed?.progress?.selectedMePath)
          ? parsed.progress.selectedMePath
          : 'research_plus_electives';

        const nextProgress: UserProgressState = {
          completedUnitIds: importedUnits,
          completedPracticalIds: importedPracticals,
          selectedMePath: importedMe,
        };
        setProgress(nextProgress);
        saveLocalProgress(nextProgress);
        scheduleCloudProgressWrite(nextProgress);

        if (parsed?.notes && typeof parsed.notes === 'object') {
          const importedNotes: Record<string, UnitNoteRecord> = {};
          for (const [k, v] of Object.entries(parsed.notes)) {
            if (isValidEntityId(k, 64) && v && typeof v === 'object') {
              const rec = v as Partial<UnitNoteRecord>;
              importedNotes[k] = {
                unitId: k,
                note: sanitizeNoteText(rec.note),
                confidence: isValidConfidence(rec.confidence) ? rec.confidence : 'unstarted',
                updatedAt: new Date().toISOString(),
              };
            }
          }
          setNotes(importedNotes);
          saveLocalNotes(importedNotes);
        }

        return { ok: true };
      } catch {
        return { ok: false, error: 'Invalid backup file format.' };
      }
    },
    [scheduleCloudProgressWrite]
  );

  const signInWithGoogle = useCallback(async () => {
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      const code = typeof err === 'object' && err && 'code' in err ? String((err as { code?: unknown }).code) : '';
      if (code === 'auth/unauthorized-domain') {
        setAuthError(
          `Add "${window.location.hostname}" under Firebase Console → Authentication → Settings → Authorized domains to enable Google Sync on this host. Your local checkboxes & JSON backup still work normally.`
        );
        return;
      }
      const message =
        err instanceof Error ? err.message : 'Unable to complete Google sign-in.';
      setAuthError(message);
    }
  }, []);

  const signOutUser = useCallback(async () => {
    setAuthError(null);
    await signOut(auth);
  }, []);

  return {
    progress,
    notes,
    user,
    authReady,
    syncStatus,
    authError,
    lastSyncedAt,
    toggleUnit,
    setManyUnitItems,
    togglePractical,
    setMePath,
    saveUnitNote,
    resetProgress,
    importBackupJson,
    signInWithGoogle,
    signOutUser,
  };
}
