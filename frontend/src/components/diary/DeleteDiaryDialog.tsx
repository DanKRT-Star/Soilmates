import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { usePlantStore } from '@/stores/usePlantStore'
import type { GrowDiaryEntry } from '@/types/plant'
import { format } from 'date-fns'

interface DeleteDiaryDialogProps {
  plantId: string
  entry: GrowDiaryEntry | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

const DeleteDiaryDialog = ({
  plantId,
  entry,
  open,
  onOpenChange,
}: DeleteDiaryDialogProps) => {
  const { deleteGrowDiaryEntry, loading } = usePlantStore()

  const handleDelete = async () => {
    if (!entry?._id) return

    try {
      await deleteGrowDiaryEntry(plantId, entry._id)
      onOpenChange(false)
    } catch (error) {
      console.error('Error deleting diary entry:', error)
    }
  }

  if (!entry) return null

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete Diary Entry</AlertDialogTitle>
          <AlertDialogDescription>
            Are you sure you want to delete the entry from{' '}
            {format(new Date(entry.date), 'MMMM d, yyyy')}? This action cannot be
            undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={loading}>Cancel</AlertDialogCancel>
          <AlertDialogAction
            onClick={handleDelete}
            disabled={loading}
            className="bg-destructive hover:bg-destructive/90"
          >
            {loading ? 'Deleting...' : 'Delete'}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

export default DeleteDiaryDialog