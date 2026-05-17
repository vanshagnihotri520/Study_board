import { BoardSelection } from "@/components/home/BoardSelection"

export default function BoardsPage() {
  return (
    <div className="flex flex-col min-h-screen py-10">
      <div className="container mx-auto px-4 md:px-8">
        <h1 className="text-4xl font-bold mb-8">All Boards</h1>
      </div>
      <BoardSelection />
    </div>
  )
}
