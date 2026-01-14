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
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { usePostStore } from '@/stores/usePostStore'
import { X, Image as ImageIcon } from 'lucide-react'

const createPostSchema = z.object({
  content: z.string().min(1, 'Content is required').max(2000),
  privatized: z.boolean().optional(),
})

type CreatePostFormValues = z.infer<typeof createPostSchema>

interface CreatePostDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  plantId?: string
}

const CreatePostDialog = ({ open, onOpenChange }: CreatePostDialogProps) => {
  const { createPost, loading } = usePostStore()
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
    setValue,
  } = useForm<CreatePostFormValues>({
    resolver: zodResolver(createPostSchema),
    defaultValues: {
      privatized: false,
    },
  })

  const privatized = watch('privatized')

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

  const onSubmit = async (data: CreatePostFormValues) => {
    try {
      await createPost({
        content: data.content,
        privatized: data.privatized,
        image: imageFile || undefined,
      })
      reset()
      setImageFile(null)
      setImagePreview(null)
      onOpenChange(false)
    } catch (error) {
      console.error('Error creating post:', error)
    }
  }

  const handleClose = () => {
    reset()
    setImageFile(null)
    setImagePreview(null)
    onOpenChange(false)
  }

  const contentLength = watch('content')?.length || 0

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle>Create New Post</DialogTitle>
          <DialogDescription>
            Share your gardening journey with the community
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Content */}
          <div className="space-y-2">
            <Label htmlFor="content">What's growing? *</Label>
            <Textarea
              id="content"
              placeholder="Share your thoughts, progress, or tips..."
              rows={6}
              {...register('content')}
            />
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>{errors.content?.message}</span>
              <span>{contentLength}/2000</span>
            </div>
          </div>

          {/* Image Upload */}
          <div className="space-y-2">
            <Label>Photo (optional)</Label>
            {imagePreview ? (
              <div className="relative">
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="w-full h-64 object-cover rounded-md"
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
              <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-md cursor-pointer hover:bg-muted/50">
                <ImageIcon className="h-8 w-8 text-muted-foreground mb-2" />
                <span className="text-sm text-muted-foreground">
                  Click to upload image
                </span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleImageChange}
                />
              </label>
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
              Make this post private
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
              {loading ? 'Posting...' : 'Post'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export default CreatePostDialog