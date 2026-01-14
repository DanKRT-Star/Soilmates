import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import ProfilePlantsTab from './ProfilePlantsTab'
import ProfileSettingsTab from './ProfileSettingsTab'


const ProfileTabs = () => {
  return (
    <Tabs defaultValue="plants" className="w-full">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="plants">My Plants</TabsTrigger>
        <TabsTrigger value="settings">Settings</TabsTrigger>
      </TabsList>

      <TabsContent value="plants" className="mt-6">
        <ProfilePlantsTab />
      </TabsContent>

      <TabsContent value="settings" className="mt-6">
        <ProfileSettingsTab/>
      </TabsContent>
    </Tabs>
  )
}

export default ProfileTabs