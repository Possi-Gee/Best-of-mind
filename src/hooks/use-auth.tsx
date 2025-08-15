
"use client"

import {
  useState,
  useEffect,
  createContext,
  useContext,
  ReactNode,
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
import RoleSelection from '@/app/(app)/role-selection/page';
import { Loader2 } from 'lucide-react';

export interface UserProfile {
  name: string;
  email: string;
  avatar: string;
  initials: string;
  role: 'student' | 'tutor' | null;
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
  updateProfile: (name: string, email: string, avatar: string, role?: 'student' | 'tutor') => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const formatUserProfile = (user: User): UserProfile => {
  const displayName = user.displayName || 'New User';
  const email = user.email || '';
  const avatar = user.photoURL || '';

  const roleMatch = displayName.match(/\(([^)]+)\)/);
  let role: 'student' | 'tutor' | null = null;
  if (roleMatch && (roleMatch[1].toLowerCase() === 'tutor' || roleMatch[1].toLowerCase() === 'student')) {
    role = roleMatch[1].toLowerCase() as 'student' | 'tutor';
  }
  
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
    
    const displayNameWithRole = `${name} (${role})`;
    
    await firebaseUpdateProfile(userCredential.user, { displayName: displayNameWithRole });
    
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

  const updateProfile = async (name: string, email: string, avatar: string, role?: 'student' | 'tutor') => {
    if (auth.currentUser && userProfile) {
        const currentRole = role || userProfile.role;
        const displayNameWithRole = `${name} (${currentRole})`;
        await firebaseUpdateProfile(auth.currentUser, {
            displayName: displayNameWithRole,
            photoURL: avatar,
        });
        await auth.currentUser.reload();
        const updatedUser = auth.currentUser;
        if (updatedUser) {
            setUserProfile(formatUserProfile(updatedUser));
        }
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

  // We add this special wrapper to handle role selection without breaking rules of hooks
  const AppLayoutWrapper = ({ children }: { children: ReactNode }) => {
    const { user, loading, userProfile } = useContext(AuthContext)!;

    if (loading) {
      return <div className="flex justify-center items-center h-screen"><Loader2 className="h-8 w-8 animate-spin" /></div>;
    }
    
    if (user && !userProfile?.role) {
      return <RoleSelection />
    }

    return <>{children}</>;
  }


  return (
    <AuthContext.Provider value={value}>
      <AppLayoutWrapper>{children}</AppLayoutWrapper>
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
