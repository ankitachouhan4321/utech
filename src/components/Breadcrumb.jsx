
import React from "react";
import { Link } from "react-router-dom";

const Breadcrumb = ({
    title = "Contact Us",
    backgroundImage = "/img/breadcrumb.jpg",
}) => {
    return (
        <section
            className="breadcrumb"
            style={{
                backgroundImage: `url("${backgroundImage}")`,
            }}
        >
            <div className="container breadcrumb-container">
                <div className="breadcrumb-content">

                    <div className="breadcrumb-subtitle">
                        <span></span>
                        U-Tech Hydraulic
                    </div>

                    <h1 className="breadcrumb-title">
                        {title}
                    </h1>

                    <nav
                        className="breadcrumb-nav"
                        aria-label="Breadcrumb"
                    >
                        <Link to="/">
                            <i className="fa-solid fa-house" aria-hidden="true"></i>
                            Home
                        </Link>

                        <i className="fa-solid fa-chevron-right breadcrumb-arrow" aria-hidden="true"></i>

                        <span aria-current="page">
                            {title}
                        </span>
                    </nav>

                </div>
            </div>

            <div className="breadcrumb-decoration" aria-hidden="true"></div>
        </section>
    );
};

export default Breadcrumb;
