import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Sparkles } from 'lucide-react'
import UserCard from './userCard'

interface SuggestedUsersProps {
  users: Array<{
    _id: string
    username?: string
    fullName?: string
    avatar?: string
    suggestionReason?: string
  }>
  loading: boolean
  currentUserId?: string
  followedUserIds: string[]
  sentRequestUserIds: string[]
  loadingFollow: boolean
  onFollow: (userId: string) => void
  onCancel: (userId: string) => void
}

const SuggestedUsers = ({
  users,
  loading,
  currentUserId,
  followedUserIds,
  sentRequestUserIds,
  loadingFollow,
  onFollow,
  onCancel
}: SuggestedUsersProps) => {
  if (loading && users.length === 0) {
    return <p>Loading suggestions...</p>
  }

  if (users.length === 0) {
    return (
      <Card>
        <CardContent className="p-12 text-center">
          <Sparkles className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
          <p className="text-muted-foreground">
            No suggestions available at the moment. Try following some users first!
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="h-5 w-5" />
          Suggested for You
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {users.map((user) => (
            <UserCard
              key={user._id}
              user={user}
              isMe={currentUserId === user._id}
              isFollowed={followedUserIds.includes(user._id)}
              isRequestSent={sentRequestUserIds.includes(user._id)}
              showReason={true}
              loading={loadingFollow}
              onFollow={onFollow}
              onCancel={onCancel}
            />
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

export default SuggestedUsers