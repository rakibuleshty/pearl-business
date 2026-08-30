import { Outlet } from "react-router";
import Navbar from "~/navbar/navbar";
import "./layout.css"
import Hero from "~/hero/hero";
import Footer from "~/footer/footer";

export default function Layout() {
    return (
        <div>
            <div className="layout">
                <div className="background-image">
                    <Navbar />
                    <Hero />
                </div>
                <Outlet />
            </div>
            <Footer />
        </div>
    );
}