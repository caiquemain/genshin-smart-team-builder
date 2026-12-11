import { useEffect, useState } from 'react'
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom'
import { Cloud, Menu, X } from 'lucide-react'
import { LanguageProvider } from './context/LanguageContext'
import LanguageSwitcher from './components/LanguageSwitcher'
import BackupSyncModal from './components/BackupSyncModal'
import ErrorBoundary from './components/ErrorBoundary'
import SpaceBackground from './components/SpaceBackground'
import { attachDriveAutoSyncListener, isDriveConnected } from './utils/google-drive-sync'
import CharactersPage from './pages/CharactersPage'
import CharacterDetailPage from './pages/CharacterDetailPage'
import ReactionsPage from './pages/ReactionsPage'
import TeamsPage from './pages/TeamsPage'
import WeaponsPage from './pages/WeaponsPage'
import ArtifactsPage from './pages/ArtifactsPage'
import ArtifactDetailPage from './pages/ArtifactDetailPage'
import WeaponDetailPage from './pages/WeaponDetailPage'
import TeamBuilderPage from './pages/TeamBuilderPage'
import TeamDetailPage from './pages/TeamDetailPage'
import PlannerPage from './pages/PlannerPage'
import RosterPage from './pages/RosterPage'
import InventoryAuditPage from './pages/InventoryAuditPage'
import PlannerCharactersPage from './pages/PlannerCharactersPage'
import TierlistPage from './pages/TierlistPage'
import PullAdvisorPage from './pages/PullAdvisorPage'
import _DebugPage from './pages/_DebugPage' // <-- ADICIONADO
import BestiaryPage from './pages/BestiaryPage';
import CommunityStatsPage from './pages/CommunityStatsPage'
import './styles.css'

const NAV_GROUPS: Array<{ label: string; items: Array<{ to: string; label: string }> }> = [
  {
    label: 'Catálogo',
    items: [
      { to: '/', label: 'Personagens' },
      { to: '/weapons', label: 'Armas' },
      { to: '/artifacts', label: 'Artefatos' },
      { to: '/bestiary', label: 'Bestiário' },
      { to: '/reactions', label: 'Reações' },
    ],
  },
  {
    label: 'Minha Conta',
    items: [
      { to: '/roster', label: 'Meu Roster' },
      { to: '/pull-advisor', label: 'Consultor' },
      { to: '/planner', label: 'Planejador' },
      { to: '/inventory', label: 'Inventário' },
    ],
  },
  {
    label: 'Times & Dados',
    items: [
      { to: '/teams', label: 'Times' },
      { to: '/tierlist', label: 'Tierlist' },
      { to: '/community-stats', label: 'Comunidade' },
    ],
  },
]

function isRouteActive(pathname: string, to: string): boolean {
  if (to === '/') return pathname === '/' || pathname.startsWith('/characters/')
  if (to === '/pull-advisor') return pathname === '/pull-advisor' || pathname === '/consultor'
  return pathname === to || pathname.startsWith(`${to}/`)
}

function Navbar({
  driveOn,
  onOpenBackup,
}: {
  driveOn: boolean
  onOpenBackup: () => void
}) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  // Fecha o drawer automaticamente ao navegar
  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  // Fecha com Escape e trava o scroll do body enquanto aberto
  useEffect(() => {
    if (!mobileOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [mobileOpen])

  return (
    <>
      <nav className="nav">
        <Link to="/" className="brand">Genshin Smart Team Builder</Link>

        <div className="nav-links">
          <Link to="/" className={isRouteActive(location.pathname, '/') ? 'is-active' : undefined}>Personagens</Link>
          <Link to="/roster" className={isRouteActive(location.pathname, '/roster') ? 'is-active' : undefined}>Meu Roster</Link>
          <Link to="/pull-advisor" className={isRouteActive(location.pathname, '/pull-advisor') ? 'is-active' : undefined}>Consultor</Link>
          <Link to="/weapons" className={isRouteActive(location.pathname, '/weapons') ? 'is-active' : undefined}>Armas</Link>
          <Link to="/artifacts" className={isRouteActive(location.pathname, '/artifacts') ? 'is-active' : undefined}>Artefatos</Link>
          <Link to="/teams" className={isRouteActive(location.pathname, '/teams') ? 'is-active' : undefined}>Times</Link>
          <Link to="/planner" className={isRouteActive(location.pathname, '/planner') ? 'is-active' : undefined}>Planejador</Link>
          <Link to="/inventory" className={isRouteActive(location.pathname, '/inventory') ? 'is-active' : undefined}>Inventário</Link>
          <Link to="/bestiary" className={isRouteActive(location.pathname, '/bestiary') ? 'is-active' : undefined}>Bestiário</Link>
          <Link to="/tierlist" className={isRouteActive(location.pathname, '/tierlist') ? 'is-active' : undefined}>Tierlist</Link>
          <Link to="/community-stats" className={isRouteActive(location.pathname, '/community-stats') ? 'is-active' : undefined}>Comunidade</Link>
          <Link to="/reactions" className={isRouteActive(location.pathname, '/reactions') ? 'is-active' : undefined}>Reações</Link>
          <button
            type="button"
            className={`nav-backup-btn ${driveOn ? 'is-connected' : ''}`}
            onClick={onOpenBackup}
            title="Backup local (.json) & Sync Google Drive"
          >
            <Cloud size={15} />
            <span>Backup</span>
          </button>
          <LanguageSwitcher />
        </div>

        <div className="nav-mobile-actions">
          <button
            type="button"
            className={`nav-backup-btn nav-backup-compact ${driveOn ? 'is-connected' : ''}`}
            onClick={onOpenBackup}
            title="Backup local (.json) & Sync Google Drive"
            aria-label="Backup e sincronização"
          >
            <Cloud size={16} />
            <span className="nav-backup-label">Backup</span>
          </button>
          <LanguageSwitcher />
          <button
            type="button"
            className="nav-mobile-toggle"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div
          className="nav-drawer-backdrop"
          onClick={() => setMobileOpen(false)}
          role="presentation"
        >
          <aside
            className="nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Menu de navegação"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="nav-drawer-header">
              <span className="nav-drawer-title">Navegação</span>
              <button
                type="button"
                className="nav-drawer-close"
                onClick={() => setMobileOpen(false)}
                aria-label="Fechar menu"
              >
                <X size={20} />
              </button>
            </div>
            <div className="nav-drawer-body">
              {NAV_GROUPS.map((group) => (
                <div key={group.label} className="nav-drawer-group">
                  <div className="nav-drawer-group-label">{group.label}</div>
                  <div className="nav-drawer-group-links">
                    {group.items.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        className={`nav-drawer-link ${isRouteActive(location.pathname, item.to) ? 'is-active' : ''}`}
                        onClick={() => setMobileOpen(false)}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </aside>
        </div>
      )}
    </>
  )
}

export default function App() {
  const [showBackupModal, setShowBackupModal] = useState(false)
  const [driveOn, setDriveOn] = useState(() => isDriveConnected())

  useEffect(() => {
    return attachDriveAutoSyncListener()
  }, [])

  return (
    <LanguageProvider>
      <BrowserRouter>
        <SpaceBackground />
        <Navbar driveOn={driveOn} onOpenBackup={() => setShowBackupModal(true)} />
        <MainContent />
        {showBackupModal && (
          <BackupSyncModal
            onClose={() => {
              setDriveOn(isDriveConnected())
              setShowBackupModal(false)
            }}
            onRestored={() => {
              setDriveOn(isDriveConnected())
            }}
          />
        )}
      </BrowserRouter>
    </LanguageProvider>
  )
}

function MainContent() {
  const location = useLocation()
  const isWidePage = (
    (location.pathname.startsWith('/teams/') && 
     location.pathname !== '/teams/new' && 
     !location.pathname.includes('/templates/'))
    || location.pathname === '/tierlist'
    || location.pathname === '/pull-advisor'
    || location.pathname === '/consultor'
    || location.pathname === '/community-stats'
  )

  return (
    <main className={`container ${isWidePage ? 'container-wide' : ''}`}>
      <ErrorBoundary>
      <Routes>
        <Route path="/" element={<CharactersPage />} />
        <Route path="/characters/:slug" element={<CharacterDetailPage />} />
        <Route path="/weapons" element={<WeaponsPage />} />
        <Route path="/weapons/:slug" element={<WeaponDetailPage />} />
        <Route path="/artifacts" element={<ArtifactsPage />} />
        <Route path="/artifacts/:slug" element={<ArtifactDetailPage />} />
        <Route path="/teams" element={<TeamsPage />} />
        <Route path="/teams/new" element={<TeamBuilderPage />} />
        <Route path="/teams/:id" element={<TeamDetailPage />} />
        <Route path="/planner" element={<PlannerPage />} />
        <Route path="/roster" element={<RosterPage />} />
        <Route path="/pull-advisor" element={<PullAdvisorPage />} />
        <Route path="/consultor" element={<PullAdvisorPage />} />
        <Route path="/inventory" element={<InventoryAuditPage />} />
        <Route path="/bestiary" element={<BestiaryPage />} />
        <Route path="/planner/characters" element={<PlannerCharactersPage />} />
        <Route path="/tierlist" element={<TierlistPage />} />
        <Route path="/community-stats" element={<CommunityStatsPage />} />
        <Route path="/reactions" element={<ReactionsPage />} />
        <Route path="/_debug" element={<_DebugPage />} /> {/* <-- ADICIONADO */}
      </Routes>
      </ErrorBoundary>
    </main>
  )
}