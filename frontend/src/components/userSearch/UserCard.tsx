import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import UserInfo from '@/components/common/UserInfo'
import { Sparkles, X } from 'lucide-react'

interface UserCardProps {
  user: {
    _id: string
    username?: string
    fullName?: string
    avatar?: string
    suggestionReason?: string
  }
  isMe: boolean
  isFollowed: boolean
  isRequestSent: boolean
  showReason?: boolean
  loading?: boolean
  onFollow: (userId: string) => void
  onCancel: (userId: string) => void
}

const UserCard = ({
  user,
  isMe,
  isFollowed,
  isRequestSent,
  showReason = false,
  loading = false,
  onFollow,
  onCancel
}: UserCardProps) => {
  return (
    <Card className="flex flex-row items-center justify-between p-4 border rounded hover:border-primary">
      <div className="flex items-center gap-3 flex-1">
        <UserInfo user={user} />
        {showReason && user.suggestionReason && (
          <Badge variant="outline" className="ml-2 text-xs">
            <Sparkles className="h-3 w-3 mr-1" />
            {user.suggestionReason}
          </Badge>
        )}
      </div>

      {isMe ? (
        <Badge variant="outline">You</Badge>
      ) : isFollowed ? (
        <Badge variant="secondary">Followed</Badge>
      ) : isRequestSent ? (
        <Button
          variant="outline"
          disabled={loading}
          onClick={() => onCancel(user._id)}
        >
          <X className="h-4 w-4 mr-1" />
          Cancel
        </Button>
      ) : (
        <Button
          disabled={loading}
          onClick={() => onFollow(user._id)}
        >
          Follow
        </Button>
      )}
    </Card>
  )
}

export default UserCard