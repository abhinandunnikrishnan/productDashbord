import React, {useCallback,useEffect,useMemo,useState} from "react";
import { Link } from "react-router-dom";
import {FaPlus,FaBackward,FaForward} from "react-icons/fa";
import {getAllProductsAPI,deleteProductAPI} from "../services/apiService";
import SearchBar from "../components/SearchBar";
import ProductTable from "../components/ProductTable";
import { toast } from "react-toastify";
function Products() {
  const [allProducts, setAllProducts] = useState([]);
  const [searchKey, setSearchKey] = useState("");
  const [category, setCategory] =useState("All");
  const [stockFilter, setStockFilter] = useState("All");
  const [priceSort, setPriceSort] =useState("default");
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] =useState(true);
  const [error, setError] =useState("");
  const rowsPerPage = 5;
  const getProducts = useCallback(async () => {
    try {
      setLoading(true);
      const response =
        await getAllProductsAPI();
      if (response.status === 200) {
        setAllProducts(response.data);
      }
    } catch (error) {
      console.log(error);
      setError(
        "Unable to load products"
      );
    } finally {
      setLoading(false);
    }
  }, []);
  useEffect(() => {
    getProducts();
  }, [getProducts]);
  const removeProduct = async (id) => {
    const confirmDelete =
      window.confirm(
        "Do you want to delete this product?"
      );
    if (!confirmDelete) return;
    try {
      const response =
        await deleteProductAPI(id);
      if (
        response.status === 200 ||
        response.status === 204
      ) {
        toast.success(
          "Product deleted successfully"
        );
        getProducts();
      }
    } catch (error) {
      toast.error(
        "Failed to delete product"
      );
    }
  };
  const categories = useMemo(() => {
    return [
      "All",
      ...new Set(
        allProducts.map(
          (product) =>
            product.category
        )
      )
    ];
  }, [allProducts]);

  const filteredProducts =
    useMemo(() => {
      let result =
        allProducts.filter(
          (product) =>
            product.name
              .toLowerCase()
              .includes(
                searchKey.toLowerCase()
              )
        );

      if (category !== "All") {
        result =
          result.filter(
            (product) =>
              product.category ===
              category
          );
      }

      if (
        stockFilter ===
        "In Stock"
      ) {
        result =
          result.filter(
            (product) =>
              product.stock > 0
          );
      }

      if (
        stockFilter ===
        "Out of Stock"
      ) {
        result =
          result.filter(
            (product) =>
              product.stock === 0
          );

      }


      if (priceSort === "low") {

        result =
          [...result].sort(
            (a, b) =>
              a.price - b.price
          );

      }


      if (priceSort === "high") {

        result =
          [...result].sort(
            (a, b) =>
              b.price - a.price
          );

      }


      return result;

    }, [
      allProducts,
      searchKey,
      category,
      stockFilter,
      priceSort
    ]);


  useEffect(() => {

    setCurrentPage(1);

  }, [
    searchKey,
    category,
    stockFilter,
    priceSort
  ]);


  const totalPages =
    Math.ceil(
      filteredProducts.length /
      rowsPerPage
    );


  const lastIndex =
    currentPage * rowsPerPage;

  const firstIndex =
    lastIndex - rowsPerPage;


  const currentProducts =
    filteredProducts.slice(
      firstIndex,
      lastIndex
    );


  if (loading) {
    return (
      <div className="container my-5 text-center">
        <h3>
          Loading products...
        </h3>
      </div>
    );

  }
  return (
    <div className="container my-5">

      <div className="d-flex justify-content-between align-items-center mb-4">

        <div>

          <h1>
            All Products
          </h1>

          <p>
            Search, filter and manage
            your store products.
          </p>

        </div>


        <Link
          to="/products/add"
          className="btn text-light"
          style={{
            backgroundColor:
              "#755846"
          }}
        >
          <FaPlus /> Add Product
        </Link>

      </div>


      {error && (

        <div className="alert alert-danger">
          {error}
        </div>

      )}


      <div className="row g-3 mb-4">

        <div className="col-lg-4">

          <SearchBar
            searchKey={searchKey}
            setSearchKey={setSearchKey}
            placeholder="Search product by name"
          />

        </div>


        <div className="col-lg-2">

          <select
            className="form-select"
            value={category}
            onChange={(e) =>
              setCategory(e.target.value)
            }
          >

            {categories.map(
              (item) => (

                <option
                  key={item}
                  value={item}
                >
                  {item}
                </option>

              )
            )}

          </select>

        </div>


        <div className="col-lg-2">

          <select
            className="form-select"
            value={stockFilter}
            onChange={(e) =>
              setStockFilter(
                e.target.value
              )
            }
          >

            <option value="All">
              All Stock
            </option>

            <option value="In Stock">
              In Stock
            </option>

            <option value="Out of Stock">
              Out of Stock
            </option>

          </select>

        </div>


        <div className="col-lg-2">

          <select
            className="form-select"
            value={priceSort}
            onChange={(e) =>
              setPriceSort(
                e.target.value
              )
            }
          >

            <option value="default">
              Sort Price
            </option>

            <option value="low">
              Low to High
            </option>

            <option value="high">
              High to Low
            </option>

          </select>

        </div>

      </div>


      <ProductTable
        products={currentProducts}
        removeProduct={removeProduct}
      />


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

export default Products