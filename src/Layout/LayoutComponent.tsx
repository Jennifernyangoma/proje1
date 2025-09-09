import { Outlet } from "react-router-dom"
import Navbar from "../components/navbar"
import Footer from "../components/footer"
import ProductCard from "../components/product-card"
import Aftersell from "../components/aftersell"


const LayoutHandling=()=>{
    return(
        <>
     <Navbar/>
    <Outlet/>
    < ProductCard/>
    <Aftersell/>
    <Footer/>
        </>
    )
}
export default LayoutHandling