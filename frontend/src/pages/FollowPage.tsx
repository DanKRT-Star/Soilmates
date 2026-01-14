import { useEffect } from 'react'
import { useFollowStore } from '@/stores/useFollowStore'
import { Tabs, TabsContent } from '@/components/ui/tabs'
import FollowersList from '@/components/follow/FollowersList'
import FollowingList from '@/components/follow/FollowingList'
import RequestsList from '@/components/follow/RequestsList'
import Tablist from '@/components/follow/Tablist'

const FollowPage = () => {
  const {
    followers,
    followings,
    requests,
    loading,
    getFollowers,
    getFollowings,
    getFollowRequests,
    getSentFollowRequests,
    acceptFollowRequest,
    declineFollowRequest,
    unfollow
  } = useFollowStore()

  useEffect(() => {
    getFollowers()
    getFollowings()
    getFollowRequests()
    getSentFollowRequests()
  }, [getFollowers, getFollowings, getFollowRequests, getSentFollowRequests])

  const handleAccept = async (requestId: string) => {
    await acceptFollowRequest(requestId)
  }

  const handleDecline = async (requestId: string) => {
    await declineFollowRequest(requestId)
  }

  const handleUnfollow = async (followingId: string) => {
    await unfollow(followingId)
  }

  if (loading) {
    return <div className="p-6">Loading...</div>
  }

  return (
    <>
      <h1 className="text-2xl font-bold">Follow Management</h1>

      <Tabs defaultValue="followers" className="w-full">
        <Tablist
          followersLength={followers.length}
          followingsLength={followings.length}
          requestsLength={requests.length}
        />

        <TabsContent value="followers">
          <FollowersList followers={followers} />
        </TabsContent>

        <TabsContent value="following">
          <FollowingList followings={followings} onUnfollow={handleUnfollow} />
        </TabsContent>

        <TabsContent value="requests">
          <RequestsList requests={requests} onAccept={handleAccept} onDecline={handleDecline} />
        </TabsContent>
      </Tabs>
    </>
  )
}

export default FollowPage