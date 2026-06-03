import './App.css'
import { Route, Routes } from 'react-router'
import Home from './screens/Home'
import HomeContextProvider from './context/home/HomeContextProvider.jsx'

function App() {
  return (
    <HomeContextProvider>
      <Routes>
        <Route path='/' element={<Home />} />
      </Routes>
    </HomeContextProvider>
  )
}

export default App
