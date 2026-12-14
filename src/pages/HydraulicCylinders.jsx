
import React from "react";
import CategoryPage from "./CategoryPage";
import { Helmet } from "react-helmet-async";


const HydraulicCylinders = () => {
    return (
        <>
          
          <Helmet>
                <title>Hydraulic Cylinders - U-Tech Hydraulic</title>
          </Helmet>

            <CategoryPage
                category="hydraulic-cylinders"
                title="Hydraulic Cylinders"
                heading="Hydraulic Cylinders"

                description="U-Tech Hydraulic manufactures and supplies a wide range of Hydraulic Cylinders, including Industrial, Single Acting, Double Acting, Tie Rod, Welded, and Lift Hydraulic Cylinders. Designed for reliable performance and smooth operation, our cylinders are available in bore sizes from 32 mm to 500 mm and stroke sizes from 25 mm to 5000 mm. With robust construction, high efficiency, low maintenance, and long service life, our Hydraulic Cylinders meet diverse industrial, lifting, and material handling requirements. "

                >

                
            </CategoryPage>
        </>

    );
};

export default HydraulicCylinders;
