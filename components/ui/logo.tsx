import React from 'react'
import { cn } from "@/lib/utils"

export const Logo = ({ className, ...props }: React.SVGProps<SVGSVGElement>) => {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("h-6 w-6", className)}
      {...props}
    >
      {/* Back side of the ring - partially hidden by planet */}
      <path 
        d="M21 12c0-3.3-4-6-9-6s-9 2.7-9 6" 
        transform="rotate(-30 12 12)" 
        opacity="0.4"
      />
      
      {/* Planet body */}
      <circle cx="12" cy="12" r="6" fill="currentColor" fillOpacity="0.1" />
      <circle cx="12" cy="12" r="6" />
      
      {/* Front side of the ring */}
      <path 
        d="M3 12c0 3.3 4 6 9 6s9-2.7 9-6" 
        transform="rotate(-30 12 12)"
      />
      
      {/* Subtle planet surface detail (atmospheric band) */}
      <path 
        d="M7.5 10.5c3 1 6 1 9 0" 
        opacity="0.3" 
        strokeWidth="1"
      />
    </svg>
  )
}
