"use client"

import * as React from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const boards = [
  {
    id: "cbse",
    name: "CBSE Board",
    description: "Central Board of Secondary Education",
    color: "bg-blue-500/10 text-blue-500 border-blue-500/20",
    hoverColor: "hover:border-blue-500",
  },
  {
    id: "up",
    name: "UP Board",
    description: "Uttar Pradesh State Board",
    color: "bg-purple-500/10 text-purple-500 border-purple-500/20",
    hoverColor: "hover:border-purple-500",
  },
  {
    id: "icse",
    name: "ICSE Board",
    description: "Indian Certificate of Secondary Education",
    color: "bg-cyan-500/10 text-cyan-500 border-cyan-500/20",
    hoverColor: "hover:border-cyan-500",
  }
]

export function BoardSelection() {
  return (
    <section className="py-16 bg-muted/30">
      <div className="container px-4 md:px-8 mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold tracking-tight mb-2">Select Your Board</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Get personalized content tailored to your specific curriculum and syllabus.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {boards.map((board, index) => (
            <motion.div
              key={board.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <Card className={`h-full transition-all duration-300 cursor-pointer ${board.hoverColor}`}>
                <CardHeader className="text-center pb-2">
                  <div className={`mx-auto w-16 h-16 rounded-full flex items-center justify-center mb-4 ${board.color}`}>
                    <span className="text-2xl font-bold">{board.name.charAt(0)}</span>
                  </div>
                  <CardTitle>{board.name}</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-sm text-muted-foreground mb-6">{board.description}</p>
                  <Button variant="outline" className="w-full" asChild>
                    <Link href={`/boards/${board.id}`}>
                      View Subjects
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
