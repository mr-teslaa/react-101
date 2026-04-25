import React from "react";


const Navigation = () => {
    return (
        <header className="header navbar bg-light navbar-expand-lg shadow-sm">
            <nav className="container px-3">
                <a href="/" className="navbar-brand">
                    Rabeya Baten Foundation
                </a>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarCollapse1"
                    aria-expanded="false">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div id="navbarCollapse1" className="collapse navbar-collapse">
                    <ul className="navbar-nav ms-auto">
                        <li className="nav-item">
                            <a href="/" className="nav-link">Home</a>
                        </li>
                        <li className="nav-item">
                            <a href="/" className="nav-link">Products</a>
                        </li>
                    </ul>
                </div>
            </nav>
        </header>
    );
}

export default Navigation;