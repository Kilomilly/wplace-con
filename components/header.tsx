"use client"

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-background/95 border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center">
            <h1 className="text-xl text-primary">WPLACE CONVERTER</h1>
          </div>
          <nav className="hidden md:flex items-center space-x-6">
            <a href="#converter" className="text-foreground hover:text-primary transition-colors">
              Converter
            </a>
            <a href="#features" className="text-foreground hover:text-primary transition-colors">
              Features
            </a>
            <a href="#faq" className="text-foreground hover:text-primary transition-colors">
              FAQ
            </a>
          </nav>
        </div>
      </div>
    </header>
  )
}
