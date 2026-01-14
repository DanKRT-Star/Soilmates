import { useState } from 'react'
import type { GrowDiaryEntry } from '@/types/plant'
import DiaryCard from './DiaryCard'
import EditDiaryDialog from './EditDiaryDialog'
import DeleteDiaryDialog from './DeleteDiaryDialog'
import { Button } from '../ui/button'
import AddDiaryDialog from './AddDiaryDialog'
import { usePlantStore } from '@/stores/usePlantStore'
import { ImagePlus, Sprout } from 'lucide-react'

interface GrowDiaryListProps {
  plantId: string
  diaryEntries: GrowDiaryEntry[]
  isOwnPlant?: boolean // Add permission flag
}

const GrowDiaryList = ({ plantId, diaryEntries, isOwnPlant = true }: GrowDiaryListProps) => {
  const [editEntry, setEditEntry] = useState<GrowDiaryEntry | null>(null)
  const [deleteEntry, setDeleteEntry] = useState<GrowDiaryEntry | null>(null)
  const { currentPlant } = usePlantStore()
  const [isAddDiaryOpen, setIsAddDiaryOpen] = useState(false)

  if (diaryEntries.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 border-2 border-dashed rounded-xl bg-linear-to-br from-green-50/50 to-emerald-50/50 dark:from-green-950/20 dark:to-emerald-950/20">
        <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mb-4">
          <Sprout className="w-10 h-10 text-green-600 dark:text-green-400" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
          No diary entries yet
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 text-center max-w-sm mb-6">
          {isOwnPlant 
            ? "Start documenting your plant's growth journey! Add photos and notes to track progress over time."
            : "This plant doesn't have any diary entries to display"
          }
        </p>
        {isOwnPlant && (
          <Button 
            onClick={() => setIsAddDiaryOpen(true)}
            className="gap-2"
          >
            <ImagePlus className="size-5" />
            Add First Entry
          </Button>
        )}
      </div>
    )
  }

  const sortedEntries = [...diaryEntries].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  )

  return (
    <div className="space-y-4">
      {/* Add New Entry Button - Only for own plants */}
      {isOwnPlant && (
        <div className="flex justify-end">
          <Button 
            onClick={() => setIsAddDiaryOpen(true)}
            className="gap-2"
          >
            <ImagePlus className="size-5" />
            Add New Entry
          </Button>
        </div>
      )}

      {/* Instagram-style Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-1 md:gap-2">
        {sortedEntries.map((entry, index) => (
          <DiaryCard
            key={entry._id || index}
            plantId={plantId}
            entry={entry}
            onEdit={isOwnPlant ? setEditEntry : () => {}}
            onDelete={isOwnPlant ? setDeleteEntry : () => {}}
            isViewOnly={!isOwnPlant}
          />
        ))}
      </div>

      {/* Dialogs - Only for own plants */}
      {isOwnPlant && currentPlant && (
        <>
          <AddDiaryDialog
            plantId={currentPlant._id!}
            open={isAddDiaryOpen}
            onOpenChange={setIsAddDiaryOpen}
          />

          <EditDiaryDialog
            plantId={plantId}
            entry={editEntry}
            open={!!editEntry}
            onOpenChange={(open) => !open && setEditEntry(null)}
          />

          <DeleteDiaryDialog
            plantId={plantId}
            entry={deleteEntry}
            open={!!deleteEntry}
            onOpenChange={(open) => !open && setDeleteEntry(null)}
          />
        </>
      )}
    </div>
  )
}

export default GrowDiaryList