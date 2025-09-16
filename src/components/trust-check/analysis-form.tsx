'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { AtSign, LoaderCircle, Search } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const formSchema = z.object({
  handle: z.string().min(1, 'Please enter a social media handle or URL.'),
});

type AnalysisFormProps = {
  onAnalyze: (handle: string) => void;
  isPending: boolean;
};

export function AnalysisForm({ onAnalyze, isPending }: AnalysisFormProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      handle: '',
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    onAnalyze(values.handle);
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Start Your Analysis</CardTitle>
        <CardDescription>Enter a social media handle or profile URL to begin.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-4 sm:flex-row">
            <FormField
              control={form.control}
              name="handle"
              render={({ field }) => (
                <FormItem className="w-full">
                  <FormLabel className="sr-only">Social Media Handle</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <AtSign className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input placeholder="e.g., @username or https://platform.com/username" {...field} className="pl-9" />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isPending} className="w-full sm:w-auto">
              {isPending ? (
                <LoaderCircle className="animate-spin" />
              ) : (
                <Search />
              )}
              <span>Analyze</span>
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
