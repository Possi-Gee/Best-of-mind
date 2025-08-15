"use client"

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { ArrowLeft, AlertTriangle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/hooks/use-auth';

export default function DeleteAccountPage() {
  const router = useRouter();
  const { toast } = useToast();
  const { deleteAccount } = useAuth();

  const handleDelete = async () => {
    try {
      await deleteAccount();
      toast({
        title: "Account Deleted",
        description: "Your account has been successfully deleted.",
        variant: "destructive",
      });
      // The signOut call inside deleteAccount will trigger redirect
    } catch (error: any) {
        toast({
        title: "Error Deleting Account",
        description: error.message,
        variant: "destructive",
      });
    }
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
          <h1 className="font-headline text-3xl font-bold text-destructive">Delete Account</h1>
          <p className="text-muted-foreground">This action cannot be undone.</p>
        </div>
      </header>
      
      <Card className="border-destructive">
        <CardHeader>
          <div className="flex items-center gap-4 text-destructive">
            <AlertTriangle className="h-8 w-8" />
            <CardTitle>Are you absolutely sure?</CardTitle>
          </div>
          <CardDescription className="pt-2">
            This action is permanent and will remove all your data associated with Best of Mind. This includes your profile, quiz history, and all your notes. Once your account is deleted, it cannot be recovered.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">To confirm, please click the "Delete My Account Permanently" button below.</p>
        </CardContent>
        <CardFooter>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="destructive" className="w-full">Delete My Account Permanently</Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Final Confirmation</AlertDialogTitle>
                <AlertDialogDescription>
                  This is your last chance. Are you sure you want to permanently delete your account? All of your data will be lost forever.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={handleDelete} className="bg-destructive hover:bg-destructive/90">Yes, Delete My Account</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </CardFooter>
      </Card>
    </div>
  );
}
