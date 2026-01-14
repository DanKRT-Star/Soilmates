import { useEffect } from 'react'
import { useParams, useNavigate } from 'react-router'
import { useAuthStore } from '@/stores/useAuthStore'
import { useUserStore } from '@/stores/useUserStore'
import { useFollowStore } from '@/stores/useFollowStore'
import { Button } from '@/components/ui/button'
import { Loader2, ArrowLeft } from 'lucide-react'
import OwnProfileView from '@/components/profile/OwnProfileView'
import OtherUserProfileView from '@/components/profile/OtherUserProfileView'

const ProfilePage = () => {
  const { userId } = useParams<{ userId?: string }>()
  const navigate = useNavigate()
  const { user: currentUser } = useAuthStore()
  const { getUserById, currentUser: viewedUser, loading: userLoading } = useUserStore()
  const {
    sendFollowRequest,
    cancelFollowRequest,
    unfollow,
    followings,
    sentrequests,
    followers,
    loading: followLoading
  } = useFollowStore()

  const isOwnProfile = !userId || userId === currentUser?._id
  const displayUser = isOwnProfile ? currentUser : viewedUser

  useEffect(() => {
    if (!isOwnProfile && userId) {
      getUserById(userId)
    }
  }, [userId, isOwnProfile, getUserById])

  const isFollowing = followings.some(u => u._id === userId)
  const isRequested = sentrequests.some(r => r.to._id === userId)
  const isFollower = followers.some(u => u._id === userId)

  const handleFollow = async () => {
    if (!userId) return
    await sendFollowRequest(userId)
  }

  const handleCancelRequest = async () => {
    if (!userId) return
    await cancelFollowRequest(userId)
  }

  const handleUnfollow = async () => {
    if (!userId) return
    await unfollow(userId)
  }

  if (userLoading) {
    return (
      <div className="p-6 flex justify-center items-center min-h-[400px]">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    )
  }

  if (!displayUser) {
    return (
      <div className="text-center">
        <p className="text-muted-foreground mb-4">User not found</p>
        <Button onClick={() => navigate(-1)}>
          <ArrowLeft className="mr-0.5 h-4 w-4" />
          Go Back
        </Button>
      </div>
    )
  }

  return (
    <>
      {isOwnProfile ? (
        <OwnProfileView user={displayUser} />
      ) : (
        <OtherUserProfileView
          user={displayUser}
          isFollowing={isFollowing}
          isRequested={isRequested}
          isFollower={isFollower}
          loading={followLoading}
          onFollow={handleFollow}
          onCancelRequest={handleCancelRequest}
          onUnfollow={handleUnfollow}
        />
      )}
    </>
  )
}

export default ProfilePage