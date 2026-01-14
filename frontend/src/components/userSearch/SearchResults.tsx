import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import UserCard from './userCard'

interface SearchResultsProps {
  users: Array<{
    _id: string
    username?: string
    fullName?: string
    avatar?: string
  }>
  loading: boolean
  hasSearched: boolean
  currentUserId?: string
  followedUserIds: string[]
  sentRequestUserIds: string[]
  loadingFollow: boolean
  onFollow: (userId: string) => void
  onCancel: (userId: string) => void
}

const SearchResults = ({
  users,
  loading,
  hasSearched,
  currentUserId,
  followedUserIds,
  sentRequestUserIds,
  loadingFollow,
  onFollow,
  onCancel
}: SearchResultsProps) => {
  if (loading) {
    return <p>Loading...</p>
  }

  if (users.length === 0) {
    // Chưa search gì cả - hiển thị placeholder
    if (!hasSearched) {
      return (
        <>
          <p className='text-center'>
            Follow someone to connect with people who share the same passion for growing plants 🌱
          </p>
          <img 
            className='mx-auto' 
            src='/SearchUserPlaceHolder.png' 
            alt='placeholder'
          />
        </>
      )
    }
    
    // Đã search nhưng không tìm thấy
    return (
      <Card>
        <CardContent className="p-12 text-center">
          <p className="text-lg font-semibold mb-2">No users found</p>
          <p className="text-muted-foreground">
            Try searching with a different username or name
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Search Results</CardTitle>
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

export default SearchResults