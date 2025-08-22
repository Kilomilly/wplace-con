"use client"

import React, { useState, useRef, useCallback, useEffect } from "react"

import Header from "@/components/header"
import Footer from "@/components/footer"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import {
  ArrowDown,
  Upload,
  Download,
  Copy,
  Eye,
  EyeOff,
  RotateCcw,
  Palette,
  Shield,
  Zap,
  Users,
  ChevronDown,
  ChevronUp,
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"

// Wplace color palettes (from original WplaceConverter)
const FREE_COLORS = [
  { id: 1, name: "Black", rgb: [0, 0, 0], hex: "#000000" },
  { id: 2, name: "Dark Gray", rgb: [60, 60, 60], hex: "#3c3c3c" },
  { id: 3, name: "Gray", rgb: [120, 120, 120], hex: "#787878" },
  { id: 4, name: "Light Gray", rgb: [210, 210, 210], hex: "#d2d2d2" },
  { id: 5, name: "White", rgb: [255, 255, 255], hex: "#ffffff" },
  { id: 6, name: "Deep Red", rgb: [96, 0, 24], hex: "#600018" },
  { id: 7, name: "Red", rgb: [237, 28, 36], hex: "#ed1c24" },
  { id: 8, name: "Orange", rgb: [255, 127, 39], hex: "#ff7f27" },
  { id: 9, name: "Gold", rgb: [246, 170, 9], hex: "#f6aa09" },
  { id: 10, name: "Yellow", rgb: [249, 221, 59], hex: "#f9dd3b" },
  { id: 11, name: "Light Yellow", rgb: [255, 250, 188], hex: "#fffabc" },
  { id: 12, name: "Dark Green", rgb: [14, 185, 104], hex: "#0eb968" },
  { id: 13, name: "Green", rgb: [19, 230, 123], hex: "#13e67b" },
  { id: 14, name: "Light Green", rgb: [135, 255, 94], hex: "#87ff5e" },
  { id: 15, name: "Dark Teal", rgb: [12, 129, 110], hex: "#0c816e" },
  { id: 16, name: "Teal", rgb: [16, 174, 166], hex: "#10aea6" },
  { id: 17, name: "Light Teal", rgb: [19, 225, 190], hex: "#13e1be" },
  { id: 18, name: "Cyan", rgb: [96, 247, 242], hex: "#60f7f2" },
  { id: 19, name: "Dark Blue", rgb: [40, 80, 158], hex: "#28509e" },
  { id: 20, name: "Blue", rgb: [64, 147, 228], hex: "#4093e4" },
  { id: 21, name: "Indigo", rgb: [107, 80, 246], hex: "#6b50f6" },
  { id: 22, name: "Light Indigo", rgb: [153, 177, 251], hex: "#99b1fb" },
  { id: 23, name: "Dark Purple", rgb: [120, 12, 153], hex: "#780c99" },
  { id: 24, name: "Purple", rgb: [170, 56, 185], hex: "#aa38b9" },
  { id: 25, name: "Light Purple", rgb: [224, 159, 249], hex: "#e09ff9" },
  { id: 26, name: "Dark Pink", rgb: [203, 0, 122], hex: "#cb007a" },
  { id: 27, name: "Pink", rgb: [236, 31, 128], hex: "#ec1f80" },
  { id: 28, name: "Light Pink", rgb: [243, 141, 169], hex: "#f38da9" },
  { id: 29, name: "Dark Brown", rgb: [104, 70, 52], hex: "#684634" },
  { id: 30, name: "Brown", rgb: [149, 104, 42], hex: "#95682a" },
  { id: 31, name: "Beige", rgb: [248, 178, 119], hex: "#f8b277" },
]

const PAID_COLORS = [
  { id: 33, name: "Medium Gray", rgb: [170, 170, 170], hex: "#aaaaaa" },
  { id: 34, name: "Dark Red", rgb: [165, 14, 30], hex: "#a50e1e" },
  { id: 35, name: "Light Red", rgb: [250, 128, 114], hex: "#fa8072" },
  { id: 36, name: "Dark Orange", rgb: [228, 92, 26], hex: "#e45c1a" },
  { id: 37, name: "Dark Goldenrod", rgb: [156, 132, 49], hex: "#9c8431" },
  { id: 38, name: "Goldenrod", rgb: [197, 173, 49], hex: "#c5ad31" },
  { id: 39, name: "Light Goldenrod", rgb: [232, 212, 95], hex: "#e8d45f" },
  { id: 40, name: "Dark Olive", rgb: [74, 107, 58], hex: "#4a6b3a" },
  { id: 41, name: "Olive", rgb: [90, 148, 74], hex: "#5a944a" },
  { id: 42, name: "Light Olive", rgb: [132, 197, 115], hex: "#84c573" },
  { id: 43, name: "Dark Cyan", rgb: [15, 121, 159], hex: "#0f799f" },
  { id: 44, name: "Light Cyan", rgb: [187, 250, 242], hex: "#bbfaf2" },
  { id: 45, name: "Light Blue", rgb: [125, 199, 255], hex: "#7dc7ff" },
  { id: 46, name: "Dark Indigo", rgb: [77, 49, 184], hex: "#4d31b8" },
  { id: 47, name: "Dark Slate Blue", rgb: [74, 66, 132], hex: "#4a4284" },
  { id: 48, name: "Slate Blue", rgb: [122, 113, 196], hex: "#7a71c4" },
  { id: 49, name: "Light Slate Blue", rgb: [181, 174, 241], hex: "#b5aef1" },
  { id: 50, name: "Dark Peach", rgb: [155, 82, 73], hex: "#9b5249" },
  { id: 51, name: "Peach", rgb: [209, 128, 120], hex: "#d18078" },
  { id: 52, name: "Light Peach", rgb: [250, 182, 164], hex: "#fab6a4" },
  { id: 53, name: "Light Brown", rgb: [219, 164, 99], hex: "#dba463" },
  { id: 54, name: "Dark Tan", rgb: [123, 99, 82], hex: "#7b6352" },
  { id: 55, name: "Tan", rgb: [156, 132, 107], hex: "#9c846b" },
  { id: 56, name: "Light Tan", rgb: [214, 181, 148], hex: "#d6b594" },
  { id: 57, name: "Dark Beige", rgb: [209, 128, 81], hex: "#d18051" },
  { id: 58, name: "Light Beige", rgb: [255, 197, 165], hex: "#ffc5a5" },
  { id: 59, name: "Dark Stone", rgb: [109, 100, 63], hex: "#6d643f" },
  { id: 60, name: "Stone", rgb: [148, 140, 107], hex: "#948c6b" },
  { id: 61, name: "Light Stone", rgb: [205, 197, 158], hex: "#cdc59e" },
  { id: 62, name: "Dark Slate", rgb: [51, 57, 65], hex: "#333941" },
  { id: 63, name: "Slate", rgb: [109, 117, 141], hex: "#6d758d" },
  { id: 64, name: "Light Slate", rgb: [179, 185, 209], hex: "#b3b9d1" },
]

export default function Page() {
  // Hero behavior
  const scrollToConverter = () => {
    const el = document.getElementById("converter")
    if (el) el.scrollIntoView({ behavior: "smooth" })
  }

  // Converter state and helpers (from original WplaceConverter)
  const [image, setImage] = useState<HTMLImageElement | null>(null)
  const [scale, setScale] = useState([1])
  const [zoom, setZoom] = useState([1])

  const defaultAdjustments = {
    pixelSize: [1],
    brightness: [0],
    contrast: [0],
    saturation: [0],
  }

  const [pixelSize, setPixelSize] = useState(defaultAdjustments.pixelSize)
  const [brightness, setBrightness] = useState(defaultAdjustments.brightness)
  const [contrast, setContrast] = useState(defaultAdjustments.contrast)
  const [saturation, setSaturation] = useState(defaultAdjustments.saturation)

  const [dithering, setDithering] = useState(true)
  const [hideSemiTransparent, setHideSemiTransparent] = useState(false)
  const [showColorControls, setShowColorControls] = useState(false)
  const [enabledFreeColors, setEnabledFreeColors] = useState<Set<number>>(new Set(FREE_COLORS.map((c) => c.id)))
  const [enabledPaidColors, setEnabledPaidColors] = useState<Set<number>>(new Set())
  const [showFreeColors, setShowFreeColors] = useState(true)
  const [showPaidColors, setShowPaidColors] = useState(true)

  const canvasRef = useRef<HTMLCanvasElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const { toast } = useToast()

  const resetAllAdjustments = useCallback(() => {
    setPixelSize(defaultAdjustments.pixelSize)
    setBrightness(defaultAdjustments.brightness)
    setContrast(defaultAdjustments.contrast)
    setSaturation(defaultAdjustments.saturation)

    toast({
      title: "Reset Complete",
      description: "All adjustments have been reset to default values.",
    })
  }, [toast])

  const adjustBrightness = useCallback((imageData: ImageData, brightnessValue: number) => {
    const data = imageData.data
    const offset = (brightnessValue / 100) * 255
    for (let i = 0; i < data.length; i += 4) {
      data[i] = Math.max(0, Math.min(255, data[i] + offset))
      data[i + 1] = Math.max(0, Math.min(255, data[i + 1] + offset))
      data[i + 2] = Math.max(0, Math.min(255, data[i + 2] + offset))
    }
    return imageData
  }, [])

  const adjustContrast = useCallback((imageData: ImageData, contrastValue: number) => {
    const data = imageData.data
    const factor = (259 * (contrastValue + 255)) / (255 * (259 - contrastValue))
    for (let i = 0; i < data.length; i += 4) {
      data[i] = Math.max(0, Math.min(255, factor * (data[i] - 128) + 128))
      data[i + 1] = Math.max(0, Math.min(255, factor * (data[i + 1] - 128) + 128))
      data[i + 2] = Math.max(0, Math.min(255, factor * (data[i + 2] - 128) + 128))
    }
    return imageData
  }, [])

  const adjustSaturation = useCallback((imageData: ImageData, saturationValue: number) => {
    const data = imageData.data
    const s = 1 + saturationValue / 100
    const lr = 0.2126,
      lg = 0.7152,
      lb = 0.0722
    for (let i = 0; i < data.length; i += 4) {
      const r = data[i] / 255
      const g = data[i + 1] / 255
      const b = data[i + 2] / 255
      const newR = (lr + (1 - lr) * s) * r + (lg - lg * s) * g + (lb - lb * s) * b
      const newG = (lr - lr * s) * r + (lg + (1 - lg) * s) * g + (lb - lb * s) * b
      const newB = (lr - lr * s) * r + (lg - lg * s) * g + (lb + (1 - lb) * s) * b
      data[i] = Math.max(0, Math.min(255, newR * 255))
      data[i + 1] = Math.max(0, Math.min(255, newG * 255))
      data[i + 2] = Math.max(0, Math.min(255, newB * 255))
    }
    return imageData
  }, [])

  const pixelate = useCallback(
    (srcCtx: CanvasRenderingContext2D, dstCtx: CanvasRenderingContext2D, pixelSizeValue: number) => {
      const { width, height } = srcCtx.canvas
      const src = srcCtx.getImageData(0, 0, width, height)
      const dst = dstCtx.createImageData(width, height)
      const S = pixelSizeValue
      for (let y = 0; y < height; y += S) {
        for (let x = 0; x < width; x += S) {
          let r = 0,
            g = 0,
            b = 0,
            a = 0,
            count = 0
          for (let j = 0; j < S && y + j < height; j++) {
            for (let i = 0; i < S && x + i < width; i++) {
              const idx = ((y + j) * width + (x + i)) * 4
              r += src.data[idx]
              g += src.data[idx + 1]
              b += src.data[idx + 2]
              a += src.data[idx + 3]
              count++
            }
          }
          r = (r / count) | 0
          g = (g / count) | 0
          b = (b / count) | 0
          a = (a / count) | 0
          for (let j = 0; j < S && y + j < height; j++) {
            for (let i = 0; i < S && x + i < width; i++) {
              const idx = ((y + j) * width + (x + i)) * 4
              dst.data[idx] = r
              dst.data[idx + 1] = g
              dst.data[idx + 2] = b
              dst.data[idx + 3] = a
            }
          }
        }
      }
      dstCtx.putImageData(dst, 0, 0)
    },
    [],
  )

  const handleFileUpload = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return
    const img = new Image()
    img.onload = () => {
      setImage(img)
      processImage(img)
    }
    img.src = URL.createObjectURL(file)
  }, [])

  const processImage = useCallback(
    (img: HTMLImageElement) => {
      const canvas = canvasRef.current
      if (!canvas) return
      const ctx = canvas.getContext("2d")
      if (!ctx) return
      const scaleFactor = scale[0]
      const width = Math.floor(img.width * scaleFactor)
      const height = Math.floor(img.height * scaleFactor)
      canvas.width = width
      canvas.height = height
      ctx.imageSmoothingEnabled = false
      ctx.drawImage(img, 0, 0, width, height)
      let imageData = ctx.getImageData(0, 0, width, height)
      if (brightness[0] !== 0) imageData = adjustBrightness(imageData, brightness[0])
      if (contrast[0] !== 0) imageData = adjustContrast(imageData, contrast[0])
      if (saturation[0] !== 0) imageData = adjustSaturation(imageData, saturation[0])
      ctx.putImageData(imageData, 0, 0)
      if (pixelSize[0] > 1) {
        const tempCanvas = document.createElement("canvas")
        tempCanvas.width = width
        tempCanvas.height = height
        const tempCtx = tempCanvas.getContext("2d")
        if (tempCtx) {
          tempCtx.drawImage(canvas, 0, 0)
          pixelate(tempCtx, ctx, pixelSize[0])
        }
      }
      imageData = ctx.getImageData(0, 0, width, height)
      const data = imageData.data
      const enabledColors = [
        ...(showFreeColors ? FREE_COLORS.filter((c) => enabledFreeColors.has(c.id)) : []),
        ...(showPaidColors ? PAID_COLORS.filter((c) => enabledPaidColors.has(c.id)) : []),
      ]
      for (let i = 0; i < data.length; i += 4) {
        const r = data[i]
        const g = data[i + 1]
        const b = data[i + 2]
        const a = data[i + 3]
        if (hideSemiTransparent && a < 255) {
          data[i + 3] = 0
          continue
        }
        if (enabledColors.length === 0) continue
        let nearestColor = enabledColors[0]
        let minDistance = Number.POSITIVE_INFINITY
        for (const color of enabledColors) {
          const distance = Math.sqrt(
            Math.pow(r - color.rgb[0], 2) + Math.pow(g - color.rgb[1], 2) + Math.pow(b - color.rgb[2], 2),
          )
          if (distance < minDistance) {
            minDistance = distance
            nearestColor = color
          }
        }
        data[i] = nearestColor.rgb[0]
        data[i + 1] = nearestColor.rgb[1]
        data[i + 2] = nearestColor.rgb[2]
      }
      ctx.putImageData(imageData, 0, 0)
    },
    [
      scale,
      pixelSize,
      brightness,
      contrast,
      saturation,
      adjustBrightness,
      adjustContrast,
      adjustSaturation,
      pixelate,
      dithering,
      hideSemiTransparent,
      enabledFreeColors,
      enabledPaidColors,
      showFreeColors,
      showPaidColors,
    ],
  )

  const handleDownload = () => {
    const canvas = canvasRef.current
    if (!canvas) return
    const link = document.createElement("a")
    link.download = "wplace-converted.png"
    link.href = canvas.toDataURL()
    link.click()
    toast({ title: "Downloaded!", description: "Your converted image has been downloaded." })
  }

  const handleCopyToClipboard = async () => {
    const canvas = canvasRef.current
    if (!canvas) return
    try {
      canvas.toBlob(async (blob) => {
        if (blob) {
          const item: any = typeof ClipboardItem !== "undefined" ? new (ClipboardItem as any)({ "image/png": blob }) : null
          if (item && navigator.clipboard && (navigator.clipboard as any).write) {
            await (navigator.clipboard as any).write([item])
            toast({ title: "Copied!", description: "Image copied to clipboard." })
          }
        }
      })
    } catch (error) {
      toast({ title: "Error", description: "Failed to copy to clipboard.", variant: "destructive" as any })
    }
  }

  const toggleAllFreeColors = (enabled: boolean) => {
    setEnabledFreeColors(enabled ? new Set(FREE_COLORS.map((c) => c.id)) : new Set())
  }
  const toggleAllPaidColors = (enabled: boolean) => {
    setEnabledPaidColors(enabled ? new Set(PAID_COLORS.map((c) => c.id)) : new Set())
  }
  const toggleFreeColor = (colorId: number) => {
    const newSet = new Set(enabledFreeColors)
    newSet.has(colorId) ? newSet.delete(colorId) : newSet.add(colorId)
    setEnabledFreeColors(newSet)
  }
  const togglePaidColor = (colorId: number) => {
    const newSet = new Set(enabledPaidColors)
    newSet.has(colorId) ? newSet.delete(colorId) : newSet.add(colorId)
    setEnabledPaidColors(newSet)
  }

  useEffect(() => {
    if (image) processImage(image)
  }, [image, processImage])

  const featureItems = [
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
  ]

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
  ]

  return (
    <main>
      <Header />

      {/* Hero */}
      <section className="relative py-20 lg:py-32 bg-gradient-to-br from-background via-card to-muted">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-block mb-6 px-4 py-2 bg-primary/10 rounded-full">
              <span className="pixel-font text-sm text-primary">✨ PIXEL PERFECT</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Transform Images to <span className="pixel-font text-primary">PIXEL ART</span>
              <br /> for Wplace Canvas
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
              Convert any image into a pixel-perfect Wplace blueprint using official colors. Fast, private, and compliant—no bots.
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

      {/* Converter */}
      <section id="converter" className="py-16 bg-muted">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">
              <span className="pixel-font text-primary">WPLACE CONVERTER</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Upload your image and convert it to pixel art using official Wplace colors.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Controls Panel */}
            <div className="lg:col-span-1 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Upload className="h-5 w-5" /> Upload Image
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div
                    className="border-2 border-dashed border-border rounded-lg p-8 text-center cursor-pointer hover:border-primary transition-colors"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <Upload className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground mb-2">Click, paste or drag & drop</p>
                    <p className="text-xs text-muted-foreground">PNG, JPG up to 10MB</p>
                  </div>
                  <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <Label className="text-sm font-medium mb-2 block">Scale: {scale[0].toFixed(2)}x</Label>
                    <Slider value={scale} onValueChange={setScale} min={0.1} max={5} step={0.1} className="w-full" />
                  </div>

                  <Card className="bg-muted">
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-base">Image Adjustments</CardTitle>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={resetAllAdjustments}
                          className="h-8 px-3 text-xs bg-transparent"
                        >
                          <RotateCcw className="h-3 w-3 mr-1" />
                          Reset All
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4 pt-0">
                      <div>
                        <Label className="text-sm font-medium mb-2 block">Brightness: {brightness[0]}</Label>
                        <Slider
                          value={brightness}
                          onValueChange={setBrightness}
                          min={-100}
                          max={100}
                          step={1}
                          className="w-full"
                        />
                        <p className="text-xs text-muted-foreground mt-1">Adjust overall brightness</p>
                      </div>

                      <div>
                        <Label className="text-sm font-medium mb-2 block">Contrast: {contrast[0]}</Label>
                        <Slider
                          value={contrast}
                          onValueChange={setContrast}
                          min={-100}
                          max={100}
                          step={1}
                          className="w-full"
                        />
                        <p className="text-xs text-muted-foreground mt-1">Adjust contrast around middle gray</p>
                      </div>

                      <div>
                        <Label className="text-sm font-medium mb-2 block">Saturation: {saturation[0]}</Label>
                        <Slider
                          value={saturation}
                          onValueChange={setSaturation}
                          min={-100}
                          max={100}
                          step={1}
                          className="w-full"
                        />
                        <p className="text-xs text-muted-foreground mt-1">Adjust color intensity</p>
                      </div>

                      <div>
                        <Label className="text-sm font-medium mb-2 block">Pixel Size: {pixelSize[0]}px</Label>
                        <Slider
                          value={pixelSize}
                          onValueChange={setPixelSize}
                          min={1}
                          max={32}
                          step={1}
                          className="w-full"
                        />
                        <p className="text-xs text-muted-foreground mt-1">Creates mosaic/pixelated effect</p>
                      </div>
                    </CardContent>
                  </Card>

                  <div className="flex items-center justify-between">
                    <Label htmlFor="dithering" className="text-sm font-medium">
                      Dithering (Recommended)
                    </Label>
                    <Switch id="dithering" checked={dithering} onCheckedChange={setDithering} />
                  </div>

                  <div className="flex items-center justify-between">
                    <Label htmlFor="transparent" className="text-sm font-medium">
                      Hide Semi-Transparent
                    </Label>
                    <Switch id="transparent" checked={hideSemiTransparent} onCheckedChange={setHideSemiTransparent} />
                  </div>

                  <div className="flex items-center justify-between">
                    <Label htmlFor="color-controls" className="text-sm font-medium">
                      Show Color Controls
                    </Label>
                    <Switch id="color-controls" checked={showColorControls} onCheckedChange={setShowColorControls} />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Canvas Panel */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle>Preview</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-muted rounded-lg p-4 mb-4">
                    <div className="overflow-auto max-h-96 border border-border rounded">
                      <canvas
                        ref={canvasRef}
                        className="max-w-full h-auto"
                        style={{
                          imageRendering: "pixelated",
                          transform: `scale(${zoom[0]})`,
                          transformOrigin: "top left",
                        }}
                      />
                    </div>
                  </div>

                  <div className="mb-4">
                    <Label className="text-sm font-medium mb-2 block">Zoom: {zoom[0].toFixed(2)}x</Label>
                    <Slider value={zoom} onValueChange={setZoom} min={0.1} max={5} step={0.1} className="w-full" />
                    <p className="text-xs text-muted-foreground mt-1">Ctrl + Scroll to zoom</p>
                  </div>

                  <div className="flex gap-2">
                    <Button onClick={handleDownload} disabled={!image}>
                      <Download className="h-4 w-4 mr-2" />
                      Download
                    </Button>
                    <Button variant="outline" onClick={handleCopyToClipboard} disabled={!image}>
                      <Copy className="h-4 w-4 mr-2" />
                      Copy to Clipboard
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Color Palettes */}
          {showColorControls && (
            <div className="mt-8 space-y-6">
              {/* Free Colors */}
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-secondary text-lg">Free Colors</CardTitle>
                    <Button variant="ghost" size="sm" onClick={() => setShowFreeColors(!showFreeColors)}>
                      {showFreeColors ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="flex flex-wrap gap-2 mb-3">
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-xs h-7 px-2 bg-transparent"
                      onClick={() => toggleAllFreeColors(true)}
                    >
                      Select All
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-xs h-7 px-2 bg-transparent"
                      onClick={() => toggleAllFreeColors(false)}
                    >
                      Unselect All
                    </Button>
                  </div>
                  {showFreeColors && (
                    <div className="grid grid-cols-8 sm:grid-cols-10 md:grid-cols-12 lg:grid-cols-8 xl:grid-cols-10 gap-1.5">
                      {FREE_COLORS.map((color) => (
                        <button
                          key={color.id}
                                                  className={`w-6 h-6 sm:w-7 sm:h-7 rounded border-2 transition-all ${
                          enabledFreeColors.has(color.id)
                            ? "border-primary scale-110 shadow-sm"
                            : "border-border hover:border-primary/50 hover:scale-105"
                        }`}
                          style={{ backgroundColor: color.hex }}
                          onClick={() => toggleFreeColor(color.id)}
                          title={color.name}
                        />
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Paid Colors */}
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-primary text-lg">Paid Colors</CardTitle>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded">2000💧 each</span>
                      <Button variant="ghost" size="sm" onClick={() => setShowPaidColors(!showPaidColors)}>
                        {showPaidColors ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="flex flex-wrap gap-2 mb-3">
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-xs h-7 px-2 bg-transparent"
                      onClick={() => toggleAllPaidColors(true)}
                    >
                      Select All 💧
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-xs h-7 px-2 bg-transparent"
                      onClick={() => toggleAllPaidColors(false)}
                    >
                      Unselect All
                    </Button>
                  </div>
                  {showPaidColors && (
                    <div className="grid grid-cols-8 sm:grid-cols-10 md:grid-cols-12 lg:grid-cols-8 xl:grid-cols-10 gap-1.5">
                      {PAID_COLORS.map((color) => (
                        <button
                          key={color.id}
                                                  className={`w-6 h-6 sm:w-7 sm:h-7 rounded border-2 transition-all ${
                          enabledPaidColors.has(color.id)
                            ? "border-primary scale-110 shadow-sm"
                            : "border-border hover:border-primary/50 hover:scale-105"
                        }`}
                          style={{ backgroundColor: color.hex }}
                          onClick={() => togglePaidColor(color.id)}
                          title={color.name}
                        />
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-16 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">
              Core Features: Your New Favorite <span className="pixel-font text-primary">PIXEL TOOL</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              This Wplace converter is a lean, effective tool that respects the rules of Wplace and the needs of its creators.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featureItems.map((feature, index) => (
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

      {/* FAQ */}
      <section id="faq" className="py-16 bg-muted">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Frequently Asked Questions</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Get answers to the most common questions about our Wplace converter
            </p>
          </div>
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} title={faq.question}>
                {faq.answer}
              </AccordionItem>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

function AccordionItem({ title, children }: { title: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false)
  return (
    <Card className="overflow-hidden">
      <CardHeader
        className="cursor-pointer hover:bg-muted transition-colors"
        onClick={() => setOpen(!open)}
      >
        <div className="flex items-center justify-between">
          <CardTitle className="text-left text-lg font-semibold">{title}</CardTitle>
          {open ? (
            <ChevronUp className="h-5 w-5 text-muted-foreground" />
          ) : (
            <ChevronDown className="h-5 w-5 text-muted-foreground" />
          )}
        </div>
      </CardHeader>
      {open && (
        <CardContent className="pt-0">
          <p className="text-muted-foreground leading-relaxed">{children}</p>
        </CardContent>
      )}
    </Card>
  )
}
