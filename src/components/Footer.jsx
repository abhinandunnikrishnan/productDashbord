import React from 'react'
import {IoIosMail} from "react-icons/io";
import {FaPhoneAlt,FaInstagram,FaFacebook,FaWhatsapp} from "react-icons/fa";
function Footer() {
  return (
    <div
      style={{
        backgroundColor: "black"
      }}
      className="container-fluid text-light p-5 mt-5"
    >
      <div className="row">

        <div className="col-lg-6 ">
          <h4 className="mb-3">
            Shop Manager
          </h4>

          <p style={{ textAlign: "justify" }}>
            A simple product and order management
            dashboard for managing products, stock,
            customers and orders efficiently.
          </p>
        </div>

        <div className="col-lg-6 ps-5">

          <h4 className="mb-3">
            Contact Us
          </h4>

          <p>
            <IoIosMail /> shopmanager@gmail.com
          </p>

          <p>
            <FaPhoneAlt /> 9947409747
          </p>

          <h5 className="my-3">
            Contact With Us
          </h5>

          <div className="fs-5">
            <FaInstagram />

            <FaFacebook className="mx-3" />

            <FaWhatsapp />
          </div>

        </div>

      </div>

      <h6 className="text-center my-4 ">
        Designed & Built With ❤️ using React
      </h6>

    </div>
  )
}

export default Footer