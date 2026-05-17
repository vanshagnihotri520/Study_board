import { Flame, Trophy, Target, BookOpen, Clock } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"

export default function DashboardPage() {
  return (
    <div className="flex flex-col min-h-screen py-10 bg-muted/20">
      <div className="container mx-auto px-4 md:px-8 max-w-6xl">
        <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold">Welcome back, Student!</h1>
            <p className="text-muted-foreground mt-2">Here's your study progress for this week.</p>
          </div>
          <div className="flex items-center gap-4 bg-card px-4 py-2 rounded-lg border shadow-sm">
            <div className="flex items-center gap-2">
              <Flame className="h-5 w-5 text-orange-500" />
              <span className="font-bold">5 Day Streak</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Syllabus Completed</CardTitle>
              <Target className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">34%</div>
              <Progress value={34} className="mt-3 h-2" />
              <p className="text-xs text-muted-foreground mt-3">+2% from last week</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Study Time</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">12h 30m</div>
              <div className="flex items-center gap-2 mt-3">
                <span className="text-xs font-medium px-2 py-1 bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 rounded-full">
                  +1.5h
                </span>
                <span className="text-xs text-muted-foreground">vs last week</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Mock Tests Taken</CardTitle>
              <Trophy className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">4</div>
              <p className="text-xs text-muted-foreground mt-3">Average Score: 78%</p>
              <Button variant="link" className="px-0 h-auto mt-1 text-xs">View Performance <span className="ml-1">→</span></Button>
            </CardContent>
          </Card>
        </div>

        <h2 className="text-2xl font-bold mb-4">Resume Learning</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Card className="hover:border-primary/50 transition-colors cursor-pointer">
            <CardHeader className="pb-2">
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-blue-500/10 rounded-lg text-blue-500">
                    <BookOpen className="h-4 w-4" />
                  </div>
                  <span className="text-sm font-medium">Physics</span>
                </div>
                <span className="text-xs font-medium bg-muted px-2 py-1 rounded-full">CBSE</span>
              </div>
              <CardTitle className="text-lg mt-4">Electrostatic Potential</CardTitle>
            </CardHeader>
            <CardContent>
              <Progress value={60} className="h-2 mb-2" />
              <p className="text-xs text-muted-foreground">Chapter 2 • 60% Completed</p>
            </CardContent>
          </Card>
          
          <Card className="hover:border-primary/50 transition-colors cursor-pointer">
            <CardHeader className="pb-2">
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-purple-500/10 rounded-lg text-purple-500">
                    <BookOpen className="h-4 w-4" />
                  </div>
                  <span className="text-sm font-medium">Chemistry</span>
                </div>
                <span className="text-xs font-medium bg-muted px-2 py-1 rounded-full">CBSE</span>
              </div>
              <CardTitle className="text-lg mt-4">Solutions</CardTitle>
            </CardHeader>
            <CardContent>
              <Progress value={15} className="h-2 mb-2" />
              <p className="text-xs text-muted-foreground">Chapter 2 • 15% Completed</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
