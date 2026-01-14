"use client"

import * as React from "react"
import {
  Home,
  Leaf,
  Users,
  Heart,
  Moon,
  Sun,
  User,
  Book
} from "lucide-react"

import { NavMain } from "@/components/left-sidebar/nav-main"
import { NavUser } from "@/components/left-sidebar/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar"
import { useAuthStore } from "@/stores/useAuthStore"
import { Switch } from "../ui/switch"
import { useThemeStore } from "@/stores/useThemeStore"

const data = {
  navMain: [
    {
      title: "Homepage",
      url: "/",
      icon: Home,
      isActive: true,
    },
    {
      title: "Library",
      url: "/library",
      icon: Book,
      isActive: true
    },
    {
      title: "User",
      url: "/users",
      icon: User,
    },
    {
      title: "My plants",
      url: "/plants",
      icon: Leaf,
    },
    {
      title: "Follow",
      url: "/follow",
      icon: Users,
    },
    {
      title: "Favorite",
      url: "/favorites",
      icon: Heart,
    }
  ],
}

export function LeftSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const user = useAuthStore((s) => s.user);
  const {isDark, toggleTheme} = useThemeStore();

  return (
    <Sidebar collapsible="icon" {...props} >
      <SidebarHeader className="flex-row justify-between overflow-hidden shrink-0">
        <div className="flex items-center gap-2 py-1.5">
            <img src="/logo.png" alt="logo" className="size-8 aspect-square" />
          <div className="flex flex-col gap-0.5 flex-1 overflow-hidden">
            <span className="font-semibold truncate">Soilmates</span>
            <span className="text-xs text-muted-foreground truncate">Quản lý cây</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Sun className="size-4 text-black/80 dark:text-white/80"/>
          <Switch
            checked={isDark}
            onCheckedChange={toggleTheme}
            className="data-[state=checked]:bg-white/80"
          />
          <Moon className="size-4 text-black/80 dark:text-white/80"/>
        </div>
      </SidebarHeader>

      <SidebarContent className="shrink-0">
        <NavMain items={data.navMain} />
      </SidebarContent>
      
      <div className="flex-1 min-h-0 overflow-hidden">
        <img 
          className="h-full object-contain mx-auto" 
          src="/SidebarPlaceholder.png" 
          alt="placeholder" 
        />
      </div>
      
      <SidebarFooter className="shrink-0">
        {user && (
          <NavUser user={{
            id: user._id,
            name: user.fullname || user.username,
            email: user.email,
            avatar: user.avatarUrl || "/avatars/default.jpg",
          }} />
        )}
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}