
"use client"

import {
  useState,
  useEffect,
  createContext,
  useContext,
  ReactNode,
  useCallback,
} from 'react';
import {
  onAuthStateChanged,
  signOut as firebaseSignOut,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  User,
  deleteUser as firebaseDeleteUser,
  updateProfile as firebaseUpdateProfile
} from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useRouter } from 'next/navigation';

export interface UserProfile {
  name: string;
  email: string;
  avatar: string;
  initials: string;
  role: 'student' | 'tutor';
}

interface AuthContextType {
  user: User | null;
  userProfile: UserProfile | null;
  loading: boolean;
  signIn: (email: string, pass: string) => Promise<any>;
  signUp: (email: string, pass: string, name: string) => Promise<any>;
  signInWithGoogle: () => Promise<any>;
  signOut: () => Promise<void>;
  deleteAccount: () => Promise<void>;
  updateProfile: (name: string, email: string, avatar: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const formatUserProfile = (user: User): UserProfile => {
  const name = user.displayName || 'New User';
  const email = user.email || '';
  const avatar = user.photoURL || '';
  const initials = name.split(' ').map(n => n[0]).join('');
  
  // For prototype purposes, assign role based on email.
  // In a real app, this role would be stored and retrieved from a database like Firestore.
  const role = email.toLowerCase().includes('tutor') ? 'tutor' : 'student';

  return { name, email, avatar, initials, role };
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setUser(user);
        setUserProfile(formatUserProfile(user));
      } else {
        setUser(null);
        setUserProfile(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const signIn = (email: string, pass: string) => {
    return signInWithEmailAndPassword(auth, email, pass);
  };
  
  const signUp = async (email: string, pass: string, name: string) => {
    const userCredential = await createUserWithEmailAndPassword(auth, email, pass);
    await firebaseUpdateProfile(userCredential.user, { displayName: name });
    setUserProfile(formatUserProfile(userCredential.user));
    // In a real app, you'd set the user's role in your database (e.g., Firestore) here.
    return userCredential;
  };
  
  const signInWithGoogle = async () => {
    const provider = new GoogleAuthProvider();
    return signInWithPopup(auth, provider);
  };
  
  const signOut = async () => {
    await firebaseSignOut(auth);
    router.push('/login');
  };

  const deleteAccount = async () => {
    if (auth.currentUser) {
      await firebaseDeleteUser(auth.currentUser);
      signOut();
    } else {
      throw new Error("No user is currently signed in.");
    }
  };

  const updateProfile = async (name: string, email: string, avatar: string) => {
    if (auth.currentUser) {
      await firebaseUpdateProfile(auth.currentUser, {
        displayName: name,
        photoURL: avatar,
      });
      // Not updating email as it's a sensitive operation
      setUserProfile(formatUserProfile(auth.currentUser));
    } else {
        throw new Error("No user is currently signed in.");
    }
  };

  const value = {
    user,
    userProfile,
    loading,
    signIn,
    signUp,
    signInWithGoogle,
    signOut,
    deleteAccount,
    updateProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
