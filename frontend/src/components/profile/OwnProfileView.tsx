import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { User as UserIcon, Pencil, Mail, Phone, Calendar } from 'lucide-react'
import { format } from 'date-fns'
import type { User } from '@/types/user'
import ProfileStats from './ProfileStats'
import ProfileTabs from './ProfileTabs'
import EditProfileDialog from './EditProfileDialog'

interface OwnProfileViewProps {
  user: User
}

const OwnProfileView = ({ user }: OwnProfileViewProps) => {
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)

  return (
    <>
      {/* Profile Header */}
      <Card>
        <CardContent className="bg-transparent">
          <div className="flex flex-col md:flex-row gap-6">
            {/* Avatar */}
            <div className="shrink-0 mx-auto">
              <Avatar className="h-32 w-32 border-4 border-primary">
                <AvatarImage src={user.avatarUrl} />
                <AvatarFallback className="text-4xl">
                  <UserIcon className="h-16 w-16" />
                </AvatarFallback>
              </Avatar>
            </div>

            {/* User Info */}
            <div className="flex-1 space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-3 flex-wrap">
                    <h1 className="text-3xl font-bold">{user.fullname}</h1>
                    {user.role === 'admin' && (
                      <Badge variant="default">Admin</Badge>
                    )}
                    <Badge variant="outline">You</Badge>
                  </div>
                  <p className="text-lg text-muted-foreground mt-1">
                    @{user.username}
                  </p>
                </div>

                <Button onClick={() => setIsEditDialogOpen(true)}>
                  <Pencil className="mr-2 h-4 w-4" />
                  Edit Profile
                </Button>
              </div>

              {/* Bio */}
              {user.bio && (
                <p className="text-muted-foreground">{user.bio}</p>
              )}

              {/* Contact Info */}
              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  <span>{user.email}</span>
                </div>

                {user.phone && (
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4" />
                    <span>{user.phone}</span>
                  </div>
                )}

                {user.createdAt && (
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    <span>
                      Joined {format(new Date(user.createdAt), 'MMMM yyyy')}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats */}
      <ProfileStats />

      {/* Tabs */}
      <ProfileTabs />

      {/* Edit Dialog */}
      <EditProfileDialog
        open={isEditDialogOpen}
        onOpenChange={setIsEditDialogOpen}
      />
    </>
  )
}

export default OwnProfileView