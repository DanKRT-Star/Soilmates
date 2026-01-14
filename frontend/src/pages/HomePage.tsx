import { useEffect, useState } from 'react'
import { usePostStore } from '@/stores/usePostStore'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Loader2 } from 'lucide-react'
import WelcomeSection from '@/components/posts/WelcomeSection'
import PostFeedItem from '@/components/posts/PostFeedItem'
import { WeatherWidget } from '@/components/common/weather-widget'
import SuggestedUsersCarousel from '@/components/users/SuggestedUsersCarousel'

const HomePage = () => {
  const { posts, loading, totalPages, fetchPosts } = usePostStore()
  const [page, setPage] = useState(1)

  useEffect(() => {
    fetchPosts(page)
  }, [page, fetchPosts])

  const loadMore = () => {
    if (page < totalPages) {
      setPage(page + 1)
    }
  }

  return (
    <>
      {/* Welcome Section */}
      <WelcomeSection/>

      <div className='block lg:hidden'>
        <WeatherWidget/>
      </div>

      {/* Suggested Users Carousel */}
      <SuggestedUsersCarousel />

      {/* Posts Feed */}
      <div className="space-y-4">
        {loading && posts.length === 0 ? (
          <div className="flex justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          </div>
        ) : posts.length === 0 ? (
          <Card>
            <CardContent className="p-12 text-center">
              <p className="text-muted-foreground mb-4">
                No posts yet. Be the first to share!
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className='w-full md:w-1/2 space-y-4'>
            {posts.map((post) => (
              <PostFeedItem key={post._id} post={post} />
            ))}

            {/* Load More */}
            {page < totalPages && (
              <div className="flex justify-center pt-4">
                <Button
                  variant="outline"
                  onClick={loadMore}
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Loading...
                    </>
                  ) : (
                    'Load More'
                  )}
                </Button>
              </div>
            )}

            {page === totalPages && posts.length > 0 && (
              <p className="text-center text-sm text-muted-foreground py-4">
                You've reached the end! 🌿
              </p>
            )}
          </div>
        )}
      </div>
      
    </>
  )
}

export default HomePage