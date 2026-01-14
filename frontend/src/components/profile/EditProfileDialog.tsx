import { useState, useMemo } from 'react'
import { Controller, useForm } from 'react-hook-form'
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
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'

import { useAuthStore } from '@/stores/useAuthStore'
import { CityCombobox } from '@/components/common/CityCombobox'

import { Upload, X, User } from 'lucide-react'

const editProfileSchema = z.object({
  fullname: z.string().min(2, 'Full name must be at least 2 characters').max(100),
  bio: z.string().max(500).optional(),
  phone: z.string().optional(),
  location: z.string().optional(),
})

type EditProfileFormValues = z.infer<typeof editProfileSchema>

interface EditProfileDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const EditProfileDialog = ({ open, onOpenChange }: EditProfileDialogProps) => {
  const { user, updateProfile } = useAuthStore()

  const [avatarFile, setAvatarFile] = useState<File | null>(null)

  const avatarPreview = useMemo(() => {
    if (avatarFile) {
      return URL.createObjectURL(avatarFile)
    }
    return user?.avatarUrl || null
  }, [avatarFile, user?.avatarUrl])

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    control,
  } = useForm<EditProfileFormValues>({
    resolver: zodResolver(editProfileSchema),
    defaultValues: {
      fullname: user?.fullname || '',
      bio: user?.bio || '',
      phone: user?.phone || '',
      location: user?.location || '',
    }
  })

  /* ---------------- avatar handlers ---------------- */
  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setAvatarFile(file)
    }
  }

  const removeAvatar = () => {
    setAvatarFile(null)
  }

  /* ---------------- submit ---------------- */
  const onSubmit = async (data: EditProfileFormValues) => {
    await updateProfile({
      fullname: data.fullname,
      bio: data.bio,
      phone: data.phone,
      location: data.location,
      avatar: avatarFile || undefined,
    })
    onOpenChange(false)
  }

  /* ---------------- dialog handlers ---------------- */
  const handleOpenChange = (newOpen: boolean) => {
    if (!newOpen) {
      // Reset khi đóng dialog
      reset({
        fullname: user?.fullname || '',
        bio: user?.bio || '',
        phone: user?.phone || '',
        location: user?.location || '',
      })
      setAvatarFile(null)
    }
    onOpenChange(newOpen)
  }

  if (!user) return null

  /* ---------------- render ---------------- */
  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-w-md sm:rounded-lg h-dvh sm:h-auto max-h-dvh overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Profile</DialogTitle>
          <DialogDescription>
            Update your profile information
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Avatar */}
          <div className="space-y-2">
            <Label>Profile Picture</Label>
            <div className="flex items-center gap-4">
              <Avatar className="h-20 w-20">
                <AvatarImage src={avatarPreview || undefined} />
                <AvatarFallback>
                  <User className="h-10 w-10" />
                </AvatarFallback>
              </Avatar>

              <div className="flex-1">
                <label className="cursor-pointer">
                  <div className="flex items-center gap-2 text-sm text-primary hover:underline">
                    <Upload className="h-4 w-4" />
                    <span>Upload new photo</span>
                  </div>
                  <Input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleAvatarChange}
                  />
                </label>

                {avatarFile && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={removeAvatar}
                    className="mt-1"
                  >
                    <X className="h-3 w-3 mr-1" />
                    Remove
                  </Button>
                )}
              </div>
            </div>
          </div>

          {/* Username */}
          <div className="space-y-2">
            <Label htmlFor="username">Username</Label>
            <Input 
              id="username"
              value={user.username} 
              disabled 
              className="bg-muted" 
            />
            <p className="text-xs text-muted-foreground">
              Username cannot be changed
            </p>
          </div>

          {/* Email */}
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input 
              id="email"
              value={user.email} 
              disabled 
              className="bg-muted" 
            />
            <p className="text-xs text-muted-foreground">
              Email cannot be changed
            </p>
          </div>

          {/* Fullname */}
          <div className="space-y-2">
            <Label htmlFor="fullname">Full Name *</Label>
            <Input 
              id="fullname"
              type="text"
              placeholder="John Doe"
              {...register('fullname')} 
            />
            {errors.fullname && (
              <p className="text-sm text-destructive">
                {errors.fullname.message}
              </p>
            )}
          </div>

          {/* Bio */}
          <div className="space-y-2">
            <Label htmlFor="bio">Bio</Label>
            <Textarea 
              id="bio"
              rows={3} 
              placeholder="Tell us about yourself..."
              {...register('bio')} 
            />
            {errors.bio && (
              <p className="text-sm text-destructive">
                {errors.bio.message}
              </p>
            )}
          </div>

          {/* Phone */}
          <div className="space-y-2">
            <Label htmlFor="phone">Phone</Label>
            <Input 
              id="phone"
              type="tel"
              placeholder="+84 123 456 789"
              {...register('phone')} 
            />
            {errors.phone && (
              <p className="text-sm text-destructive">
                {errors.phone.message}
              </p>
            )}
          </div>

          {/* Location */}
          <div className="space-y-2">
            <Label htmlFor="location">City</Label>
            <Controller
              name="location"
              control={control}
              render={({ field }) => (
                <CityCombobox
                  value={field.value}
                  onChange={field.onChange}
                />
              )}
            />
          </div>

          {/* Actions */}
          <div className="flex gap-2 pt-4">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={() => handleOpenChange(false)}
            >
              Cancel
            </Button>
            <Button 
              type="submit" 
              className="flex-1" 
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Updating...' : 'Save Changes'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export default EditProfileDialog