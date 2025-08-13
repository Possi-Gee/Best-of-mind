
"use client"

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ArrowLeft } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { user } from '@/lib/user';

export default function EditProfilePage() {
  const router = useRouter();
  const { toast } = useToast();
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);

  const handleSave = () => {
    // In a real app, you'd call an API to update the user data.
    // For this prototype, we'll just show a success message.
    console.log("Saving user data:", { name, email });

    toast({
      title: "Profile Updated",
      description: "Your profile information has been successfully saved.",
    });

    // Navigate back to the account page
    router.push('/account');
  };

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
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>
            <Input id="name" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email Address</Label>
            <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
        </CardContent>
        <CardFooter>
          <Button onClick={handleSave}>Save Changes</Button>
        </CardFooter>
      </Card>
    </div>
  );
}
