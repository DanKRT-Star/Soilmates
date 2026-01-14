import { Link } from "react-router"
import { Separator } from "../ui/separator"
import { SidebarTrigger } from "../ui/sidebar"
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem
} from "../ui/navigation-menu"

const Header = () => {
  return (
    <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
      <div className="flex items-center gap-2 px-4 w-full">
        <div className="flex items-center">
          <SidebarTrigger className="mr-4"/>
          <Separator
            orientation="vertical"
            className="data-[orientation=vertical]:h-4"
          />
        </div>

        <NavigationMenu className="hidden lg:block">
          <NavigationMenuList>
            <NavigationMenuItem>
              <Link to="/" className="inline-flex h-9 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground">
                Homepage
              </Link>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <Link to="/library" className="inline-flex h-9 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground">
                Library
              </Link>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <Link to="/users" className="inline-flex h-9 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground">
                User
              </Link>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <Link to="/plants" className="inline-flex h-9 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground">
                My plants
              </Link>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <Link to="/follow" className="inline-flex h-9 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground">
                Follow
              </Link>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <Link to="/favorites" className="inline-flex h-9 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground">
                Favorite
              </Link>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </div>
    </header>
  )
}

export default Header