"use client"

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ArrowLeft, User, Camera, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/hooks/use-auth';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const sampleAvatars = [
  null,
  'https://placehold.co/128x128/E183B3/441829.png',
  'https://placehold.co/128x128/C92A78/F9E4E9.png',
  'https://placehold.co/128x128/F9E4E9/441829.png',
];

export default function EditProfilePage() {
  const router = useRouter();
  const { toast } = useToast();
  const { userProfile, loading: authLoading, updateProfile } = useAuth();
  
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [avatar, setAvatar] = useState<string | null>('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (userProfile) {
        setName(userProfile.name);
        setEmail(userProfile.email);
        setAvatar(userProfile.avatar);
    }
  }, [userProfile]);

  const handleSave = async () => {
    setLoading(true);
    try {
      await updateProfile(name, email, avatar || '');
      toast({
        title: "Profile Updated",
        description: "Your profile information has been successfully saved.",
      });
      router.push('/account');
    } catch (error: any) {
        toast({
            title: "Update Failed",
            description: error.message,
            variant: "destructive"
        });
    } finally {
        setLoading(false);
    }
  };

  const handleChangePhoto = () => {
    const currentIndex = sampleAvatars.findIndex(a => a === avatar);
    const nextIndex = (currentIndex + 1) % sampleAvatars.length;
    setAvatar(sampleAvatars[nextIndex]);
  };

  if (authLoading || !userProfile) {
    return (
        <div className="flex justify-center items-center h-screen">
            <Loader2 className="h-8 w-8 animate-spin" />
        </div>
    )
  }

  return (
    <div className="p-4 sm:p-6">
      <header className="mb-6 flex items-center gap-4">
        <Button variant="outline" size="icon" asChild>
          <Link href="/account">
            <ArrowLeft className="h-4 w-4" />
            <span className="sr-only">Back to Account</span>
          </Link>
        </Button>
        <div>
          <h1 className="font-headline text-3xl font-bold text-foreground">Edit Profile</h1>
          <p className="text-muted-foreground">Update your personal information.</p>
        </div>
      </header>
      
      <Card>
        <CardHeader>
          <CardTitle>Your Information</CardTitle>
          <CardDescription>
            Make changes to your profile here. Click save when you're done.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
            <div className="flex flex-col items-center gap-4">
                <Avatar className="h-24 w-24">
                    <AvatarImage src={avatar || undefined} alt={name} />
                    <AvatarFallback>
                        {name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                </Avatar>
                <Button variant="outline" onClick={handleChangePhoto} disabled={loading}>
                    <Camera className="mr-2 h-4 w-4" />
                    Change Photo
                </Button>
            </div>

          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>
            <Input id="name" value={name} onChange={(e) => setName(e.target.value)} disabled={loading} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email Address</Label>
            <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} disabled={true} />
            <p className="text-xs text-muted-foreground">Changing email is not supported in this prototype.</p>
          </div>
        </CardContent>
        <CardFooter>
          <Button onClick={handleSave} disabled={loading}>
            {loading ? <Loader2 className="animate-spin"/> : 'Save Changes'}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
