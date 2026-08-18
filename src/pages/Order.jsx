import React, {useEffect,useMemo,useState} from "react";
import {FaSearch,FaBackward,FaForward} from "react-icons/fa";
import {getAllOrdersAPI} from "../services/apiService";
function Order() {
    const [orders, setOrders] =
    useState([]);

  const [searchKey, setSearchKey] =
    useState("");

  const [status, setStatus] =
    useState("All");

  const [sortDate, setSortDate] =
    useState("newest");

  const [currentPage, setCurrentPage] =
    useState(1);

  const rowsPerPage = 5;


  useEffect(() => {

    const getOrders =
      async () => {

        try {

          const response =
            await getAllOrdersAPI();

          if (
            response.status === 200
          ) {

            setOrders(
              response.data
            );

          }

        } catch (error) {

          console.log(error);

        }

      };

    getOrders();

  }, []);


  const filteredOrders =
    useMemo(() => {

      let result =
        orders.filter(
          (order) =>
            order.customer
              .toLowerCase()
              .includes(
                searchKey.toLowerCase()
              )
        );


      if (status !== "All") {

        result =
          result.filter(
            (order) =>
              order.status ===
              status
          );

      }


      result =
        [...result].sort(
          (a, b) => {

            const dateA =
              new Date(a.date);

            const dateB =
              new Date(b.date);

            return sortDate ===
              "newest"

              ? dateB - dateA

              : dateA - dateB;

          }
        );


      return result;

    }, [
      orders,
      searchKey,
      status,
      sortDate
    ]);


  useEffect(() => {

    setCurrentPage(1);

  }, [
    searchKey,
    status,
    sortDate
  ]);


  const totalAmount =
    filteredOrders.reduce(
      (sum, order) =>
        sum + Number(order.total),
      0
    );


  const totalPages =
    Math.ceil(
      filteredOrders.length /
      rowsPerPage
    );


  const lastIndex =
    currentPage *
    rowsPerPage;

  const firstIndex =
    lastIndex -
    rowsPerPage;


  const currentOrders =
    filteredOrders.slice(
      firstIndex,
      lastIndex
    );
  return (
    <div className="container my-5">

      <div className="d-flex justify-content-between align-items-center mb-4">

        <div>

          <h1>
            All Orders
          </h1>

          <p>
            Search and manage customer orders.
          </p>

        </div>

        <h4>
          Total: ₹
          {totalAmount.toLocaleString()}
        </h4>

      </div>


      <div className="row mb-4">

        <div className="col-lg-5">

          <div className="position-relative">

            <input
              type="text"
              className="form-control"
              placeholder="Search customer"
              value={searchKey}
              onChange={(e) =>
                setSearchKey(
                  e.target.value
                )
              }
            />

            <FaSearch
              style={{
                position:
                  "absolute",
                right: "15px",
                top: "12px"
              }}
            />

          </div>

        </div>


        <div className="col-lg-3">

          <select
            className="form-select"
            value={status}
            onChange={(e) =>
              setStatus(
                e.target.value
              )
            }
          >

            <option value="All">
              All Status
            </option>

            <option value="Pending">
              Pending
            </option>

            <option value="Shipped">
              Shipped
            </option>

            <option value="Delivered">
              Delivered
            </option>

          </select>

        </div>


        <div className="col-lg-3">

          <select
            className="form-select"
            value={sortDate}
            onChange={(e) =>
              setSortDate(
                e.target.value
              )
            }
          >

            <option value="newest">
              Newest First
            </option>

            <option value="oldest">
              Oldest First
            </option>

          </select>

        </div>

      </div>


      <div className="table-responsive">

        <table className="table table-hover">

          <thead>

            <tr className="table-dark">

              <th>#</th>

              <th>Customer</th>

              <th>Date</th>

              <th>Status</th>

              <th>Items</th>

              <th>Total</th>

            </tr>

          </thead>


          <tbody>

            {currentOrders.length > 0 ? (

              currentOrders.map(
                (order, index) => (

                  <tr key={order.id}>

                    <td>
                      {index + 1}
                    </td>

                    <td>
                      {order.customer}
                    </td>

                    <td>
                      {order.date}
                    </td>

                    <td>

                      <span
                        className={
                          order.status ===
                          "Delivered"

                            ? "text-success"

                            : order.status ===
                              "Pending"

                            ? "text-warning"

                            : "text-primary"
                        }
                      >
                        {order.status}
                      </span>

                    </td>

                    <td>
                      {order.items}
                    </td>

                    <td>
                      ₹
                      {order.total.toLocaleString()}
                    </td>

                  </tr>

                )
              )

            ) : (

              <tr>

                <td
                  colSpan="6"
                  className="text-center"
                >
                  No orders found
                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>


      <div className="d-flex justify-content-center align-items-center mt-4">

        <button
          className="btn"
          onClick={() =>
            setCurrentPage(
              currentPage - 1
            )
          }
          disabled={
            currentPage === 1
          }
        >
          <FaBackward />
        </button>


        <span className="mx-3">
          {currentPage} of{" "}
          {totalPages}
        </span>


        <button
          className="btn"
          onClick={() =>
            setCurrentPage(
              currentPage + 1
            )
          }
          disabled={
            currentPage ===
              totalPages ||
            totalPages === 0
          }
        >
          <FaForward />
        </button>

      </div>

    </div>
  )
}

export default Order