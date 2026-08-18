import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from "./pages/Home";
import Products from "./pages/Products";
import AddProduct from "./pages/AddProduct";
import EditProduct from "./pages/EditProduct";
import ViewProduct from "./pages/ViewProduct";
import Order from "./pages/Order";
import Pnf from './pages/Pnf';
import Header from "./components/Header";
import Footer from "./components/Footer";
import { ToastContainer } from 'react-toastify';


function App() {

  return (
    <>
    <Header/>
     <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path="/products" element={<Products />} />
      <Route path="/products/add" element={<AddProduct />} />
      <Route path="/products/edit/:id" element={<EditProduct />} />
      <Route path="/products/:id" element={<ViewProduct />} />
      <Route path="/order" element={<Order />} />
      <Route path="/*" element={<Pnf/>}/>
     </Routes>
     <Footer/>
     <ToastContainer
        position="top-center"
        theme="colored"
        autoClose={3000}
      />
    </>
  )
}

export default App
