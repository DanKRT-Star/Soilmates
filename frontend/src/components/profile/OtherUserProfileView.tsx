import { useEffect } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { User as UserIcon, Mail, Phone, Calendar, UserPlus, Sprout } from 'lucide-react'
import { format } from 'date-fns'
import type { User } from '@/types/user'
import { usePlantStore } from '@/stores/usePlantStore'
import ProfilePlantsTab from './ProfilePlantsTab'

interface OtherUserProfileViewProps {
  user: User
  isFollowing: boolean
  isRequested: boolean
  isFollower: boolean
  loading: boolean
  onFollow: () => void
  onCancelRequest: () => void
  onUnfollow: () => void
}

const OtherUserProfileView = ({
  user,
  isFollowing,
  isRequested,
  isFollower,
  loading,
  onFollow,
  onCancelRequest,
  onUnfollow,
}: OtherUserProfileViewProps) => {
  const { fetchUserPlants, loading: loadingPlants, plants } = usePlantStore()

  useEffect(() => {
    if (user._id) {
      fetchUserPlants(user._id)
    }
  }, [user._id, fetchUserPlants])

  return (
    <>

      {/* Profile Header */}
      <Card>
        <CardContent className="bg-transparent">
          <div className="flex flex-col md:flex-row gap-6">
            {/* Avatar */}
            <div className="shrink-0 mx-auto">
              <Avatar className="h-32 w-32 border-4 border-purple-500">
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
                    {isFollower && (
                      <Badge variant="secondary">Follows you</Badge>
                    )}
                  </div>
                  <p className="text-lg text-muted-foreground mt-1">
                    @{user.username}
                  </p>
                </div>

                {/* Follow/Unfollow Button */}
                <div>
                  {isFollowing ? (
                    <Button
                      variant="outline"
                      onClick={onUnfollow}
                      disabled={loading}
                    >
                      Unfollow
                    </Button>
                  ) : isRequested ? (
                    <Button
                      variant="secondary"
                      onClick={onCancelRequest}
                      disabled={loading}
                    >
                      Cancel Request
                    </Button>
                  ) : (
                    <Button onClick={onFollow} disabled={loading}>
                      <UserPlus className="mr-2 h-4 w-4" />
                      Follow
                    </Button>
                  )}
                </div>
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
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="hover:shadow-md transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-lg bg-green-50">
                <Sprout className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">
                  {loadingPlants ? '...' : plants.length}
                </p>
                <p className="text-sm text-muted-foreground">Plants</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-lg bg-blue-50">
                <UserIcon className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">
                  {user.followersCount || 0}
                </p>
                <p className="text-sm text-muted-foreground">Followers</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-lg bg-purple-50">
                <UserPlus className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">
                  {user.followingsCount || 0}
                </p>
                <p className="text-sm text-muted-foreground">Following</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <ProfilePlantsTab userId={user._id} />
    </>
  )
}

export default OtherUserProfileView