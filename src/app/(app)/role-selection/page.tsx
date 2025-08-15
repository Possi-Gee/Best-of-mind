"use client"

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/hooks/use-auth";
import { Loader2, BookUser, GraduationCap } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function RoleSelection() {
    const { userProfile, updateProfile } = useAuth();
    const [loading, setLoading] = useState<null | 'student' | 'tutor'>(null);
    const { toast } = useToast();
    
    const handleRoleSelect = async (role: 'student' | 'tutor') => {
        if (!userProfile) return;
        setLoading(role);
        try {
            await updateProfile(userProfile.name, userProfile.email, userProfile.avatar, role);
            // The AuthProvider will automatically re-render the layout,
            // removing this component from view.
        } catch (error: any) {
            toast({
                title: "Error setting role",
                description: error.message,
                variant: "destructive"
            })
        } finally {
            setLoading(null);
        }
    }

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
            <Card className="w-full max-w-md shadow-2xl">
                <CardHeader className="text-center">
                    <CardTitle className="font-headline text-2xl">One last step!</CardTitle>
                    <CardDescription>To personalize your experience, please tell us who you are.</CardDescription>
                </CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Button 
                        variant="outline" 
                        className="h-auto p-6 flex flex-col gap-2"
                        onClick={() => handleRoleSelect('student')}
                        disabled={!!loading}
                    >
                        {loading === 'student' ? <Loader2 className="animate-spin" /> : <GraduationCap className="h-10 w-10 text-primary" />}
                        <span className="text-lg font-bold">I am a Student</span>
                        <span className="text-xs text-muted-foreground">Browse topics and learn.</span>
                    </Button>
                     <Button 
                        variant="outline" 
                        className="h-auto p-6 flex flex-col gap-2"
                        onClick={() => handleRoleSelect('tutor')}
                        disabled={!!loading}
                    >
                        {loading === 'tutor' ? <Loader2 className="animate-spin" /> : <BookUser className="h-10 w-10 text-primary" />}
                        <span className="text-lg font-bold">I am a Tutor</span>
                        <span className="text-xs text-muted-foreground">Upload materials for students.</span>
                    </Button>
                </CardContent>
            </Card>
        </div>
    )
}
