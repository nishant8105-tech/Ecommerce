import React from "react";
import "./DesciptionBox.css";

const DescriptionBox = () => {
  return (
    <div className="DescriptionBox">
      <div className="DescriptionBox-navigator">
        <div className="Description-nav-box">Description</div>
        <div className="Description-nav-box-fade">Reviews</div>
      </div>
      <div className="Description-box-Description">
        <p>
          An e-commerce website is an online platform that facilitates the
          buying and selling of products or services over the internet. It
          serves as a virtual marketplace where businesses and individuals can
          showcase their products, interact with customers, and conduct
          transactions without the need for a physical presence. E-commerce
          websites have gained immense popularity due to their convenience,
          accessibility, and the global reach they offer.
        </p>
        <p>
          E-commerce websites typically display products or services along with
          detailed descriptions, images, prices, and any available variations
          (e.g., sizes, colors). Each product usually has its own dedicated page
          with relevant information
        </p>
      </div>
    </div>
  );
};

export default DescriptionBox;
