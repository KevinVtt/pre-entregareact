import { Link } from "react-router-dom";
import { useCartContext } from "../../context/useCartContext";

export const Navbar = () => {

    const {totalProductos} = useCartContext();

    return (
        <header className="navbar-header">
            <div className="logo">
                🛍️ Tienda React
            </div>
            <nav className="nav-links">
                <Link to="/">Inicio</Link>
                <Link to="/productos">Productos</Link>
                <Link to="/contacto">Contacto</Link>
                <Link to="/carrito">Carrito 🛒 ({totalProductos})</Link>
            </nav>
        </header>
    );
};