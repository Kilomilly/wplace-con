import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Palette, Shield, Zap, Users, Download, Eye } from "lucide-react"

const features = [
  {
    icon: Palette,
    title: "Accurate Color Conversion",
    description:
      "Perfect color mapping to official Wplace shades, far surpassing basic pixel converters with precise color fidelity.",
  },
  {
    icon: Zap,
    title: "Instant Visual Guide",
    description:
      "Generated pixel images serve as your roadmap to success. Share with your team for coordinated collaboration.",
  },
  {
    icon: Shield,
    title: "100% Safe & Compliant",
    description:
      "Strictly adheres to Wplace Terms of Service by never automating pixel placement. Pure assistance tool for humans.",
  },
  {
    icon: Users,
    title: "Built for Teamwork",
    description:
      "Export templates compatible with popular overlay scripts. Break down designs for easy task delegation.",
  },
  {
    icon: Download,
    title: "Privacy First",
    description:
      "All processing happens locally in your browser. Your images are never uploaded or stored on our servers.",
  },
  {
    icon: Eye,
    title: "Mobile Optimized",
    description: "Fully responsive design works perfectly on any device. Create and contribute from anywhere, anytime.",
  },
]

function Features() {
  return (
    <section id="features" className="py-16 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">
            Core Features: Your New Favorite <span className="pixel-font text-primary">PIXEL TOOL</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            This Wplace converter is a lean, effective tool that respects the rules of Wplace and the needs of its
            creators. When you need reliable conversion, you need the right tool.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features
