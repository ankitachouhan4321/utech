
import React from "react";
import CategoryPage from "./CategoryPage";
import { Helmet } from 'react-helmet-async';


const PlasticPallets = () => {
    return (
        <>
            <Helmet>
                <title>Category page</title>
            </Helmet>

            <CategoryPage
                category="plastic-pallets"
                title="Plastic Pallets"
                heading="Plastic Pallets Manufacturer in Delhi"
                description="Pilco is a leading manufacturer and supplier of plastic pallets in Delhi, offering quality products for industrial storage, warehouse operations and material handling applications. Our plastic pallets are manufactured using quality raw materials to provide durability, strength and reliable performance. Available in various sizes, designs and load capacities, our plastic pallets are designed to meet different industrial requirements while offering competitive pricing and efficient storage solutions."
            >
            </CategoryPage>
        </>

    );
};

export default PlasticPallets;
