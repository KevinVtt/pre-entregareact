import { useEffect, useState } from "react"
import '../ProductList/ProductList.css';
import { ProductList } from "../ProductList/ProductList";

export const ProductListContainer = () => {

    const [products,setProducts] = useState([])

    useEffect(() => {
        fetch("https://68e405048e116898997ac4d2.mockapi.io/api/product").
        then((res) =>{
            if(!res.ok){
                throw new Error("Error en la solicitud")
            }
            return res.json();
        })
        .then((data) => {
            setProducts(data)
        })
        .catch(error => console.log(error))
    },[])

    return(
        <main className="app-main-content">
            <ProductList products={products}/>
        </main>
    )
}