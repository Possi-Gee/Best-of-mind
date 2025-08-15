
"use client"

import Link from 'next/link';
import { notFound, useParams } from 'next/navigation';
import { getSubjectById, type Topic } from '@/lib/subjects';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, BookOpen, Download, Plus, UploadCloud, Loader2, File, X, Lightbulb } from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import React, { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { v4 as uuidv4 } from 'uuid';
import { storage } from '@/lib/firebase';


export default function SubjectDetailsPage() {
  const params = useParams();
  const { toast } = useToast();
  const { userProfile } = useAuth();
  const subjectId = Array.isArray(params.subject) ? params.subject[0] : params.subject;
  
  // For now, we still get the basic subject info statically.
  // This will be replaced by a dynamic fetch from Firestore.
  const subject = getSubjectById(subjectId);

  // States for the upload dialog
  const [isUploadDialogOpen, setIsUploadDialogOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [resourceName, setResourceName] = useState('');
  const [uploading, setUploading] = useState(false);
  
  const isTutor = userProfile?.role === 'tutor';

  if (!subject) {
    notFound();
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
        setSelectedFile(e.target.files[0]);
        if (!resourceName) {
            setResourceName(e.target.files[0].name.replace(/\.[^/.]+$/, ""));
        }
    }
  }

  const handleUpload = async () => {
    if (!selectedFile || !resourceName) {
        toast({ title: "Missing Information", description: "Please provide a name and select a file.", variant: "destructive" });
        return;
    }
    setUploading(true);
    try {
        const fileExtension = selectedFile.name.split('.').pop();
        const fileName = `${uuidv4()}.${fileExtension}`;
        const storageRef = ref(storage, `resources/${subject.id}/${fileName}`);
        
        await uploadBytes(storageRef, selectedFile);
        const downloadURL = await getDownloadURL(storageRef);

        console.log("File available at", downloadURL);
        
        // In a real app, you would now save this downloadURL and resourceName 
        // to your Firestore database under the correct topic.
        
        toast({ title: "Upload Successful", description: `"${resourceName}" has been added.` });
        
        // Reset and close dialog
        setIsUploadDialogOpen(false);
        setSelectedFile(null);
        setResourceName('');
    } catch (error: any) {
        console.error("Upload Error:", error);
        toast({ title: "Upload Failed", description: "Could not upload the file. Please try again.", variant: "destructive" });
    } finally {
        setUploading(false);
    }
  }


  return (
    <div className="p-4 sm:p-6">
      <header className="mb-6 flex items-center gap-4">
        <Button variant="outline" size="icon" asChild>
            <Link href="/subjects">
                <ArrowLeft className="h-4 w-4" />
                <span className="sr-only">Back to subjects</span>
            </Link>
        </Button>
        <div className={`p-3 rounded-xl bg-gradient-to-br ${subject.colorClass} text-white`}>
            <subject.icon className="h-8 w-8" />
        </div>
        <div>
            <h1 className="font-headline text-3xl font-bold text-foreground">{subject.name}</h1>
            <p className="text-muted-foreground">{subject.description}</p>
        </div>
      </header>
      
      <Card>
          <CardHeader className="flex-row items-center justify-between">
              <div>
                <CardTitle className="font-headline">Topics & Resources</CardTitle>
                <CardDescription>Explore the topics and download helpful materials.</CardDescription>
              </div>
              {isTutor && (
                 <Dialog open={isUploadDialogOpen} onOpenChange={setIsUploadDialogOpen}>
                    <DialogTrigger asChild>
                        <Button><Plus className="mr-2 h-4 w-4" /> Add Resource</Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Add a New Resource</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-4 py-4">
                           <Input 
                                placeholder="Resource Name (e.g. Chapter 1 Slides)"
                                value={resourceName}
                                onChange={(e) => setResourceName(e.target.value)}
                                disabled={uploading}
                            />
                            <div className="relative">
                                <Input 
                                    id="file-upload"
                                    type="file" 
                                    className="hidden"
                                    onChange={handleFileSelect}
                                    disabled={uploading}
                                />
                                <label htmlFor="file-upload" className="cursor-pointer">
                                    <div className="flex flex-col items-center justify-center p-6 border-2 border-dashed rounded-lg text-muted-foreground hover:border-primary hover:text-primary">
                                       <UploadCloud className="h-10 w-10 mb-2"/>
                                       <p className="font-semibold">{selectedFile ? "File Selected" : "Click to select a file"}</p>
                                    </div>
                                </label>
                            </div>
                            {selectedFile && (
                                <div className="flex items-center justify-between p-2 rounded-lg bg-muted text-sm">
                                    <div className="flex items-center gap-2">
                                        <File className="h-4 w-4" />
                                        <span className="truncate">{selectedFile.name}</span>
                                    </div>
                                    <Button variant="ghost" size="icon" onClick={() => setSelectedFile(null)} disabled={uploading}>
                                        <X className="h-4 w-4"/>
                                    </Button>
                                </div>
                            )}

                        </div>
                        <div className="flex justify-end gap-2">
                            <Button variant="ghost" onClick={() => setIsUploadDialogOpen(false)} disabled={uploading}>Cancel</Button>
                            <Button onClick={handleUpload} disabled={uploading}>
                                {uploading ? <Loader2 className="animate-spin" /> : 'Upload'}
                            </Button>
                        </div>
                    </DialogContent>
                 </Dialog>
              )}
          </CardHeader>
          <CardContent>
              <ul className="space-y-4">
                  {subject.topics.map(topic => (
                      <li key={topic.id} className="p-4 rounded-lg border bg-muted/20">
                          <h3 className="font-bold text-lg text-foreground mb-2">{topic.title}</h3>
                          <p className="text-sm text-muted-foreground mb-4">{topic.overview}</p>
                          <div className="prose prose-sm dark:prose-invert max-w-none mb-4">
                            <p className="whitespace-pre-wrap">{topic.notes}</p>
                          </div>

                          <div className="flex flex-col gap-2">
                            {topic.resources.length > 0 && (
                                <div>
                                <h4 className="font-semibold text-sm mb-2">Downloads</h4>
                                <div className="flex flex-col gap-2">
                                    {topic.resources.map(resource => (
                                        <Button variant="outline" asChild key={resource.name} className="justify-start">
                                            <Link href={resource.url} target="_blank" download>
                                                <Download className="mr-2 h-4 w-4" />
                                                {resource.name}
                                            </Link>
                                        </Button>
                                    ))}
                                </div>
                                </div>
                            )}

                            {topic.quiz && topic.quiz.length > 0 && (
                                <Button asChild>
                                    <Link href={`/subjects/${subject.id}/quiz?topicId=${topic.id}`}>
                                        <Lightbulb className="mr-2 h-4 w-4" />
                                        Start Quiz
                                    </Link>
                                </Button>
                            )}
                          </div>
                      </li>
                  ))}
              </ul>
          </CardContent>
      </Card>
    </div>
  );
}

