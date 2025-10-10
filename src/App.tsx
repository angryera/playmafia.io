import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import GetStartedPage from './pages/GetStartedPage'

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/get-started" element={<GetStartedPage />} />
          {/* Modal routes are handled by Layout component */}
          <Route path="/terms-of-service" element={<HomePage />} />
          <Route path="/game-support" element={<HomePage />} />
          <Route path="/updates" element={<HomePage />} />
          <Route path="/roadmap" element={<HomePage />} />
          <Route path="/press-kit" element={<HomePage />} />
        </Routes>
      </Layout>
    </Router>
  )
}

export default App