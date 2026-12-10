import { MotionConfig } from 'framer-motion'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages'

const App = () => {
  return (
    <MotionConfig reducedMotion='user'>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home />} />
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  )
}

export default App
