import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { notices } from "@/lib/data";
import { Bell } from "lucide-react";

export default function StudentNoticesPage() {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Bell className="h-5 w-5 text-primary" />
                    Notice Board
                </CardTitle>
                <CardDescription>Important announcements and updates from the administration.</CardDescription>
            </CardHeader>
            <CardContent>
                 <Accordion type="single" collapsible className="w-full" defaultValue={notices[notices.length -1]?.id}>
                    {notices.slice().reverse().map(notice => (
                        <AccordionItem value={notice.id} key={notice.id}>
                        <AccordionTrigger>
                            <div className="flex justify-between w-full pr-4 items-center">
                                <span className="text-left font-semibold">{notice.title}</span>
                                <span className="text-sm text-muted-foreground flex-shrink-0 ml-4">{notice.date}</span>
                            </div>
                        </AccordionTrigger>
                        <AccordionContent className="space-y-4 pt-2">
                            <p className="text-base whitespace-pre-wrap leading-relaxed">{notice.content}</p>
                            <div className="p-4 bg-muted/50 rounded-lg">
                                <h4 className="font-semibold text-sm mb-2">AI Summary</h4>
                                <p className="text-sm text-muted-foreground">{notice.summary}</p>
                            </div>
                        </AccordionContent>
                        </AccordionItem>
                    ))}
                    {notices.length === 0 && <p className="text-muted-foreground text-center p-4">No notices to display.</p>}
                </Accordion>
            </CardContent>
        </Card>
    );
}
