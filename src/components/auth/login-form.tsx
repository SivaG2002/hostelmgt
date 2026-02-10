'use client';

import { useFormStatus } from 'react-dom';
import { useActionState } from 'react';
import { login } from '@/actions/auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertCircle, Loader2 } from 'lucide-react';

const initialState = {
  message: '',
};

function SubmitButton({ children }: { children: React.ReactNode }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" aria-disabled={pending}>
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
      {pending ? 'Logging in...' : children}
    </Button>
  );
}

export function LoginForm() {
  const [state, formAction] = useActionState(login, initialState);

  return (
    <Tabs defaultValue="student" className="w-full">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="student">Student</TabsTrigger>
        <TabsTrigger value="admin">Admin</TabsTrigger>
      </TabsList>
      <TabsContent value="student" className="pt-4">
        <form action={formAction} className="space-y-4">
          <input type="hidden" name="role" value="student" />
          <div className="space-y-2">
            <Label htmlFor="student-email">Email</Label>
            <Input id="student-email" name="email" type="email" placeholder="alice@campus.com" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="student-password">Password</Label>
            <Input id="student-password" name="password" type="password" placeholder="password" required />
          </div>
          <SubmitButton>Login as Student</SubmitButton>
        </form>
      </TabsContent>
      <TabsContent value="admin" className="pt-4">
        <form action={formAction} className="space-y-4">
          <input type="hidden" name="role" value="admin" />
          <div className="space-y-2">
            <Label htmlFor="admin-email">Email</Label>
            <Input id="admin-email" name="email" type="email" placeholder="admin@campus.com" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="admin-password">Password</Label>
            <Input id="admin-password" name="password" type="password" placeholder="password" required />
          </div>
          <SubmitButton>Login as Admin</SubmitButton>
        </form>
      </TabsContent>
      {state?.message && (
        <Alert variant="destructive" className="mt-4">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Login Failed</AlertTitle>
          <AlertDescription>{state.message}</AlertDescription>
        </Alert>
      )}
    </Tabs>
  );
}
