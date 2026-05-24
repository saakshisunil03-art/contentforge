"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { 
  X, 
  Download, 
  RotateCcw, 
  Type, 
  Image as ImageIcon, 
  Crop, 
  Check, 
  Layers,
  Palette,
  Sun,
  Contrast,
  Aperture
} from "lucide-react"
import { toast } from "sonner"

interface ImageEditorProps {
  imageUrl: string
  onSave: (editedImageUrl: string) => void
  onClose: () => void
}

export default function ImageEditor({ imageUrl, onSave, onClose }: ImageEditorProps) {
  const [brightness, setBrightness] = useState(100)
  const [contrast, setContrast] = useState(100)
  const [saturation, setSaturation] = useState(100)
  const [grayscale, setGrayscale] = useState(0)
  const [sepia, setSepia] = useState(0)
  const [hueRotate, setHueRotate] = useState(0)
  const [blur, setBlur] = useState(0)
  const [textOverlay, setTextOverlay] = useState("")
  const [fontSize, setFontSize] = useState(24)
  const [textColor, setTextColor] = useState("#ffffff")
  
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const imageRef = useRef<HTMLImageElement>(null)

  useEffect(() => {
    const img = new Image()
    img.crossOrigin = "anonymous"
    img.src = imageUrl
    img.onload = () => {
      imageRef.current = img
      applyFilters()
    }
  }, [imageUrl])

  const applyFilters = () => {
    const canvas = canvasRef.current
    const img = imageRef.current
    if (!canvas || !img) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    canvas.width = img.width
    canvas.height = img.height

    ctx.filter = `
      brightness(${brightness}%) 
      contrast(${contrast}%) 
      saturate(${saturation}%) 
      grayscale(${grayscale}%) 
      sepia(${sepia}%) 
      hue-rotate(${hueRotate}deg) 
      blur(${blur}px)
    `

    ctx.drawImage(img, 0, 0, canvas.width, canvas.height)

    // Draw text overlay
    if (textOverlay) {
      ctx.filter = "none" // Reset filter for text
      ctx.font = `bold ${fontSize * (canvas.width / 500)}px sans-serif`
      ctx.fillStyle = textColor
      ctx.textAlign = "center"
      ctx.shadowColor = "rgba(0,0,0,0.5)"
      ctx.shadowBlur = 10
      ctx.fillText(textOverlay, canvas.width / 2, canvas.height / 2)
    }
  }

  // Apply filters whenever they change
  useEffect(() => {
    applyFilters()
  }, [brightness, contrast, saturation, grayscale, sepia, hueRotate, blur, textOverlay, fontSize, textColor])

  const handleSave = () => {
    const canvas = canvasRef.current
    if (!canvas) return
    const dataUrl = canvas.toDataURL("image/png")
    onSave(dataUrl)
    toast.success("Image edited successfully!")
  }

  const resetFilters = () => {
    setBrightness(100)
    setContrast(100)
    setSaturation(100)
    setGrayscale(0)
    setSepia(0)
    setHueRotate(0)
    setBlur(0)
    setTextOverlay("")
    toast.info("Filters reset")
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-xl animate-in fade-in duration-300">
      <div className="flex h-[90vh] w-[95vw] overflow-hidden rounded-3xl border border-border/50 bg-card shadow-2xl">
        {/* Sidebar Controls */}
        <div className="w-80 overflow-y-auto border-r border-border/50 p-6 space-y-8 bg-card/50">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Palette className="h-5 w-5 text-accent" />
              Image Studio
            </h2>
            <Button variant="ghost" size="icon" onClick={onClose} className="rounded-full">
              <X className="h-5 w-5" />
            </Button>
          </div>

          <div className="space-y-6">
            <div className="space-y-4">
              <Label className="text-xs font-bold uppercase tracking-widest opacity-60">Lighting</Label>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="flex items-center gap-2"><Sun className="h-3 w-3" /> Brightness</span>
                  <span>{brightness}%</span>
                </div>
                <Slider value={[brightness]} min={0} max={200} onValueChange={(v) => setBrightness(v[0])} />
              </div>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="flex items-center gap-2"><Contrast className="h-3 w-3" /> Contrast</span>
                  <span>{contrast}%</span>
                </div>
                <Slider value={[contrast]} min={0} max={200} onValueChange={(v) => setContrast(v[0])} />
              </div>
            </div>

            <div className="space-y-4 pt-4 border-t border-border/30">
              <Label className="text-xs font-bold uppercase tracking-widest opacity-60">Colors</Label>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span>Saturation</span>
                  <span>{saturation}%</span>
                </div>
                <Slider value={[saturation]} min={0} max={200} onValueChange={(v) => setSaturation(v[0])} />
              </div>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span>Grayscale</span>
                  <span>{grayscale}%</span>
                </div>
                <Slider value={[grayscale]} min={0} max={100} onValueChange={(v) => setGrayscale(v[0])} />
              </div>
            </div>

            <div className="space-y-4 pt-4 border-t border-border/30">
              <Label className="text-xs font-bold uppercase tracking-widest opacity-60">Text Overlay</Label>
              <div className="space-y-4">
                <Input 
                  placeholder="Enter text..." 
                  value={textOverlay} 
                  onChange={(e) => setTextOverlay(e.target.value)}
                  className="bg-muted/30 border-border/50"
                />
                <div className="flex gap-2">
                  <div className="flex-1 space-y-2">
                    <Label className="text-[10px]">Font Size</Label>
                    <Input type="number" value={fontSize} onChange={(e) => setFontSize(Number(e.target.value))} />
                  </div>
                  <div className="flex-1 space-y-2">
                    <Label className="text-[10px]">Color</Label>
                    <Input type="color" value={textColor} onChange={(e) => setTextColor(e.target.value)} className="h-10 p-1" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 space-y-3">
            <Button variant="outline" className="w-full gap-2 rounded-xl" onClick={resetFilters}>
              <RotateCcw className="h-4 w-4" />
              Reset All
            </Button>
          </div>
        </div>

        {/* Canvas Area */}
        <div className="flex flex-1 flex-col bg-muted/20">
          <div className="flex-1 p-8 flex items-center justify-center overflow-hidden">
            <div className="relative shadow-2xl rounded-lg overflow-hidden bg-white/5 backdrop-blur-sm">
              <canvas 
                ref={canvasRef} 
                className="max-h-[60vh] max-w-full object-contain"
              />
            </div>
          </div>
          
          <div className="p-6 border-t border-border/50 bg-card/50 flex items-center justify-between">
            <div className="flex gap-4">
              <Button variant="ghost" size="sm" className="gap-2 rounded-lg">
                <Crop className="h-4 w-4" />
                Aspect Ratio
              </Button>
              <Button variant="ghost" size="sm" className="gap-2 rounded-lg">
                <Layers className="h-4 w-4" />
                Layouts
              </Button>
            </div>
            <div className="flex gap-3">
              <Button variant="ghost" onClick={onClose} className="rounded-xl px-6">Cancel</Button>
              <Button onClick={handleSave} className="rounded-xl px-8 shadow-lg shadow-accent/20 gap-2">
                <Check className="h-4 w-4" />
                Save Design
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
