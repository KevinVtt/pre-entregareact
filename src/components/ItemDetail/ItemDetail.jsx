import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { Product } from "../Product/Product"
import './ItemDetail.css';

export const ItemDetail = () => {
    const { id } = useParams()
    const [products, setProducts] = useState([])

    useEffect(() => {
        fetch("https://68e405048e116898997ac4d2.mockapi.io/api/product")
            .then((res) => {
                if (!res.ok) {
                    throw new Error("Error en la solicitud")
                }
                return res.json();
            })
            .then((data) => {
                setProducts(data)
            })
            .catch(error => console.log(error))
    }, [])

    const productoPorId = products.find((prod) => {
        return prod.id === id;
    })

    return (
        <div className="item-detail-container">
            {productoPorId ? (
                <div className="product-detail">
                    <Product {...productoPorId} type={"detalle"} />
                </div>
            ) : (
                <p className="loading-message">Cargando producto...</p>
            )}
        </div>
    )
}