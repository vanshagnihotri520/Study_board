import Link from "next/link"
import { ArrowLeft, BookOpen, Calculator, Beaker, Globe, Landmark } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const subjects = [
  { id: "physics", name: "Physics", icon: BookOpen, color: "text-blue-500" },
  { id: "chemistry", name: "Chemistry", icon: Beaker, color: "text-purple-500" },
  { id: "math", name: "Mathematics", icon: Calculator, color: "text-red-500" },
  { id: "biology", name: "Biology", icon: Globe, color: "text-green-500" },
  { id: "english", name: "English", icon: BookOpen, color: "text-yellow-500" },
  { id: "economics", name: "Economics", icon: Landmark, color: "text-orange-500" },
]

export default async function BoardSubjectsPage({
  params,
}: {
  params: Promise<{ board: string }>
}) {
  const resolvedParams = await params;
  const boardId = resolvedParams.board.toUpperCase();

  return (
    <div className="flex flex-col min-h-screen py-10 bg-muted/20">
      <div className="container mx-auto px-4 md:px-8 max-w-6xl">
        <div className="mb-8">
          <Button variant="ghost" asChild className="mb-4 -ml-4">
            <Link href="/boards">
              <ArrowLeft className="mr-2 h-4 w-4" /> Back to Boards
            </Link>
          </Button>
          <h1 className="text-4xl font-bold">{boardId} Subjects</h1>
          <p className="text-muted-foreground mt-2">
            Select a subject to view chapters, notes, and previous year papers.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {subjects.map((subject) => (
            <Card key={subject.id} className="hover:border-primary/50 transition-colors cursor-pointer group">
              <Link href={`/boards/${resolvedParams.board}/${subject.id}`}>
                <CardHeader className="flex flex-row items-center gap-4 pb-2">
                  <div className={`p-3 rounded-xl bg-muted group-hover:bg-primary/10 transition-colors ${subject.color}`}>
                    <subject.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <CardTitle className="text-xl group-hover:text-primary transition-colors">
                      {subject.name}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    12 Chapters • 40+ Notes • 10 PYQs
                  </p>
                </CardContent>
              </Link>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
