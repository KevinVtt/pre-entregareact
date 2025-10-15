import './Layout.css'
import { Footer } from './Footer';
import { Navbar } from './Navbar';
import { Outlet } from 'react-router-dom';

export const Layout = () => {
    return (
        <div className="app-layout">
            <Navbar />
            <main>
                <Outlet/>
            </main>
            <Footer />  
        </div>
    );
};