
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
  signUp: (email: string, pass: string, name: string, role: 'student' | 'tutor') => Promise<any>;
  signInWithGoogle: () => Promise<any>;
  signOut: () => Promise<void>;
  deleteAccount: () => Promise<void>;
  updateProfile: (name: string, email: string, avatar: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const formatUserProfile = (user: User): UserProfile => {
  const displayName = user.displayName || 'New User';
  const email = user.email || '';
  const avatar = user.photoURL || '';

  // Role is stored in the displayName, e.g., "Jane Doe (Tutor)"
  const roleMatch = displayName.match(/\(([^)]+)\)/);
  const role: 'student' | 'tutor' = roleMatch && roleMatch[1].toLowerCase() === 'tutor' ? 'tutor' : 'student';
  
  // Remove role from the name for display
  const name = displayName.replace(/\s*\(([^)]+)\)/, '').trim();

  const initials = name.split(' ').map(n => n[0]).join('');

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
  
  const signUp = async (email: string, pass: string, name: string, role: 'student' | 'tutor') => {
    const userCredential = await createUserWithEmailAndPassword(auth, email, pass);
    
    // For the prototype, we store the role in the display name.
    const displayNameWithRole = `${name} (${role})`;
    
    await firebaseUpdateProfile(userCredential.user, { displayName: displayNameWithRole });
    
    // Force a reload of the user to get the updated profile
    await userCredential.user.reload();
    const updatedUser = auth.currentUser;

    if (updatedUser) {
        setUser(updatedUser);
        setUserProfile(formatUserProfile(updatedUser));
    }
    
    return userCredential;
  };
  
  const signInWithGoogle = async () => {
    const provider = new GoogleAuthProvider();
    const result = await signInWithPopup(auth, provider);

    // For Google Sign-In, we'll default the role to 'student'
    if (result.user && !result.user.displayName?.includes('(student)')) {
        const displayNameWithRole = `${result.user.displayName} (student)`;
        await firebaseUpdateProfile(result.user, { displayName: displayNameWithRole });
        await result.user.reload();
        const updatedUser = auth.currentUser;
        if(updatedUser) setUserProfile(formatUserProfile(updatedUser));
    }
    return result;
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
    if (auth.currentUser && userProfile) {
        const displayNameWithRole = `${name} (${userProfile.role})`;
        await firebaseUpdateProfile(auth.currentUser, {
            displayName: displayNameWithRole,
            photoURL: avatar,
        });
        // Not updating email as it's a sensitive operation
        await auth.currentUser.reload();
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
