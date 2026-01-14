import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Checkbox } from '@/components/ui/checkbox'
import { usePlantStore } from '@/stores/usePlantStore'
import { Upload, X } from 'lucide-react'
import { format } from 'date-fns'

const addDiarySchema = z.object({
  date: z.string().min(1, 'Date is required'),
  note: z.string().max(1000).optional(),
  privatized: z.boolean().optional(),
})

type AddDiaryFormValues = z.infer<typeof addDiarySchema>

interface AddDiaryDialogProps {
  plantId: string
  open: boolean
  onOpenChange: (open: boolean) => void
}

const AddDiaryDialog = ({ plantId, open, onOpenChange }: AddDiaryDialogProps) => {
  const { addGrowDiaryEntry, loading } = usePlantStore()
  const [photoFile, setPhotoFile] = useState<File | null>(null)
  const [photoPreview, setPhotoPreview] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
    watch,
  } = useForm<AddDiaryFormValues>({
    resolver: zodResolver(addDiarySchema),
    defaultValues: {
      date: format(new Date(), 'yyyy-MM-dd'),
      privatized: false,
    },
  })

  const privatized = watch('privatized')

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setPhotoFile(file)
      const reader = new FileReader()
      reader.onloadend = () => {
        setPhotoPreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const removePhoto = () => {
    setPhotoFile(null)
    setPhotoPreview(null)
  }

  const onSubmit = async (data: AddDiaryFormValues) => {
    try {
      await addGrowDiaryEntry(plantId, {
        date: data.date,
        note: data.note,
        privatized: data.privatized,
        photo: photoFile || undefined,
      })
      reset()
      setPhotoFile(null)
      setPhotoPreview(null)
      onOpenChange(false)
    } catch (error) {
      console.error('Error adding diary entry:', error)
    }
  }

  const handleClose = () => {
    reset()
    setPhotoFile(null)
    setPhotoPreview(null)
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Add Diary Entry</DialogTitle>
          <DialogDescription>
            Record your plant's growth progress
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Photo Upload */}
          <div className="space-y-2">
            <Label>Photo</Label>
            {photoPreview ? (
              <div className="relative">
                <img
                  src={photoPreview}
                  alt="Preview"
                  className="w-full h-48 object-cover rounded-md"
                />
                <Button
                  type="button"
                  variant="destructive"
                  size="icon"
                  className="absolute top-2 right-2"
                  onClick={removePhoto}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            ) : (
              <label className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed rounded-md cursor-pointer hover:bg-muted/50">
                <Upload className="h-8 w-8 text-muted-foreground mb-2" />
                <span className="text-sm text-muted-foreground">
                  Click to upload photo
                </span>
                <Input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handlePhotoChange}
                />
              </label>
            )}
          </div>

          {/* Date */}
          <div className="space-y-2">
            <Label htmlFor="date">Date *</Label>
            <Input id="date" type="date" {...register('date')} />
            {errors.date && (
              <p className="text-sm text-destructive">{errors.date.message}</p>
            )}
          </div>

          {/* Note */}
          <div className="space-y-2">
            <Label htmlFor="note">Note</Label>
            <Textarea
              id="note"
              placeholder="What happened today? Any observations?"
              rows={4}
              {...register('note')}
            />
            {errors.note && (
              <p className="text-sm text-destructive">{errors.note.message}</p>
            )}
          </div>

          {/* Privacy */}
          <div className="flex items-center space-x-2">
            <Checkbox
              id="privatized"
              checked={privatized}
              onCheckedChange={(checked) =>
                setValue('privatized', checked as boolean)
              }
            />
            <Label htmlFor="privatized" className="cursor-pointer">
              Make this entry private
            </Label>
          </div>

          {/* Actions */}
          <div className="flex gap-2 pt-4">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={handleClose}
            >
              Cancel
            </Button>
            <Button type="submit" className="flex-1" disabled={loading}>
              {loading ? 'Adding...' : 'Add Entry'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export default AddDiaryDialog