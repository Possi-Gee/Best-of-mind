"use client";

import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus, Trash2, Edit } from 'lucide-react';
import { subjects } from '@/lib/subjects';

interface Note {
  id: number;
  title: string;
  content: string;
  subject: string;
}

const initialNotes: Note[] = [
  { id: 1, title: 'Key formulas', content: 'E=mc^2', subject: 'Science' },
  { id: 2, title: 'WWII Dates', content: '1939-1945', subject: 'Social Studies' },
];

export default function NotesPage() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [currentNote, setCurrentNote] = useState<Partial<Note> | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  
  useEffect(() => {
    try {
      const storedNotes = localStorage.getItem('notes');
      if (storedNotes) {
        setNotes(JSON.parse(storedNotes));
      } else {
        setNotes(initialNotes);
      }
    } catch (error) {
      // If we're in an SSR environment, localStorage won't be available.
      setNotes(initialNotes);
    }
  }, []);

  useEffect(() => {
    try {
        localStorage.setItem('notes', JSON.stringify(notes));
    } catch (error) {
        // LocalStorage is not available.
    }
  }, [notes]);


  const handleSaveNote = () => {
    if (!currentNote || !currentNote.title || !currentNote.subject || !currentNote.content) return;

    if (currentNote.id) {
      setNotes(notes.map(n => n.id === currentNote.id ? (currentNote as Note) : n));
    } else {
      setNotes([...notes, { ...currentNote, id: Date.now() } as Note]);
    }
    setCurrentNote(null);
    setIsDialogOpen(false);
  };

  const handleEditNote = (note: Note) => {
    setCurrentNote(note);
    setIsDialogOpen(true);
  };
  
  const handleAddNew = () => {
    setCurrentNote({});
    setIsDialogOpen(true);
  }

  const handleDeleteNote = (id: number) => {
    setNotes(notes.filter(n => n.id !== id));
  };
  
  return (
    <div className="p-4 sm:p-6">
      <header className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="font-headline text-3xl font-bold text-foreground">My Notes</h1>
          <p className="text-muted-foreground">Create, edit, and organize your study notes.</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={handleAddNew}><Plus className="mr-2 h-4 w-4" /> Add Note</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{currentNote?.id ? 'Edit Note' : 'Add New Note'}</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <Input
                placeholder="Note Title"
                value={currentNote?.title || ''}
                onChange={(e) => setCurrentNote({ ...currentNote, title: e.target.value })}
              />
              <Select
                value={currentNote?.subject}
                onValueChange={(value) => setCurrentNote({ ...currentNote, subject: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select a subject" />
                </SelectTrigger>
                <SelectContent>
                  {subjects.map(s => <SelectItem key={s.id} value={s.name}>{s.name}</SelectItem>)}
                </SelectContent>
              </Select>
              <Textarea
                placeholder="Write your note here..."
                value={currentNote?.content || ''}
                onChange={(e) => setCurrentNote({ ...currentNote, content: e.target.value })}
                rows={6}
              />
            </div>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="ghost">Cancel</Button>
              </DialogClose>
              <Button onClick={handleSaveNote}>Save</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </header>

      <div className="space-y-4">
        {notes.length > 0 ? notes.map(note => (
          <Card key={note.id}>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                    <CardTitle>{note.title}</CardTitle>
                    <CardDescription>{note.subject}</CardDescription>
                </div>
                <div className="flex gap-2">
                    <Button variant="ghost" size="icon" onClick={() => handleEditNote(note)}>
                        <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => handleDeleteNote(note.id)}>
                        <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="whitespace-pre-wrap">{note.content}</p>
            </CardContent>
          </Card>
        )) : (
          <div className="text-center py-12 border-2 border-dashed rounded-lg">
            <p className="text-muted-foreground">You don't have any notes yet.</p>
            <Button variant="link" onClick={handleAddNew}>Create your first note</Button>
          </div>
        )}
      </div>
    </div>
  );
}
