import Header from "./include/Header";
import Footer from "./include/Footer";
import {useEffect} from "react";
import {useLocation} from "react-router-dom";

function Base({children}) {
    const {pathname} = useLocation();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);
    return (
        <>
            <div className="fix">
                <Header/>
                {children}
                <Footer/>
            </div>
        </>
    );
}

export default Base;
