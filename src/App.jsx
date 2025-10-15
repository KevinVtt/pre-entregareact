import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout/Layout'
import { ProductListContainer } from './components/ProductListContainer/ProductListContainer'
import { Carrito } from './components/Carrito/Carrito'
import { ItemDetail } from './components/ItemDetail/ItemDetail'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />} >
          <Route index element={<ProductListContainer/>}/>
          <Route path="productos" element={<ProductListContainer/>}/>
          <Route path="carrito" element={<Carrito />}/>
          <Route path="contacto" element={<h2>Pagina de contacto</h2>}/>
          <Route path="productos/:id" element={<ItemDetail/>}/>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
