import { Injectable} from "@angular/core";
import {doc, setDoc, getDoc, updateDoc} from 'firebase/firestore';
import { db } from "../core/firebase.config";
import { UserProfile } from "./user.model";
import { User } from "firebase/auth";

@Injectable({ providedIn: 'root'})
export class UserService {

    async createUserProfile(profile: UserProfile){
        await setDoc(doc(db, 'users', profile.uid), profile);
    }

    async getUserProfile(uid: string): Promise<UserProfile | null> {
        const snap = await getDoc(doc(db, 'users', uid))
        return snap.exists() ? snap.data() as UserProfile : null;
    }

    updateUserProfile(
        uid: string,
        data: Partial<UserProfile>

    ) {
        return updateDoc(doc(db, 'users', uid), data);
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