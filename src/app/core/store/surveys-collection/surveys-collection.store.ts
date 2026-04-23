import { inject } from '@angular/core';
import { signalStore, withState, withMethods, withHooks, patchState } from '@ngrx/signals';
import { SurveyDefinition } from './surveys-collection.model';
import { Firestore, collection, collectionData, doc, setDoc, deleteDoc } from '@angular/fire/firestore';
import { Auth, authState, signInWithPopup, GoogleAuthProvider, signOut } from '@angular/fire/auth';

export interface SurveysCollectionState {
  surveys: SurveyDefinition[];
  loading: boolean;
  error: string | null;
  currentUserUid: string | null;
}

const initialState: SurveysCollectionState = {
  surveys: [],
  loading: false,
  error: null,
  currentUserUid: null,
};

export const SurveysCollectionStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withMethods((store, firestore = inject(Firestore), auth = inject(Auth)) => ({
    loadSurveys() {
      patchState(store, { loading: false }); // Handled in onInit implicitly now, retained for compatibility
    },
    async addSurvey(survey: SurveyDefinition) {
      if (!store.currentUserUid()) {
        throw new Error("You must be authenticated to create a survey");
      }
      survey.metadata.creatorId = store.currentUserUid()!;
      const docRef = doc(firestore, `surveys/${survey.metadata.id}`);
      await setDoc(docRef, survey);
    },
    async updateSurvey(survey: SurveyDefinition) {
      const docRef = doc(firestore, `surveys/${survey.metadata.id}`);
      await setDoc(docRef, survey);
    },
    async deleteSurvey(id: string) {
      const docRef = doc(firestore, `surveys/${id}`);
      await deleteDoc(docRef);
    }
  })),
  withHooks({
    onInit(store) {
      const firestore = inject(Firestore);
      const auth = inject(Auth);

      authState(auth).subscribe(user => {
        patchState(store, { currentUserUid: user ? user.uid : null });
      });

      patchState(store, { loading: true });
      collectionData(collection(firestore, 'surveys')).subscribe((data: any[]) => {
        patchState(store, { surveys: data as SurveyDefinition[], loading: false });
      });
    }
  })
);
