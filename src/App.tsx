import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './layouts/Layout'
import Home from './pages/Home'
import About from './pages/About'
import CoinPage from './pages/currencies/CoinPage'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="currencies/:coinId" element={<CoinPage />} />
        </Route>
      </Routes>
    </Router>
  )
}

export default App
