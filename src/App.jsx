import { Outlet } from 'react-router'
import './App.css'
import Footer from './components/footer/Footer'
import Header from './components/header/Header'

function App() {

  return (
    <>
      <Header />
      <main className='max-w-7xl mx-auto'>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}

export default App