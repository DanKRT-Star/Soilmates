import * as React from "react"
import { DatePicker } from "./date-picker"
import { WeatherWidget } from "../common/weather-widget"
import {
  Sidebar,
  SidebarContent,
  SidebarSeparator,
} from "@/components/ui/sidebar"

export function RightSidebar({
  ...props
}: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar
      collapsible="none"
      className="sticky top-0 hidden h-svh border-l lg:flex p-4 items-center justify-center"
      {...props}
    >
      <SidebarContent>
        <WeatherWidget />
        <SidebarSeparator className="mx-0" />
        <DatePicker/>
      </SidebarContent>
    </Sidebar>
  )
}