import React, {useEffect,useMemo,useState} from "react";
import { Link } from "react-router-dom";
import {FaBox,FaShoppingCart,FaRupeeSign,FaExclamationTriangle} from "react-icons/fa";
import {getAllProductsAPI,getAllOrdersAPI} from "../services/apiService";
function Home() {
    const [products, setProducts] =
    useState([]);

  const [orders, setOrders] =
    useState([]);

  const [loading, setLoading] =
    useState(true);


  useEffect(() => {

    const getData =
      async () => {

        try {

          const [
            productResponse,
            orderResponse
          ] = await Promise.all([

            getAllProductsAPI(),

            getAllOrdersAPI()

          ]);


          if (
            productResponse.status === 200
          ) {

            setProducts(
              productResponse.data
            );

          }


          if (
            orderResponse.status === 200
          ) {

            setOrders(
              orderResponse.data
            );

          }

        } catch (error) {

          console.log(error);

        } finally {

          setLoading(false);

        }

      };

    getData();

  }, []);


  const totalRevenue =
    useMemo(() => {

      return orders.reduce(
        (sum, order) =>
          sum + Number(order.total),
        0
      );

    }, [orders]);


  const outOfStock =
    products.filter(
      (product) =>
        product.stock === 0
    ).length;


  const topProducts =
    useMemo(() => {

      return [...products]
        .sort(
          (a, b) =>
            b.sales - a.sales
        )
        .slice(0, 5);

    }, [products]);


  if (loading) {

    return (
      <div className="container my-5 text-center">
        <h3>
          Loading dashboard...
        </h3>
      </div>
    );

  }
  return (
    <>

      {/* HERO */}

      <div
        className="dashboard-hero d-flex justify-content-center align-items-center"
      >

        <div className="dashboard-hero-content text-center text-light">

          <h1>
            Product & Order
            Management Dashboard
          </h1>

          <p>
            Manage your products,
            orders and store performance
            from one place.
          </p>

          <Link
            to="/products"
            className="btn text-light"
            style={{
              backgroundColor:
                "#755846"
            }}
          >
            Manage Products
          </Link>

        </div>

      </div>


      {/* ABOUT */}

      <div className="container my-5">

        <h1 className="text-center mb-5">
          Store Overview
        </h1>


        <div className="row g-4">

          <div className="col-lg-3">

            <div className="dashboard-card text-center">

              <FaBox size={35} />

              <h5 className="mt-3">
                Total Products
              </h5>

              <h2>
                {products.length}
              </h2>

            </div>

          </div>


          <div className="col-lg-3">

            <div className="dashboard-card text-center">

              <FaShoppingCart size={35} />

              <h5 className="mt-3">
                Total Orders
              </h5>

              <h2>
                {orders.length}
              </h2>

            </div>

          </div>


          <div className="col-lg-3">

            <div className="dashboard-card text-center">

              <FaRupeeSign size={35} />

              <h5 className="mt-3">
                Total Revenue
              </h5>

              <h2>
                ₹
                {totalRevenue.toLocaleString()}
              </h2>

            </div>

          </div>


          <div className="col-lg-3">

            <div className="dashboard-card text-center">

              <FaExclamationTriangle
                size={35}
              />

              <h5 className="mt-3">
                Out of Stock
              </h5>

              <h2>
                {outOfStock}
              </h2>

            </div>

          </div>

        </div>

      </div>


      {/* TOP PRODUCTS */}

      <div className="container my-5">

        <h1 className="text-center mb-5">
          Top 5 Products
        </h1>


        <div className="row">

          {topProducts.map(
            (product, index) => (

              <div
                className="col-lg-4 col-md-6 mb-4"
                key={product.id}
              >

                <div className="card h-100 shadow-sm">

                  <img
                    src={product.image}
                    className="card-img-top"
                    alt={product.name}
                    style={{
                      height: "230px",
                      objectFit: "cover"
                    }}
                  />

                  <div className="card-body">

                    <h5>
                      #{index + 1}{" "}
                      {product.name}
                    </h5>

                    <p>
                      {product.category}
                    </p>

                    <p>
                      ⭐ {product.rating}
                    </p>

                    <p>
                      Sales:{" "}
                      <strong>
                        {product.sales}
                      </strong>
                    </p>

                    <h5>
                      ₹{product.price}
                    </h5>

                  </div>

                </div>

              </div>

            )
          )}

        </div>

      </div>

    </>
  )
}

export default Home