import { useEffect } from 'react'
import { useUserStore } from '@/stores/useUserStore'
import useFollowStore from '@/stores/useFollowStore'
import { useAuthStore } from '@/stores/useAuthStore'
import { Card, CardContent } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Loader2, UserPlus, X } from 'lucide-react'
import { Link } from 'react-router'

const SuggestedUsersCarousel = () => {
  const { suggestedUsers, loading, getSuggestedUsers } = useUserStore()
  const { sendFollowRequest, cancelFollowRequest, loading: loadingFollow, followings, sentrequests } = useFollowStore()
  const { user: me } = useAuthStore()

  useEffect(() => {
    getSuggestedUsers(5)
  }, [getSuggestedUsers])

  const isFollowed = (userId: string) => {
    return followings.some(user => user._id === userId)
  }

  const isAlreadySent = (userId: string) => {
    return sentrequests.some(request => request.to._id === userId)
  }

  const handleFollow = async (to: string) => {
    await sendFollowRequest(to)
    getSuggestedUsers(5) // Refresh suggestions
  }

  const handleCancel = async (toUserId: string) => {
    await cancelFollowRequest(toUserId)
    getSuggestedUsers(5) // Refresh suggestions
  }

  if (loading) {
    return (
      <Card className="mb-6">
        <CardContent className="p-6">
          <div className="flex items-center justify-center">
            <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
          </div>
        </CardContent>
      </Card>
    )
  }

  if (suggestedUsers.length === 0) {
    return null
  }

  return (
    <>
      <CardContent className='p-0'>
        <h3 className="font-semibold text-lg mb-2">Suggested for you</h3>
        <div className="flex gap-4 overflow-x-auto scrollbar-hide">
          {suggestedUsers.map((user) => {
            const isMe = me?._id === user._id
            const followed = isFollowed(user._id)
            const alreadySent = isAlreadySent(user._id)

            return (
              <Card key={user._id} className="shrink-0 w-48 border hover:border-primary transition-colors">
                <CardContent className="p-4 flex flex-col items-center text-center space-y-3">
                  <Link to={`/profile/${user._id}`}>
                    <Avatar className="h-16 w-16 border-2 border-primary">
                      <AvatarImage src={user.avatarUrl} alt={user.fullname} />
                      <AvatarFallback>{user.fullname?.[0] || 'U'}</AvatarFallback>
                    </Avatar>
                  </Link>
                  
                  <div className="w-full">
                    <Link to={`/profile/${user._id}`}>
                      <p className="font-medium text-sm truncate hover:underline">{user.fullname}</p>
                      <p className="text-xs text-muted-foreground truncate">@{user.username}</p>
                    </Link>
                    <p className="text-xs text-muted-foreground mt-1">{user.suggestionReason}</p>
                  </div>

                  {isMe ? (
                    <Badge variant="outline" className="w-full">You</Badge>
                  ) : followed ? (
                    <Badge variant="secondary" className="w-full">Followed</Badge>
                  ) : alreadySent ? (
                    <Button
                      size="sm"
                      variant="outline"
                      className="w-full"
                      disabled={loadingFollow}
                      onClick={() => handleCancel(user._id)}
                    >
                      <X className="h-4 w-4 mr-1" />
                      Cancel
                    </Button>
                  ) : (
                    <Button
                      size="sm"
                      className="w-full"
                      disabled={loadingFollow}
                      onClick={() => handleFollow(user._id)}
                    >
                      <UserPlus className="h-4 w-4 mr-1" />
                      Follow
                    </Button>
                  )}
                </CardContent>
              </Card>
            )
          })}
        </div>
      </CardContent>
    </>
  )
}

export default SuggestedUsersCarousel