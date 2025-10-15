import './Product.css'

export const Product = ({name, price, category,stock,cantidad, description,type}) => {

    return(
        type === "detalle" ? 
        <article className="product-card">
            <div className="card-header">
                <h2 className="product-name">{name}</h2>
                <span className="product-category">{category}</span>
            </div>
            
            <div className="card-body">
                <p className="product-description">{description}</p>
                <div className="product-price-tag">
                    Precio: <span className="price-value">${price}</span>
                </div>
                <div className="product-price-tag">
                    Cantidad en stock: <span className="price-value">{stock}</span>
                </div>
            </div>

        </article> :
        <article className="product-card">
            <div className="card-header">
                <h2 className="product-name">{name}</h2>
            </div>
            
            <div className="card-body">
                <div className="product-price-tag">
                    Precio: <span className="price-value">${price}</span>
                </div>
                <div className="product-price-tag">
                    Cantidad en stock: <span className="price-value">{stock}</span>
                </div>
            </div>
            
        </article>
    )
}