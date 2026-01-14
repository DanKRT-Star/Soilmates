import { Card, CardContent } from '../ui/card'
import { Button } from '../ui/button'
import { Plus } from 'lucide-react'
import CreatePostDialog from './CreatePostDiaLog'
import { useState } from 'react'
import { useAuthStore } from '@/stores/useAuthStore'

const WelcomeSection = () => {
    const {user} = useAuthStore();
    const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
    

  return (
    <>
        <Card className="bg-[url('/header.jpg')] bg-right bg-cover bg-no-repeat">
            <CardContent className="p-6 text-white">
            <h1 className="text-2xl font-bold mb-2">
                Welcome back, {user?.fullname}! 🌱
            </h1>
            <p className="mb-4">
                Share your gardening journey and connect with fellow plant lovers
            </p>
            <Button onClick={() => setIsCreateDialogOpen(true)}>
                <Plus className="mr-2 h-4 w-4" />
                Create Post
            </Button>
            </CardContent>
        </Card>

        <CreatePostDialog
            open={isCreateDialogOpen}
            onOpenChange={setIsCreateDialogOpen}
        />
    </>
  )
}

export default WelcomeSection