import { Outlet } from "react-router-dom/dist"
import ScrollToTop from "../components/ScrollToTop"
import { Navbar } from "../components/Navbar"
import { Footer } from "../components/Footer"
import Characters from "./Characters"
import Planets from "./Planets"
import Vehicles from "./Vehicles"

 

// Base component that maintains the navbar and footer throughout the page and the scroll to top functionality.
export const Layout = () => {
    return (
        <ScrollToTop>
            <Navbar />
            <Characters />
            <Planets />
            <Vehicles />
            
                <Outlet />
            {/* <Footer /> */}
        </ScrollToTop>
    )
}