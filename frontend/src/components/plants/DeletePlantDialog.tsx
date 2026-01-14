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
import type { Plant } from '@/types/plant'

interface DeletePlantDialogProps {
  plant: Plant | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

const DeletePlantDialog = ({ plant, open, onOpenChange }: DeletePlantDialogProps) => {
  const { deletePlant, loading } = usePlantStore()

  const handleDelete = async () => {
    if (!plant?._id) return
    
    try {
      await deletePlant(plant._id)
      onOpenChange(false)
    } catch (error) {
      console.error('Error deleting plant:', error)
    }
  }

  if (!plant) return null

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete Plant</AlertDialogTitle>
          <AlertDialogDescription>
            Are you sure you want to delete "{plant.name}"? This action cannot be
            undone and will also delete all grow diary entries.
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

export default DeletePlantDialog