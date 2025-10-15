export const Footer = () => {
    return (
        <footer className="footer-bar">
            <p>&copy; {new Date().getFullYear()} Mi Tienda React. Todos los derechos reservados.</p>
            <div className="social-links">
                {/* Íconos de redes sociales */}
                <span>Facebook | Instagram</span>
            </div>
        </footer>
    );
};