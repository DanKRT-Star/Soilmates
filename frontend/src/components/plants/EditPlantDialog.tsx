import { useState, useEffect } from 'react'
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
import type { Plant } from '@/types/plant'

const editPlantSchema = z.object({
  name: z.string().min(1, 'Plant name is required').max(100),
  description: z.string().max(1000).optional(),
  privatized: z.boolean().optional(),
})

type EditPlantFormValues = z.infer<typeof editPlantSchema>

interface EditPlantDialogProps {
  plant: Plant | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

const EditPlantDialog = ({ plant, open, onOpenChange }: EditPlantDialogProps) => {
  const { updatePlant, loading } = usePlantStore()
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
    watch,
  } = useForm<EditPlantFormValues>({
    resolver: zodResolver(editPlantSchema),
  })

  const privatized = watch('privatized')

  useEffect(() => {
    if (plant) {
      reset({
        name: plant.name,
        description: plant.description || '',
        privatized: plant.privatized || false,
      })
      setImagePreview(plant.imageUrl || null)
      setImageFile(null)
    }
  }, [plant, reset])

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setImageFile(file)
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const removeImage = () => {
    setImageFile(null)
    setImagePreview(null)
  }

  const onSubmit = async (data: EditPlantFormValues) => {
    if (!plant?._id) return

    try {
      await updatePlant(plant._id, {
        name: data.name,
        description: data.description,
        privatized: data.privatized,
        image: imageFile || undefined,
      })
      onOpenChange(false)
    } catch (error) {
      console.error('Error updating plant:', error)
    }
  }

  const handleClose = () => {
    reset()
    setImageFile(null)
    setImagePreview(null)
    onOpenChange(false)
  }

  if (!plant) return null

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Edit Plant</DialogTitle>
          <DialogDescription>Update your plant information</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Image Upload */}
          <div className="space-y-2">
            <Label>Plant Image</Label>
            {imagePreview ? (
              <div className="relative">
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="w-full h-48 object-cover rounded-md"
                />
                <Button
                  type="button"
                  variant="destructive"
                  size="icon"
                  className="absolute top-2 right-2"
                  onClick={removeImage}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            ) : (
              <label className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed rounded-md cursor-pointer hover:bg-muted/50">
                <Upload className="h-8 w-8 text-muted-foreground mb-2" />
                <span className="text-sm text-muted-foreground">
                  Click to upload new image
                </span>
                <Input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleImageChange}
                />
              </label>
            )}
          </div>

          {/* Plant Name */}
          <div className="space-y-2">
            <Label htmlFor="name">Plant Name *</Label>
            <Input
              id="name"
              placeholder="e.g., Monstera Deliciosa"
              {...register('name')}
            />
            {errors.name && (
              <p className="text-sm text-destructive">{errors.name.message}</p>
            )}
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              placeholder="Tell us about this plant..."
              rows={3}
              {...register('description')}
            />
            {errors.description && (
              <p className="text-sm text-destructive">
                {errors.description.message}
              </p>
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
              Make this plant private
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
              {loading ? 'Updating...' : 'Update Plant'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export default EditPlantDialog