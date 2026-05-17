import { HeroSection } from "@/components/home/HeroSection"
import { BoardSelection } from "@/components/home/BoardSelection"
import { TrendingPapers } from "@/components/home/TrendingPapers"

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <HeroSection />
      <BoardSelection />
      <TrendingPapers />
    </div>
  )
}
