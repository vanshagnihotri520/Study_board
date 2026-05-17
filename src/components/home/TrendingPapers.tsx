"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Download, Eye, FileText } from "lucide-react"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const trendingPapers = [
  {
    id: 1,
    title: "CBSE Class 12 Physics 2023",
    subject: "Physics",
    board: "CBSE",
    downloads: "12k",
  },
  {
    id: 2,
    title: "UP Board Class 12 Math 2023",
    subject: "Mathematics",
    board: "UP Board",
    downloads: "9.5k",
  },
  {
    id: 3,
    title: "ICSE Class 12 Chemistry 2023",
    subject: "Chemistry",
    board: "ICSE",
    downloads: "8.2k",
  },
  {
    id: 4,
    title: "CBSE Class 12 Biology 2022",
    subject: "Biology",
    board: "CBSE",
    downloads: "15k",
  }
]

export function TrendingPapers() {
  return (
    <section className="py-16">
      <div className="container px-4 md:px-8 mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-4">
          <div>
            <h2 className="text-3xl font-bold tracking-tight mb-2">Trending Question Papers</h2>
            <p className="text-muted-foreground">Most downloaded previous year papers by students.</p>
          </div>
          <Button variant="ghost" className="text-primary hover:text-primary/80 hover:bg-primary/10">
            View All Papers <ArrowRightIcon className="ml-2 h-4 w-4" />
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trendingPapers.map((paper, index) => (
            <motion.div
              key={paper.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
            >
              <Card className="h-full flex flex-col hover:shadow-md transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start">
                    <div className="p-2 bg-primary/10 rounded-lg text-primary">
                      <FileText className="h-5 w-5" />
                    </div>
                    <span className="text-xs font-medium bg-muted px-2 py-1 rounded-full">
                      {paper.board}
                    </span>
                  </div>
                  <h3 className="font-semibold leading-tight mt-4 line-clamp-2">{paper.title}</h3>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground flex-grow pb-4">
                  Subject: <span className="font-medium text-foreground">{paper.subject}</span>
                </CardContent>
                <CardFooter className="pt-0 flex gap-2">
                  <Button variant="outline" size="sm" className="w-full text-xs">
                    <Eye className="mr-1 h-3 w-3" /> View
                  </Button>
                  <Button size="sm" className="w-full text-xs">
                    <Download className="mr-1 h-3 w-3" /> PDF
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ArrowRightIcon(props: React.ComponentProps<"svg">) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  )
}
