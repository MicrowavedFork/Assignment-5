import { Injectable, signal } from "@angular/core";
import { 
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
    User
 } from "firebase/auth";
import { auth, db } from "../core/firebase.config";
import {
  GoogleAuthProvider,
  signInWithPopup
} from 'firebase/auth';
import { doc, getDoc, setDoc } from "firebase/firestore";


@Injectable ({ providedIn: 'root' })
export class AuthService {
 user = signal<User | null>(null);
 ready = signal(false);
 constructor(){
    onAuthStateChanged(auth, (firebaseUser) => {
        this.user.set(firebaseUser);
        this.ready.set(true);
    });

  }
  register(email: string, password: string) {
    return createUserWithEmailAndPassword(auth, email, password);
  }
  login(email: string, password: string){
    return signInWithEmailAndPassword(auth, email, password);
  }
  logOut(){
    return signOut(auth);
  }
  async loginWithGoogle() {
  const provider = new GoogleAuthProvider();

  const result = await signInWithPopup(auth, provider);

  return result.user;
}
async ensureUserProfile(user: User) {
  const ref = doc(db, 'users', user.uid);
  const snap = await getDoc(ref);

  if (!snap.exists()) {
    await setDoc(ref, {
      email: user.email,
      name: user.displayName ?? '',
      budgetGoal: 0,
      createdAt: Date.now()
    });
  }
}
}