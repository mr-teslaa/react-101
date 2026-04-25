import React from "react";
import Header from "./header/Header";
import Footer from "./footer/Footer";
import Body from "./body/Body";

const MainComponent = () => {
    return (
        <div>
            <Header />
            <div className="container my-3">
                <Body />
            </div>
            <Footer />
        </div>
    );
}

export default MainComponent;