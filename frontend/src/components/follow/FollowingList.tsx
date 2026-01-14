import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import type { UserInfo } from '@/types/follow'
import UserInfoComponent from '../common/UserInfo'  

interface FollowingListProps {
  followings: UserInfo[];  
  onUnfollow: (followingId: string) => void;
}

const FollowingList = ({ followings, onUnfollow }: FollowingListProps) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>People You Follow</CardTitle>
      </CardHeader>
      <CardContent>
        {followings.length === 0 ? (
          <p>Not following anyone yet.</p>
        ) : (
          <div className="space-y-4">
            {followings.map((user) => (  
              <div key={user._id} className="flex flex-col gap-4 items-start justify-between p-4 border rounded md:flex-row">
                <UserInfoComponent user={user} />
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onUnfollow(user._id)}
                >
                  Unfollow
                </Button>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export default FollowingList