import { useEffect, useState } from 'react'
import { useUserStore } from '@/stores/useUserStore'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import SearchBar from '@/components/common/SearchBar'
import useFollowStore from '@/stores/useFollowStore'
import { useAuthStore } from '@/stores/useAuthStore'
import { Sparkles } from 'lucide-react'
import SearchResults from '@/components/userSearch/SearchResults'
import SuggestedUsers from '@/components/userSearch/SuggestionUsers'

const UserSearchPage = () => {
  const { searchResults, suggestedUsers, loading, searchUsers, getSuggestedUsers, clearSearch } = useUserStore()
  const { sendFollowRequest, loading: loadingFollow, followings, sentrequests, cancelFollowRequest } = useFollowStore()
  const { user: me } = useAuthStore()
  const [activeTab, setActiveTab] = useState('search')
  const [hasSearched, setHasSearched] = useState(false)

  useEffect(() => {
    getSuggestedUsers(10)
  }, [getSuggestedUsers])

  const followedUserIds = followings.map(user => user._id)
  const sentRequestUserIds = sentrequests.map(request => request.to._id)

  const handleSearch = (query: string) => {
    if (query.trim()) {
      searchUsers(query)
      setHasSearched(true)
      setActiveTab('search')
    }
  }

  const handleClear = () => {
    clearSearch()
    setHasSearched(false)
  }

  const handleFollow = async (to: string) => {
    await sendFollowRequest(to)
    if (activeTab === 'suggestions') {
      getSuggestedUsers(10)
    }
  }

  const handleCancel = async (toUserId: string) => {
    await cancelFollowRequest(toUserId)
    if (activeTab === 'suggestions') {
      getSuggestedUsers(10)
    }
  }

  return (
    <>
      <h1 className="text-2xl font-bold mb-4">Discover Users</h1>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2 mb-4">
          <TabsTrigger value="search">Search</TabsTrigger>
          <TabsTrigger value="suggestions">
            <Sparkles className="h-4 w-4 mr-2" />
            Suggestions
          </TabsTrigger>
        </TabsList>

        <TabsContent value="search" className="space-y-4">
          <SearchBar
            placeholder="Search by username or fullname"
            onSearch={handleSearch}
            onClear={handleClear}
            loading={loading}
            showButton={true}
          />

          <SearchResults
            users={searchResults}
            loading={loading}
            hasSearched={hasSearched}
            currentUserId={me?._id}
            followedUserIds={followedUserIds}
            sentRequestUserIds={sentRequestUserIds}
            loadingFollow={loadingFollow}
            onFollow={handleFollow}
            onCancel={handleCancel}
          />
        </TabsContent>

        <TabsContent value="suggestions" className="space-y-4">
          <SuggestedUsers
            users={suggestedUsers}
            loading={loading}
            currentUserId={me?._id}
            followedUserIds={followedUserIds}
            sentRequestUserIds={sentRequestUserIds}
            loadingFollow={loadingFollow}
            onFollow={handleFollow}
            onCancel={handleCancel}
          />
        </TabsContent>
      </Tabs>
    </>
  )
}

export default UserSearchPage