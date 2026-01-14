import { useEffect } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Users, UserPlus, Sprout } from 'lucide-react'
import { useFollowStore } from '@/stores/useFollowStore'
import { usePlantStore } from '@/stores/usePlantStore'
import { Link } from 'react-router'


const ProfileStats = () => {
  const { followers, followings, getFollowers, getFollowings } = useFollowStore()
  const { plants, fetchMyPlants } = usePlantStore()

  useEffect(() => {
    getFollowers()
    getFollowings()
    fetchMyPlants()
  }, [getFollowers, getFollowings, fetchMyPlants])

  const stats = [
    {
      label: 'Plants',
      value: plants.length,
      icon: Sprout,
      link: '/plants',
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      label: 'Followers',
      value: followers.length,
      icon: Users,
      link: '/follow',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      label: 'Following',
      value: followings.length,
      icon: UserPlus,
      link: '/follow',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
    },
  ]

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {stats.map((stat) => (
        <Link key={stat.label} to={stat.link}>
          <Card className="hover:shadow-md transition-shadow cursor-pointer">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <div>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </Link>
      ))}
    </div>
  )
}

export default ProfileStats