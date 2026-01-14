import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Pencil, Trash2, Lock, Calendar } from 'lucide-react'
import type { GrowDiaryEntry } from '@/types/plant'
import { format } from 'date-fns'
import DiaryShareButton from './DiaryShareButton'

interface DiaryCardProps {
  entry: GrowDiaryEntry
  plantId: string
  onEdit: (entry: GrowDiaryEntry) => void
  onDelete: (entry: GrowDiaryEntry) => void
  isViewOnly?: boolean
}

const DiaryCard = ({ entry, plantId, onEdit, onDelete, isViewOnly = false }: DiaryCardProps) => {
  return (
    <Card className="relative p-0 overflow-hidden group rounded-xl border-none shadow-md hover:shadow-xl transition-all duration-300">
      {/* Image Container with aspect ratio */}
      <div className="aspect-square relative overflow-hidden">
        <img
          src={entry.photoUrl}
          alt="Diary entry"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        
        {/* Gradient overlay for better text readability */}
        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent" />
        
        {/* Top badges and buttons - Always visible */}
        <div className="absolute top-2 left-2 right-2 flex items-start justify-between gap-2 z-10">
          {/* Private Badge */}
          {entry.privatized && (
            <Badge className="bg-black/70 backdrop-blur-sm border-none text-white">
              <Lock className="size-3 mr-1" />
              Private
            </Badge>
          )}
          
          <div className="flex-1" />
          
          {/* Action Buttons */}
          <div className="flex gap-1.5">
            {/* Share Button - Always visible if not private */}
            {!entry.privatized && (
              <DiaryShareButton 
                plantId={plantId} 
                diaryId={entry._id} 
                size="sm"
              />
            )}
            
            {/* Edit & Delete - Only for owners */}
            {!isViewOnly && (
              <>
                <Button
                  variant="outline"
                  size="icon"
                  className="size-8 rounded-full"
                  onClick={() => onEdit(entry)}
                >
                  <Pencil className="size-3.5" />
                </Button>
                <Button
                  variant="destructive"
                  size="icon"
                  className="size-8 rounded-full"
                  onClick={() => onDelete(entry)}
                >
                  <Trash2 className="size-3.5" />
                </Button>
              </>
            )}
          </div>
        </div>
        
        {/* Bottom Info - Always visible */}
        <div className="absolute bottom-0 left-0 right-0 p-3 z-10">
          {/* Date */}
          <div className="flex items-center gap-1.5 text-white mb-1.5">
            <Calendar className="size-3.5" />
            <span className="text-xs font-semibold tracking-wide">
              {format(new Date(entry.date), 'MMM dd, yyyy')}
            </span>
          </div>
          {entry.note && (
            <p className="text-white/90 text-xs line-clamp-2 leading-relaxed">
              {entry.note}
            </p>
          )}
        </div>
      </div>
    </Card>
  )
}

export default DiaryCard