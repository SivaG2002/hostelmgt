import { NoticeForm } from "@/components/admin/notice-form";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { notices } from "@/lib/data";

export default function AdminNoticesPage() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      <div className="md:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle>Create New Notice</CardTitle>
            <CardDescription>Post an announcement for all students. Use the AI summary feature for a quick overview.</CardDescription>
          </CardHeader>
          <CardContent>
            <NoticeForm />
          </CardContent>
        </Card>
      </div>
      <div className="md:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle>Posted Notices</CardTitle>
            <CardDescription>All previously posted notices.</CardDescription>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible className="w-full">
              {notices.map(notice => (
                <AccordionItem value={notice.id} key={notice.id}>
                  <AccordionTrigger>
                    <div className="flex justify-between w-full pr-4">
                      <span className="text-left">{notice.title}</span>
                      <span className="text-sm text-muted-foreground flex-shrink-0 ml-4">{notice.date}</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="space-y-4">
                    <p className="text-sm whitespace-pre-wrap">{notice.content}</p>
                    <div>
                      <h4 className="font-semibold text-sm mb-1">AI Summary:</h4>
                      <p className="text-sm text-muted-foreground p-3 bg-muted rounded-md">{notice.summary}</p>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
                {notices.length === 0 && <p className="text-muted-foreground text-center p-4">No notices have been posted yet.</p>}
            </Accordion>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
