import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/layout/Layout'
import { CalendarPage } from './pages/CalendarPage'
import { BoardPage } from './pages/BoardPage'
import { LibraryPage } from './pages/LibraryPage'
import { ReportingPage } from './pages/ReportingPage'

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Navigate to="/calendar" replace />} />
          <Route path="/calendar" element={<CalendarPage />} />
          <Route path="/board" element={<BoardPage />} />
          <Route path="/library" element={<LibraryPage />} />
          <Route path="/reporting" element={<ReportingPage />} />
          <Route path="*" element={<Navigate to="/calendar" replace />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}

export default App
