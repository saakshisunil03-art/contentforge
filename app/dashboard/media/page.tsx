"use client"

import { useState, useRef, useMemo, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { toast } from "sonner"
import ImageEditor from "@/components/media/image-editor"
import {
  Search,
  Upload,
  Grid3X3,
  List,
  ImageIcon,
  Video,
  FileAudio,
  FileText,
  MoreHorizontal,
  Download,
  Trash2,
  Copy,
  Star,
  Filter,
  SortAsc,
  FolderOpen,
  X,
  Plus,
  FileUp,
  Edit2,
  Share2,
} from "lucide-react"

interface MediaItem {
  id: number
  name: string
  type: "image" | "video" | "audio" | "file"
  size: string
  sizeBytes: number
  date: string
  dateObj: Date
  starred: boolean
  url?: string
}

const initialMediaItems: MediaItem[] = [
  { id: 1, name: "Product Hero Image.jpg", type: "image", size: "2.4 MB", sizeBytes: 2400000, date: "Apr 1, 2026", dateObj: new Date("2026-04-01"), starred: true, url: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=400&auto=format&fit=crop" },
  { id: 2, name: "Team Photo.png", type: "image", size: "1.8 MB", sizeBytes: 1800000, date: "Mar 28, 2026", dateObj: new Date("2026-03-28"), starred: false, url: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=400&auto=format&fit=crop" },
  { id: 3, name: "Tutorial Video.mp4", type: "video", size: "45.2 MB", sizeBytes: 45200000, date: "Mar 25, 2026", dateObj: new Date("2026-03-25"), starred: true },
  { id: 4, name: "Podcast Episode 12.mp3", type: "audio", size: "28.1 MB", sizeBytes: 28100000, date: "Mar 22, 2026", dateObj: new Date("2026-03-22"), starred: false },
  { id: 5, name: "Blog Banner.jpg", type: "image", size: "1.2 MB", sizeBytes: 1200000, date: "Mar 20, 2026", dateObj: new Date("2026-03-20"), starred: false, url: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=400&auto=format&fit=crop" },
  { id: 6, name: "Social Media Kit.zip", type: "file", size: "12.5 MB", sizeBytes: 12500000, date: "Mar 18, 2026", dateObj: new Date("2026-03-18"), starred: false },
  { id: 7, name: "Logo Variations.png", type: "image", size: "0.8 MB", sizeBytes: 800000, date: "Mar 15, 2026", dateObj: new Date("2026-03-15"), starred: true, url: "https://images.unsplash.com/photo-1572044162444-ad60f128bde3?q=80&w=400&auto=format&fit=crop" },
  { id: 8, name: "Webinar Recording.mp4", type: "video", size: "156.3 MB", sizeBytes: 156300000, date: "Mar 12, 2026", dateObj: new Date("2026-03-12"), starred: false },
]

const typeIcons = {
  image: ImageIcon,
  video: Video,
  audio: FileAudio,
  file: FileText,
}

const typeColors = {
  image: "text-blue-500 bg-blue-500/10",
  video: "text-purple-500 bg-purple-500/10",
  audio: "text-orange-500 bg-orange-500/10",
  file: "text-gray-500 bg-gray-500/10",
}

export default function MediaLibraryPage() {
  const [items, setItems] = useState<MediaItem[]>(initialMediaItems)
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [selectedItems, setSelectedItems] = useState<number[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [typeFilter, setTypeFilter] = useState("all")
  const [sortBy, setSortBy] = useState("date")
  const [editingImage, setEditingImage] = useState<MediaItem | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Cleanup blob URLs on unmount
  useEffect(() => {
    return () => {
      items.forEach(item => {
        if (item.url?.startsWith('blob:')) {
          URL.revokeObjectURL(item.url)
        }
      })
    }
  }, [items])

  const toggleSelectItem = (id: number) => {
    setSelectedItems((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    )
  }

  const handleUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files
    if (!files) return

    const newItems: MediaItem[] = Array.from(files).map((file, index) => {
      const isImage = file.type.startsWith("image/")
      const type = isImage ? "image" 
                : file.type.startsWith("video/") ? "video"
                : file.type.startsWith("audio/") ? "audio"
                : "file"
      
      const sizeMB = (file.size / (1024 * 1024)).toFixed(1)
      
      return {
        id: Date.now() + index,
        name: file.name,
        type: type as any,
        size: `${sizeMB} MB`,
        sizeBytes: file.size,
        date: new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" }).format(new Date()),
        dateObj: new Date(),
        starred: false,
        url: isImage ? URL.createObjectURL(file) : undefined
      }
    })

    setItems((prev) => [...newItems, ...prev])
    toast.success(`Successfully uploaded ${newItems.length} ${newItems.length === 1 ? 'file' : 'files'}`)
    if (fileInputRef.current) fileInputRef.current.value = ""
  }

  const handleDelete = () => {
    if (selectedItems.length === 0) return
    
    // Revoke blob URLs for deleted items
    items.forEach(item => {
      if (selectedItems.includes(item.id) && item.url?.startsWith('blob:')) {
        URL.revokeObjectURL(item.url)
      }
    })

    setItems((prev) => prev.filter((item) => !selectedItems.includes(item.id)))
    toast.success(`Deleted ${selectedItems.length} items`)
    setSelectedItems([])
  }

  const handleToggleStar = (id: number) => {
    setItems((prev) => prev.map(item => 
      item.id === id ? { ...item, starred: !item.starred } : item
    ))
  }

  const handleSaveEditedImage = (dataUrl: string) => {
    if (!editingImage) return

    const newItem: MediaItem = {
      ...editingImage,
      id: Date.now(),
      name: `Edited - ${editingImage.name}`,
      url: dataUrl,
      date: new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" }).format(new Date()),
      dateObj: new Date(),
    }

    setItems((prev) => [newItem, ...prev])
    setEditingImage(null)
  }

  const filteredItems = useMemo(() => {
    let result = items.filter((item) =>
      item.name.toLowerCase().includes(searchQuery.toLowerCase())
    )

    if (typeFilter !== "all") {
      result = result.filter(item => item.type === typeFilter)
    }

    result.sort((a, b) => {
      if (sortBy === "date") return b.dateObj.getTime() - a.dateObj.getTime()
      if (sortBy === "name") return a.name.localeCompare(b.name)
      if (sortBy === "size") return b.sizeBytes - a.sizeBytes
      return 0
    })

    return result
  }, [items, searchQuery, typeFilter, sortBy])

  const stats = useMemo(() => {
    const totalSize = items.reduce((sum, item) => sum + item.sizeBytes, 0)
    const sizeGB = (totalSize / (1024 * 1024 * 1024)).toFixed(1)
    
    return [
      { label: "Total Files", value: items.length.toString(), icon: FolderOpen, color: "text-blue-500" },
      { label: "Images", value: items.filter(i => i.type === "image").length.toString(), icon: ImageIcon, color: "text-emerald-500" },
      { label: "Videos", value: items.filter(i => i.type === "video").length.toString(), icon: Video, color: "text-purple-500" },
      { label: "Storage Used", value: `${sizeGB} GB`, icon: FileText, color: "text-amber-500" },
    ]
  }, [items])

  return (
    <div className="p-6 lg:p-8 min-h-screen bg-background/50">
      <input 
        type="file" 
        multiple 
        accept="image/*,video/*,audio/*,.pdf,.doc,.docx,.txt"
        className="hidden" 
        ref={fileInputRef} 
        onChange={handleUpload}
      />

      {editingImage && (
        <ImageEditor 
          imageUrl={editingImage.url || ""} 
          onSave={handleSaveEditedImage} 
          onClose={() => setEditingImage(null)} 
        />
      )}

      {/* Header */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent text-shadow-sm">
            ContentForge Studio
          </h1>
          <p className="text-muted-foreground mt-1 text-lg">
            Create, edit, and share brand assets with your team
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="gap-2 rounded-xl h-11 px-6">
            <Share2 className="h-4 w-4" />
            Team Drive
          </Button>
          <Button onClick={() => fileInputRef.current?.click()} className="gap-2 shadow-lg shadow-accent/20 h-11 px-6 rounded-xl transition-all hover:scale-[1.02] active:scale-[0.98]">
            <Upload className="h-5 w-5" />
            Upload Assets
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="mb-10 grid gap-6 sm:grid-cols-4">
        {stats.map((stat, i) => (
          <Card key={i} className="border-border/40 bg-card/30 backdrop-blur-md shadow-sm transition-all hover:shadow-md">
            <CardContent className="flex items-center gap-4 p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-card border border-border/50 shadow-inner">
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
              </div>
              <div>
                <p className="text-2xl font-bold tracking-tight">{stat.value}</p>
                <p className="text-xs uppercase tracking-widest text-muted-foreground font-bold opacity-70">{stat.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Toolbar */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between bg-card/20 p-4 rounded-2xl border border-border/40 backdrop-blur-sm shadow-xl shadow-black/5">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[240px]">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search library..."
              className="pl-9 h-11 bg-card/50 border-border/50 focus:ring-accent rounded-xl"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Select value={typeFilter} onValueChange={setTypeFilter}>
            <SelectTrigger className="w-40 h-11 bg-card/50 border-border/50 rounded-xl">
              <Filter className="mr-2 h-4 w-4 text-accent/70" />
              <SelectValue placeholder="Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Assets</SelectItem>
              <SelectItem value="image">Images</SelectItem>
              <SelectItem value="video">Videos</SelectItem>
              <SelectItem value="audio">Audio</SelectItem>
              <SelectItem value="file">Documents</SelectItem>
            </SelectContent>
          </Select>
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-40 h-11 bg-card/50 border-border/50 rounded-xl">
              <SortAsc className="mr-2 h-4 w-4 text-accent/70" />
              <SelectValue placeholder="Sort" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="date">Newest First</SelectItem>
              <SelectItem value="name">Name (A-Z)</SelectItem>
              <SelectItem value="size">Size (Large First)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center gap-3">
          {selectedItems.length > 0 && (
            <div className="flex items-center gap-2 animate-in fade-in slide-in-from-right-4">
              <Badge variant="secondary" className="px-3 py-1 font-mono text-xs">
                {selectedItems.length} selected
              </Badge>
              <Button variant="outline" size="sm" className="h-10 gap-2 rounded-xl">
                <Download className="h-4 w-4" />
                Download
              </Button>
              <Button variant="destructive" size="sm" className="h-10 gap-2 rounded-xl" onClick={handleDelete}>
                <Trash2 className="h-4 w-4" />
                Delete
              </Button>
            </div>
          )}
          <div className="h-8 w-[1px] bg-border/50 mx-1 hidden sm:block" />
          <div className="flex rounded-xl border border-border/50 bg-card/50 p-1 shadow-inner">
            <Button
              variant={viewMode === "grid" ? "secondary" : "ghost"}
              size="icon"
              className="h-9 w-9 rounded-lg"
              onClick={() => setViewMode("grid")}
            >
              <Grid3X3 className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === "list" ? "secondary" : "ghost"}
              size="icon"
              className="h-9 w-9 rounded-lg"
              onClick={() => setViewMode("list")}
            >
              <List className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Media Grid/List */}
      {filteredItems.length > 0 ? (
        viewMode === "grid" ? (
          <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 animate-in fade-in duration-700">
            {filteredItems.map((item) => {
              const Icon = typeIcons[item.type as keyof typeof typeIcons]
              const colorClass = typeColors[item.type as keyof typeof typeColors]
              const isSelected = selectedItems.includes(item.id)

              return (
                <Card
                  key={item.id}
                  className={`group relative overflow-hidden border-border/40 transition-all hover:shadow-2xl hover:-translate-y-2 rounded-2xl ${
                    isSelected ? "border-accent ring-2 ring-accent/30" : ""
                  }`}
                >
                  <CardContent className="p-0">
                    <div className="relative aspect-square bg-muted/20 overflow-hidden">
                      <div className="flex h-full items-center justify-center transition-transform group-hover:scale-105 duration-700">
                        {item.url ? (
                          <img 
                            src={item.url} 
                            alt={item.name} 
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className={`flex h-24 w-24 items-center justify-center rounded-3xl shadow-2xl border border-white/5 ${colorClass}`}>
                            <Icon className="h-12 w-12" />
                          </div>
                        )}
                      </div>
                      <div className="absolute left-4 top-4">
                        <Checkbox
                          checked={isSelected}
                          onCheckedChange={() => toggleSelectItem(item.id)}
                          className="h-6 w-6 bg-background/40 backdrop-blur-md border-white/20 data-[state=checked]:bg-accent"
                        />
                      </div>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="absolute right-4 top-4 h-9 w-9 rounded-full bg-background/40 backdrop-blur-md transition-all hover:bg-background/60"
                        onClick={() => handleToggleStar(item.id)}
                      >
                        <Star className={`h-5 w-5 ${item.starred ? "fill-yellow-500 text-yellow-500" : "text-foreground/40"}`} />
                      </Button>
                      
                      <div className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-4 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-6 translate-y-full transition-transform group-hover:translate-y-0 duration-300">
                        {item.type === "image" && (
                          <Button 
                            variant="secondary" 
                            size="icon" 
                            className="h-12 w-12 rounded-full shadow-2xl bg-white text-black hover:bg-accent hover:text-white transition-colors"
                            onClick={() => setEditingImage(item)}
                          >
                            <Edit2 className="h-5 w-5" />
                          </Button>
                        )}
                        <Button variant="secondary" size="icon" className="h-12 w-12 rounded-full shadow-2xl backdrop-blur-md bg-white/20 text-white border border-white/10 hover:bg-white/40">
                          <Download className="h-5 w-5" />
                        </Button>
                        <Button variant="secondary" size="icon" className="h-12 w-12 rounded-full shadow-2xl backdrop-blur-md bg-white/20 text-white border border-white/10 hover:bg-white/40">
                          <MoreHorizontal className="h-5 w-5" />
                        </Button>
                      </div>
                    </div>
                    <div className="p-5 bg-card/80 backdrop-blur-sm">
                      <p className="truncate font-bold text-sm mb-2 group-hover:text-accent transition-colors">{item.name}</p>
                      <div className="flex items-center justify-between">
                        <Badge variant="outline" className="text-[10px] uppercase font-black tracking-widest opacity-80 py-0.5 px-2 bg-muted/30">
                          {item.type}
                        </Badge>
                        <span className="text-[10px] text-muted-foreground font-black opacity-60 uppercase tracking-tighter">{item.size}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        ) : (
          <Card className="border-border/40 bg-card/20 backdrop-blur-sm overflow-hidden animate-in fade-in duration-700 rounded-2xl">
            <CardContent className="p-0">
              <div className="divide-y divide-border/40">
                {filteredItems.map((item) => {
                  const Icon = typeIcons[item.type as keyof typeof typeIcons]
                  const colorClass = typeColors[item.type as keyof typeof typeColors]
                  const isSelected = selectedItems.includes(item.id)

                  return (
                    <div
                      key={item.id}
                      className={`group flex items-center gap-4 p-5 transition-colors hover:bg-muted/50 ${
                        isSelected ? "bg-accent/5" : ""
                      }`}
                    >
                      <Checkbox
                        checked={isSelected}
                        onCheckedChange={() => toggleSelectItem(item.id)}
                        className="h-5 w-5"
                      />
                      <div className={`flex h-14 w-14 items-center justify-center rounded-2xl transition-all group-hover:scale-110 overflow-hidden shadow-lg ${colorClass}`}>
                        {item.url ? (
                          <img src={item.url} alt="" className="h-full w-full object-cover" />
                        ) : (
                          <Icon className="h-7 w-7" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-3">
                          <p className="font-bold truncate text-base">{item.name}</p>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-7 w-7 p-0 hover:bg-transparent"
                            onClick={() => handleToggleStar(item.id)}
                          >
                            <Star className={`h-4 w-4 ${item.starred ? "fill-yellow-500 text-yellow-500" : "text-muted-foreground/30"}`} />
                          </Button>
                        </div>
                        <div className="flex items-center gap-3 mt-1">
                          <span className="text-[10px] uppercase font-black text-muted-foreground tracking-widest bg-muted px-1.5 py-0.5 rounded-sm">{item.type}</span>
                          <span className="h-1 w-1 rounded-full bg-border" />
                          <span className="text-[10px] uppercase font-black text-muted-foreground tracking-tighter">{item.date}</span>
                        </div>
                      </div>
                      <div className="text-xs font-mono font-bold text-muted-foreground px-4 bg-muted/30 py-1 rounded-full">{item.size}</div>
                      <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        {item.type === "image" && (
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-10 w-10 rounded-full hover:bg-accent hover:text-white"
                            onClick={() => setEditingImage(item)}
                          >
                            <Edit2 className="h-4 w-4" />
                          </Button>
                        )}
                        <Button variant="ghost" size="icon" className="h-10 w-10 rounded-full">
                          <Download className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-10 w-10 rounded-full">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        )
      ) : (
        <div className="flex flex-col items-center justify-center py-32 text-center">
          <div className="h-24 w-24 rounded-[2rem] bg-muted/40 flex items-center justify-center mb-8 animate-pulse shadow-inner">
            <Search className="h-12 w-12 text-muted-foreground/30" />
          </div>
          <h3 className="text-2xl font-bold mb-3 tracking-tight">No assets found</h3>
          <p className="text-muted-foreground max-w-sm mx-auto text-lg leading-relaxed">
            Try adjusting your search or filter to find what you're looking for, or upload a new brand asset.
          </p>
          <Button 
            variant="outline" 
            className="mt-10 rounded-xl px-8 h-12"
            onClick={() => { setSearchQuery(""); setTypeFilter("all"); }}
          >
            Clear all filters
          </Button>
        </div>
      )}
    </div>
  )
}
