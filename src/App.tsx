import { BrowserRouter } from 'react-router-dom'
import { Route } from 'react-router-dom'
import { Routes } from 'react-router-dom'
import LayoutHandling from './Layout/LayoutComponent'
import Home from './components/home'
 
import Aftersell from './components/aftersell'
import Productselling from './components/productselling'
import FeaturedProducts from './components/featureproduct'

function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<LayoutHandling/>}>
        <Route index element={<Home/>} />
        <Route path='home' element={<Home/>} />
        
        <Route path='aftersell' element={<Aftersell/>} />
        <Route path='productselling' element={<Productselling />} />
        <Route path='featureproduct' element={<FeaturedProducts/>}/>
      </Route>
</Routes>
      
    </BrowserRouter>
  )
}

export default App