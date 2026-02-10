'use client';

import { useState, useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { summarizeNoticeForStudent } from '@/ai/flows/summarize-notice-for-student';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Sparkles } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

async function createNoticeAction(prevState: any, formData: FormData) {
  // Mock action: In a real app, this would save to the database.
  const title = formData.get('title');
  console.log('Creating notice:', {
    title: formData.get('title'),
    content: formData.get('content'),
    summary: formData.get('summary'),
  });
  // This would revalidate the path to show the new notice
  return { message: `Notice "${title}" created successfully!` };
}

const initialState = {
  message: '',
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? <Loader2 className="animate-spin mr-2" /> : null}
      {pending ? 'Posting...' : 'Post Notice'}
    </Button>
  );
}

export function NoticeForm() {
  const { toast } = useToast();
  const [formState, formAction] = useActionState(createNoticeAction, initialState);
  const [noticeContent, setNoticeContent] = useState('');
  const [summary, setSummary] = useState('');
  const [isSummarizing, setIsSummarizing] = useState(false);

  const handleSummarize = async () => {
    if (!noticeContent) return;
    setIsSummarizing(true);
    try {
      const result = await summarizeNoticeForStudent({ noticeContent });
      setSummary(result.summary);
      toast({
        title: "Summary Generated",
        description: "AI summary has been successfully created.",
      });
    } catch (error) {
      console.error('Error summarizing notice:', error);
      setSummary('Failed to generate summary.');
       toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to generate AI summary.",
      });
    } finally {
      setIsSummarizing(false);
    }
  };

  return (
    <form action={formAction} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="title">Title</Label>
        <Input id="title" name="title" required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="content">Content</Label>
        <Textarea
          id="content"
          name="content"
          required
          rows={8}
          value={noticeContent}
          onChange={(e) => setNoticeContent(e.target.value)}
        />
      </div>
      <Button type="button" variant="outline" className="w-full" onClick={handleSummarize} disabled={isSummarizing || !noticeContent}>
        {isSummarizing ? <Loader2 className="animate-spin mr-2" /> : <Sparkles className="mr-2 h-4 w-4 text-accent-foreground" />}
        Generate AI Summary
      </Button>
      {summary && (
        <div className="space-y-2">
          <Label htmlFor="summary">AI Generated Summary (Editable)</Label>
          <Textarea 
            id="summary" 
            name="summary" 
            value={summary} 
            onChange={(e) => setSummary(e.target.value)}
            rows={4} 
            className="bg-muted" 
          />
        </div>
      )}
      <SubmitButton />
      {formState?.message && <p className="text-sm text-green-600 mt-2">{formState.message}</p>}
    </form>
  );
}
