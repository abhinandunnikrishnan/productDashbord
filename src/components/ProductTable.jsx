import React from 'react'
import { Link } from "react-router-dom";
import {FaEye,FaEdit,FaTrash} from "react-icons/fa";
function ProductTable({products,removeProduct}) {
  return (
    <div className="table-responsive">
      <table className="table table-hover">
        <thead>
          <tr className="table-dark">
            <th>#</th>
            <th>Product</th>
            <th>Category</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Rating</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.length > 0 ? (
            products.map((product, index) => (
              <tr key={product.id}>
                <td>
                  {index + 1}
                </td>
                <td>
                  <div className="d-flex align-items-center">
                    <img
                      src={product.image}
                      alt={product.name}
                      width="55"
                      height="55"
                      className="rounded me-3"
                      style={{
                        objectFit: "cover"
                      }}
                    />
                    <strong>
                      {product.name}
                    </strong>
                  </div>
                </td>
                <td>
                  {product.category}
                </td>
                <td>
                  ₹{product.price}
                </td>
                <td>
                  {product.stock > 0 ? (
                    <span className="text-success">
                      {product.stock}
                    </span>
                  ) : (
                    <span className="text-danger">
                      Out of stock
                    </span>
                  )}
                </td>
                <td>
                  ⭐ {product.rating}
                </td>
                <td>
                  <Link
                    to={`/products/${product.id}`}
                    className="btn text-primary"
                  >
                    <FaEye />
                  </Link>

                  <Link
                    to={`/products/edit/${product.id}`}
                    className="btn text-warning"
                  >
                    <FaEdit />
                  </Link>

                  <button
                    onClick={() =>
                      removeProduct(product.id)
                    }
                    className="btn text-danger"
                  >
                    <FaTrash />
                  </button>

                </td>

              </tr>

            ))

          ) : (

            <tr>

              <td
                colSpan="7"
                className="text-center"
              >
                No products found
              </td>

            </tr>

          )}

        </tbody>

      </table>

    </div>
  )
}

export default ProductTable