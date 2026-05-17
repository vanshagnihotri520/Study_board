import Link from "next/link"
import { ArrowLeft, FileText, FileQuestion, PlayCircle, Download } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const chapters = [
  { id: "1", title: "Electric Charges and Fields" },
  { id: "2", title: "Electrostatic Potential and Capacitance" },
  { id: "3", title: "Current Electricity" },
  { id: "4", title: "Moving Charges and Magnetism" },
  { id: "5", title: "Magnetism and Matter" },
]

export default async function SubjectChaptersPage({
  params,
}: {
  params: Promise<{ board: string, subject: string }>
}) {
  const resolvedParams = await params;
  const boardId = resolvedParams.board.toUpperCase();
  const subjectName = resolvedParams.subject.charAt(0).toUpperCase() + resolvedParams.subject.slice(1);

  return (
    <div className="flex flex-col min-h-screen py-10 bg-muted/20">
      <div className="container mx-auto px-4 md:px-8 max-w-6xl">
        <div className="mb-8">
          <Button variant="ghost" asChild className="mb-4 -ml-4">
            <Link href={`/boards/${resolvedParams.board}`}>
              <ArrowLeft className="mr-2 h-4 w-4" /> Back to Subjects
            </Link>
          </Button>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-4xl font-bold">{subjectName} ({boardId})</h1>
              <p className="text-muted-foreground mt-2">
                Class 12 syllabus, notes, NCERT solutions, and PYQs.
              </p>
            </div>
            <Button size="lg">Start Mock Test</Button>
          </div>
        </div>

        <Tabs defaultValue="chapters" className="w-full">
          <TabsList className="mb-6 w-full justify-start overflow-x-auto h-auto py-2">
            <TabsTrigger value="chapters" className="text-base px-6 py-2">Chapters</TabsTrigger>
            <TabsTrigger value="pyq" className="text-base px-6 py-2">Previous Year Papers</TabsTrigger>
            <TabsTrigger value="syllabus" className="text-base px-6 py-2">Syllabus</TabsTrigger>
          </TabsList>
          
          <TabsContent value="chapters">
            <Accordion type="single" collapsible className="w-full space-y-4">
              {chapters.map((chapter, index) => (
                <AccordionItem key={chapter.id} value={chapter.id} className="bg-card rounded-xl border px-2 shadow-sm">
                  <AccordionTrigger className="hover:no-underline px-4 py-6">
                    <div className="flex items-center text-left">
                      <span className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold mr-4 shrink-0">
                        {index + 1}
                      </span>
                      <span className="font-semibold text-lg">{chapter.title}</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-4 pb-6 pt-2">
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                      <Button variant="outline" className="justify-start h-auto py-4">
                        <FileText className="mr-2 h-5 w-5 text-blue-500" />
                        <div className="flex flex-col items-start">
                          <span className="font-medium">Handwritten Notes</span>
                          <span className="text-xs text-muted-foreground">PDF Download</span>
                        </div>
                      </Button>
                      <Button variant="outline" className="justify-start h-auto py-4">
                        <FileQuestion className="mr-2 h-5 w-5 text-green-500" />
                        <div className="flex flex-col items-start">
                          <span className="font-medium">Important Qs</span>
                          <span className="text-xs text-muted-foreground">With Solutions</span>
                        </div>
                      </Button>
                      <Button variant="outline" className="justify-start h-auto py-4">
                        <PlayCircle className="mr-2 h-5 w-5 text-red-500" />
                        <div className="flex flex-col items-start">
                          <span className="font-medium">Video Lecture</span>
                          <span className="text-xs text-muted-foreground">One Shot</span>
                        </div>
                      </Button>
                      <Button variant="outline" className="justify-start h-auto py-4">
                        <Download className="mr-2 h-5 w-5 text-purple-500" />
                        <div className="flex flex-col items-start">
                          <span className="font-medium">NCERT Solutions</span>
                          <span className="text-xs text-muted-foreground">Chapter {index + 1}</span>
                        </div>
                      </Button>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </TabsContent>
          
          <TabsContent value="pyq">
            <Card>
              <CardHeader>
                <CardTitle>Previous Year Papers</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">Practice with actual board papers from the past 10 years.</p>
                {/* We'll populate this later */}
                <div className="text-center p-8 border border-dashed rounded-lg">
                  Papers will be loaded here.
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="syllabus">
            <Card>
              <CardHeader>
                <CardTitle>Course Syllabus</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center p-8 border border-dashed rounded-lg">
                  Syllabus content goes here.
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
