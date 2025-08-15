"use client";

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Separator } from '@/components/ui/separator';
import { BrainCircuit, Loader2 } from 'lucide-react';
import { GoogleIcon, FacebookIcon } from '@/components/icons';
import { useAuth } from '@/hooks/use-auth';
import { useToast } from '@/hooks/use-toast';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';

export default function LoginPage() {
  const { signIn, signUp, signInWithGoogle } = useAuth();
  const router = useRouter();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  const [signUpName, setSignUpName] = useState('');
  const [signUpEmail, setSignUpEmail] = useState('');
  const [signUpPassword, setSignUpPassword] = useState('');
  const [signUpRole, setSignUpRole] = useState<'student' | 'tutor'>('student');

  const getFriendlyErrorMessage = (error: any) => {
    if (error.code) {
        switch (error.code) {
            case 'auth/invalid-email':
                return 'Please enter a valid email address.';
            case 'auth/user-not-found':
            case 'auth/wrong-password':
            case 'auth/invalid-credential':
                return 'Invalid email or password. Please try again.';
            case 'auth/email-already-in-use':
                return 'An account with this email already exists.';
            case 'auth/weak-password':
                return 'Your password must be at least 6 characters long.';
            case 'auth/api-key-not-valid':
            case 'auth/network-request-failed':
                return 'There was a problem connecting to the server. Please check your network connection and try again later.'
            default:
                return 'An unexpected error occurred. Please try again.';
        }
    }
    return error.message;
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await signIn(loginEmail, loginPassword);
      router.push('/home');
    } catch (err: any) {
      toast({
        title: "Login Failed",
        description: getFriendlyErrorMessage(err),
        variant: "destructive",
      })
    } finally {
      setLoading(false);
    }
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await signUp(signUpEmail, signUpPassword, signUpName, signUpRole);
      router.push('/home');
    } catch (err: any) {
       toast({
        title: "Sign Up Failed",
        description: getFriendlyErrorMessage(err),
        variant: "destructive",
      })
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setLoading(true);
    try {
      await signInWithGoogle();
      router.push('/home');
    } catch (err: any) {
       toast({
        title: "Google Sign-In Failed",
        description: getFriendlyErrorMessage(err),
        variant: "destructive",
      })
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="absolute top-8 left-8 flex items-center gap-2">
        <BrainCircuit className="h-8 w-8 text-primary" />
      </div>
      <Card className="w-full max-w-sm shadow-2xl shadow-primary/10">
        <CardHeader className="text-center">
          <CardTitle className="font-headline text-2xl">Welcome!</CardTitle>
          <CardDescription>Sign in or create an account to continue.</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="login">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="login">Login</TabsTrigger>
              <TabsTrigger value="signup">Sign Up</TabsTrigger>
            </TabsList>
            <TabsContent value="login">
              <form onSubmit={handleLogin} className="grid gap-4 pt-4">
                 <div className="grid grid-cols-2 gap-4">
                    <Button variant="outline" type="button" onClick={handleGoogleSignIn} disabled={loading}><GoogleIcon className="mr-2" /> Google</Button>
                    <Button variant="outline" type="button" disabled={true}><FacebookIcon className="mr-2 h-4 w-4" /> Facebook</Button>
                </div>
                <div className="relative">
                <div className="absolute inset-0 flex items-center">
                    <Separator />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-card px-2 text-muted-foreground">Or continue with</span>
                </div>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="login-email">Email</Label>
                  <Input id="login-email" type="email" placeholder="m@example.com" required value={loginEmail} onChange={e => setLoginEmail(e.target.value)} disabled={loading} />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="login-password">Password</Label>
                  <Input id="login-password" type="password" required value={loginPassword} onChange={e => setLoginPassword(e.target.value)} disabled={loading}/>
                </div>
                <Button type="submit" className="w-full font-bold" disabled={loading}>
                    {loading ? <Loader2 className="animate-spin" /> : 'Sign In'}
                </Button>
              </form>
            </TabsContent>
            <TabsContent value="signup">
                <form onSubmit={handleSignUp} className="grid gap-4 pt-4">
                     <div className="grid gap-2">
                        <Label htmlFor="signup-name">Full Name</Label>
                        <Input id="signup-name" type="text" placeholder="Alex Johnson" required value={signUpName} onChange={e => setSignUpName(e.target.value)} disabled={loading}/>
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="signup-email">Email</Label>
                        <Input id="signup-email" type="email" placeholder="m@example.com" required value={signUpEmail} onChange={e => setSignUpEmail(e.target.value)} disabled={loading}/>
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="signup-password">Password</Label>
                        <Input id="signup-password" type="password" required value={signUpPassword} onChange={e => setSignUpPassword(e.target.value)} disabled={loading}/>
                    </div>
                    <div className="grid gap-2">
                        <Label>I am a...</Label>
                        <RadioGroup defaultValue="student" value={signUpRole} onValueChange={(value) => setSignUpRole(value as 'student' | 'tutor')} className="flex gap-4">
                            <Label htmlFor="role-student" className="flex items-center gap-2 cursor-pointer">
                                <RadioGroupItem value="student" id="role-student" />
                                Student
                            </Label>
                            <Label htmlFor="role-tutor" className="flex items-center gap-2 cursor-pointer">
                                <RadioGroupItem value="tutor" id="role-tutor" />
                                Tutor
                            </Label>
                        </RadioGroup>
                    </div>
                    <Button type="submit" className="w-full font-bold" disabled={loading}>
                        {loading ? <Loader2 className="animate-spin" /> : 'Create Account'}
                    </Button>
                </form>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </main>
  );
}
