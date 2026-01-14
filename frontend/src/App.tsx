import { BrowserRouter, Routes, Route } from 'react-router'
import SignInPage from './pages/SignInPage'
import SignUpPage from './pages/SignUpPage'
import SoilmatesPage from './pages/SoilmatesPage'
import HomePage from './pages/HomePage'
import UserPage from './pages/UserSearchPage'
import PlantsPage from './pages/PlantsPage'
import FollowPage from './pages/FollowPage'
import { Toaster } from 'sonner'
import ProtectedRoute from './components/auth/ProtectedRoute'
import ProfilePage from './pages/ProfilePage'
import PlantDiaryPage from './pages/PlantDiaryPage'
import FavoritePage from './pages/FavoritePage'
import PlantLibraryPage from './pages/PlantLibraryPage'
import PlantDetailPage from './pages/PlantDetailPage'

function App() {

  return (
    <>
      <Toaster richColors/>
      <BrowserRouter>
        <Routes>
          {/* public routes */}
          <Route 
            path='/signin'
            element={<SignInPage/>}
          />

          <Route
            path='/signup'
            element={<SignUpPage/>}
          />

          {/* protected routes */}
          <Route element={<ProtectedRoute/>}>
            <Route
              path='/'
              element={<SoilmatesPage/>}
            >
              <Route index element={<HomePage />} />
              <Route path="users" element={<UserPage />} />
              
              <Route path="plants" element={<PlantsPage />} />
              <Route path="plants/:id" element={<PlantDiaryPage />} />
              
              <Route path="users/:userId/plants" element={<PlantsPage/>}/>
              <Route path="users/:userId/plants/:id" element={<PlantDiaryPage/>}/>
              
              <Route path="favorites" element={<FavoritePage/>}/>
              <Route path="library" element={<PlantLibraryPage/>}/>
              <Route path="/library/:id" element={<PlantDetailPage />} />
              <Route path="follow" element={<FollowPage />} />
              <Route path="profile/:userId" element={<ProfilePage />} />
            </Route>
          </Route>
        </Routes>
        
      </BrowserRouter>
    </>
  )
}

export default App