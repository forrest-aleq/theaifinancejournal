"use client"

import React from 'react'
import { cn } from "@/lib/utils"

export interface FilterSealProps {
  size?: 'small' | 'medium' | 'large'
  signalStrength?: 'HIGH' | 'MED' | 'LOW'
  passedDate?: Date
  showDate?: boolean
  className?: string
}

export function FilterSeal({
  size = 'medium',
  signalStrength = 'MED',
  passedDate = new Date(),
  showDate = true,
  className
}: FilterSealProps) {
  // Size configurations
  const sizeConfig = {
    small: {
      container: 'w-6 h-8',
      svg: 'w-6 h-6',
      filterText: 'text-[6px]',
      passedText: 'text-[4px]',
      dateText: 'text-[3px]',
      showPassed: false,
      showDate: false
    },
    medium: {
      container: 'w-9 h-12',
      svg: 'w-9 h-9',
      filterText: 'text-[8px]',
      passedText: 'text-[6px]',
      dateText: 'text-[5px]',
      showPassed: true,
      showDate: true
    },
    large: {
      container: 'w-15 h-20',
      svg: 'w-15 h-15',
      filterText: 'text-xs',
      passedText: 'text-[8px]',
      dateText: 'text-[6px]',
      showPassed: true,
      showDate: true
    }
  }

  const config = sizeConfig[size]
  const checkmarkColor = signalStrength === 'HIGH' ? '#dc2626' : '#1a1a1a'
  
  // Format date
  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      month: '2-digit',
      day: '2-digit',
      year: '2-digit'
    })
  }

  return (
    <div className={cn("filter-seal flex flex-col items-center", config.container, className)}>
      {/* Hexagonal Seal SVG */}
      <svg 
        viewBox="0 0 60 60" 
        className={cn(config.svg)}
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Hexagon shape */}
        <path 
          d="M30 5 L50 17.5 L50 42.5 L30 55 L10 42.5 L10 17.5 Z" 
          fill="#fefefe" 
          stroke="#1a1a1a" 
          strokeWidth="1.5"
          className="drop-shadow-sm"
        />
        
        {/* FILTER text */}
        <text 
          x="30" 
          y="22" 
          textAnchor="middle" 
          fontSize="8" 
          fontWeight="700" 
          fill="#1a1a1a"
          fontFamily="ui-monospace, SFMono-Regular, Menlo, Consolas, Liberation Mono, monospace"
          letterSpacing="0.5"
        >
          FILTER
        </text>
        
        {/* Checkmark */}
        <text 
          x="30" 
          y="33" 
          textAnchor="middle" 
          fontSize="10" 
          fontWeight="600" 
          fill={checkmarkColor}
        >
          ✓
        </text>
        
        {/* PASSED text (conditional) */}
        {config.showPassed && (
          <text 
            x="30" 
            y="42" 
            textAnchor="middle" 
            fontSize="6" 
            fontWeight="600" 
            fill="#1a1a1a"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, Consolas, Liberation Mono, monospace"
          >
            PASSED
          </text>
        )}
      </svg>
      
      {/* Date (conditional) */}
      {config.showDate && showDate && (
        <div className={cn(
          "text-steel-gray font-mono font-normal mt-1 leading-none",
          config.dateText
        )}>
          {formatDate(passedDate)}
        </div>
      )}
    </div>
  )
}

// Export as default for easier imports
export default FilterSeal