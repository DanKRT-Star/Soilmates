
import {
  SidebarInset,
  SidebarProvider
} from "@/components/ui/sidebar"
import { LeftSidebar } from "@/components/left-sidebar/left-sidebar"
import Header from "@/components/header/header"
import { Outlet } from "react-router"
import { RightSidebar } from "@/components/right-sidebar/right-sidebar"

const SoilmatesPage = () => {

  return (
    <SidebarProvider >
      <LeftSidebar />
      <SidebarInset>
        <Header/>
        <main className="px-3 pb-3 md:px-6 md:pb-6 space-y-3 md:space-y-6">
          <Outlet/>
        </main>
      </SidebarInset>
      <RightSidebar/>
    </SidebarProvider>
  )
}

export default SoilmatesPage