import { Header } from "./header";
import { Outlet } from "react-router-dom";
import { Cart } from "./cart.jsx";
import { useSelector } from "react-redux";


export function Layout() {
    const cartStatus = useSelector(store => store.cart.status);

    return (
        <div className="bg-zinc-300">
           <main className={`w-[1200px] max-w-full m-auto p-6 transform transition-transform duration-500
            ${cartStatus === true ? "-translate-x-56" : ""}`}>
            <Header />
            <Outlet />
            </main> 
            <Cart />
        </div>
    )
}
