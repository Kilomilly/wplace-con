"use client"

import { Button } from "@/components/ui/button"
import { ArrowDown } from "lucide-react"

export default function Hero() {
  const scrollToConverter = () => {
    document.getElementById("converter")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="relative py-20 lg:py-32 bg-gradient-to-br from-background via-card to-muted">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-block mb-6 px-4 py-2 bg-primary/10 rounded-full">
            <span className="pixel-font text-sm text-primary">✨ PIXEL PERFECT</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            Transform Images to <span className="pixel-font text-primary">PIXEL ART</span>
            <br />
            for Wplace Canvas
          </h1>

          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            Convert any image into a pixel-perfect Wplace blueprint using official colors. Fast, private, and
            compliant—no bots. Create your masterpiece plan in under a minute.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button size="lg" className="pixel-font text-lg px-8 py-6" onClick={scrollToConverter}>
              START CONVERTING
            </Button>
            <Button variant="outline" size="lg" className="px-8 py-6 bg-transparent">
              View Examples
            </Button>
          </div>

          <div className="animate-bounce">
            <ArrowDown className="h-6 w-6 mx-auto text-muted-foreground" />
          </div>
        </div>
      </div>

      {/* Decorative pixel grid background */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `
            linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)
          `,
            backgroundSize: "20px 20px",
          }}
        />
      </div>
    </section>
  )
}
