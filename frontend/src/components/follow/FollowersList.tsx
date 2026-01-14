import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import type { UserInfo } from '@/types/follow'
import UserInfoComponent from '../common/UserInfo'

interface FollowersListProps {
  followers: UserInfo[];
}

const FollowersList = ({ followers }: FollowersListProps) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Your Followers</CardTitle>
      </CardHeader>
      <CardContent>
        {followers.length === 0 ? (
          <p>No followers yet.</p>
        ) : (
          <div className="space-y-4">
            {followers.map((follower) => (
              <div key={follower._id} className="flex items-center justify-between p-4 border rounded">
                <UserInfoComponent user={follower} />
                <Badge variant="secondary">Follower</Badge>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export default FollowersList