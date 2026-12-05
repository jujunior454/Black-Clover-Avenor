import { useEffect } from 'react'
import { Outlet, Route, Routes, useLocation } from 'react-router-dom'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import { AuthProvider } from './context/AuthContext'
import Home from './pages/Home'
import Univers from './pages/Univers'
import Grimoires from './pages/Grimoires'
import GrimoireDetail from './pages/GrimoireDetail'
import Magies from './pages/Magies'
import MagieDetail from './pages/MagieDetail'
import Guildes from './pages/Guildes'
import GuildeDetail from './pages/GuildeDetail'
import Personnages from './pages/Personnages'
import PersonnageDetail from './pages/PersonnageDetail'
import Actualites from './pages/Actualites'
import ActualiteDetail from './pages/ActualiteDetail'
import Communaute from './pages/Communaute'
import Connexion from './pages/Connexion'
import Profil from './pages/Profil'
import Candidature from './pages/Candidature'
import Admin from './admin/Admin'
import NotFound from './pages/NotFound'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])
  return null
}

function Layout() {
  const { pathname } = useLocation()
  return (
    <>
      <a href="#contenu" className="skip-link">
        Aller au contenu
      </a>
      <Header />
      <main id="contenu" key={pathname}>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/univers" element={<Univers />} />
          <Route path="/grimoires" element={<Grimoires />} />
          <Route path="/grimoires/:id" element={<GrimoireDetail />} />
          <Route path="/magies" element={<Magies />} />
          <Route path="/magies/:id" element={<MagieDetail />} />
          <Route path="/guildes" element={<Guildes />} />
          <Route path="/guildes/:id" element={<GuildeDetail />} />
          <Route path="/personnages" element={<Personnages />} />
          <Route path="/personnages/:id" element={<PersonnageDetail />} />
          <Route path="/actualites" element={<Actualites />} />
          <Route path="/actualites/:id" element={<ActualiteDetail />} />
          <Route path="/communaute" element={<Communaute />} />
          <Route path="/connexion" element={<Connexion />} />
          <Route path="/profil" element={<Profil />} />
          <Route path="/candidature" element={<Candidature />} />
          <Route path="/administration" element={<Admin />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </AuthProvider>
  )
}
