"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ChevronDown, ChevronUp } from "lucide-react"

const faqs = [
  {
    question: "Is this tool a bot? Is the Wplace converter safe to use?",
    answer:
      "Absolutely not. The Wplace TOS prohibits automation. Our Wplace converter is designed as a 100% compliant assistance tool. It does not interact with Wplace in any way. It simply creates a visual guide for you. Using this Wplace converter is completely safe.",
  },
  {
    question: "Why do colors look different after using the Wplace converter?",
    answer:
      "This is the core function of our color converter Wplace feature! The Wplace canvas has a limited set of colors. Your original image contains thousands of colors that don't exist in Wplace. Our Wplace converter intelligently maps every pixel to the closest available color, ensuring your artwork is accurate within the game's rules.",
  },
  {
    question: "Does this Wplace converter save my images?",
    answer:
      "No, never. Privacy is a top priority. Our Wplace converter operates entirely within your web browser. When you upload an image, it is processed locally on your computer. It is never sent to our servers.",
  },
  {
    question: "How is this Wplace converter better than a generic pixel art converter?",
    answer:
      "A generic pixel art converter doesn't understand Wplace's unique, strict constraints. Our Wplace converter is superior because it uses the exact Wplace color palettes, is purpose-built for artists' needs (like a free-color-only mode), and is designed from the ground up to be compliant with Wplace rules. For serious projects, a specialized Wplace converter is essential.",
  },
  {
    question: "Can I use this for team projects?",
    answer:
      "Yes! The converter is built with teamwork in mind. You can export templates that are compatible with popular overlay scripts, making it easy to coordinate with your team and assign different sections to team members.",
  },
  {
    question: "What image formats are supported?",
    answer:
      "The converter supports all common image formats including PNG, JPG, JPEG, GIF, and WebP. For best results, we recommend using PNG files with transparent backgrounds when needed.",
  },
]

export default function FAQ() {
  const [openItems, setOpenItems] = useState<Set<number>>(new Set())

  const toggleItem = (index: number) => {
    const newOpenItems = new Set(openItems)
    if (newOpenItems.has(index)) {
      newOpenItems.delete(index)
    } else {
      newOpenItems.add(index)
    }
    setOpenItems(newOpenItems)
  }

  return (
    <section id="faq" className="py-16 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Frequently Asked Questions</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Get answers to the most common questions about our Wplace converter
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <Card key={index} className="overflow-hidden">
              <CardHeader
                className="cursor-pointer hover:bg-muted/50 transition-colors"
                onClick={() => toggleItem(index)}
              >
                <div className="flex items-center justify-between">
                  <CardTitle className="text-left text-lg font-semibold">{faq.question}</CardTitle>
                  {openItems.has(index) ? (
                    <ChevronUp className="h-5 w-5 text-muted-foreground" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-muted-foreground" />
                  )}
                </div>
              </CardHeader>
              {openItems.has(index) && (
                <CardContent className="pt-0">
                  <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                </CardContent>
              )}
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
