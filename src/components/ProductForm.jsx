import React, {useEffect,useState} from "react";
const emptyProduct = {
  name: "",
  category: "",
  price: "",
  stock: "",
  rating: "",
  sales: "",
  image: ""
};
function ProductForm({
  initialData,
  onSubmit
}) {
    const [product, setProduct] =
    useState(emptyProduct);

  const [errors, setErrors] =
    useState({});


  useEffect(() => {

    if (initialData) {

      setProduct({
        name:
          initialData.name || "",

        category:
          initialData.category || "",

        price:
          initialData.price || "",

        stock:
          initialData.stock || "",

        rating:
          initialData.rating || "",

        sales:
          initialData.sales || "",

        image:
          initialData.image || ""
      });

    }

  }, [initialData]);


  const handleChange = (e) => {

    const {
      name,
      value
    } = e.target;

    setProduct({
      ...product,
      [name]: value
    });

  };


  const validate = () => {

    const newErrors = {};


    if (!product.name.trim()) {

      newErrors.name =
        "Product name is required";

    }


    if (!product.category.trim()) {

      newErrors.category =
        "Category is required";

    }


    if (
      product.price === "" ||
      Number(product.price) <= 0
    ) {

      newErrors.price =
        "Enter a valid price";

    }


    if (
      product.stock === "" ||
      Number(product.stock) < 0
    ) {

      newErrors.stock =
        "Enter valid stock";

    }


    if (
      product.rating === "" ||
      Number(product.rating) < 0 ||
      Number(product.rating) > 5
    ) {

      newErrors.rating =
        "Rating must be between 0 and 5";

    }


    if (
      product.sales === "" ||
      Number(product.sales) < 0
    ) {

      newErrors.sales =
        "Enter valid sales";

    }


    if (!product.image.trim()) {

      newErrors.image =
        "Image URL is required";

    }


    setErrors(newErrors);

    return (
      Object.keys(newErrors)
        .length === 0
    );

  };


  const handleSubmit = (e) => {

    e.preventDefault();

    if (!validate()) return;


    const finalProduct = {

      name: product.name,

      category:
        product.category,

      price:
        Number(product.price),

      stock:
        Number(product.stock),

      rating:
        Number(product.rating),

      sales:
        Number(product.sales),

      image:
        product.image

    };


    onSubmit(finalProduct);

  };


  const resetForm = () => {

    setProduct(
      initialData ||
      emptyProduct
    );

    setErrors({});

  };

  return (
    <form
      onSubmit={handleSubmit}
      className="shadow p-4 rounded"
    >

      <div className="row">

        <div className="col-lg-6 mb-3">

          <label className="form-label">
            Product Name
          </label>

          <input
            type="text"
            name="name"
            value={product.name}
            onChange={handleChange}
            className="form-control"
          />

          <small className="text-danger">
            {errors.name}
          </small>

        </div>


        <div className="col-lg-6 mb-3">

          <label className="form-label">
            Category
          </label>

          <input
            type="text"
            name="category"
            value={product.category}
            onChange={handleChange}
            className="form-control"
          />

          <small className="text-danger">
            {errors.category}
          </small>

        </div>


        <div className="col-lg-6 mb-3">

          <label className="form-label">
            Price
          </label>

          <input
            type="number"
            name="price"
            value={product.price}
            onChange={handleChange}
            className="form-control"
          />

          <small className="text-danger">
            {errors.price}
          </small>

        </div>


        <div className="col-lg-6 mb-3">

          <label className="form-label">
            Stock
          </label>

          <input
            type="number"
            name="stock"
            value={product.stock}
            onChange={handleChange}
            className="form-control"
          />

          <small className="text-danger">
            {errors.stock}
          </small>

        </div>


        <div className="col-lg-6 mb-3">

          <label className="form-label">
            Rating
          </label>

          <input
            type="number"
            min="0"
            max="5"
            step="0.1"
            name="rating"
            value={product.rating}
            onChange={handleChange}
            className="form-control"
          />

          <small className="text-danger">
            {errors.rating}
          </small>

        </div>


        <div className="col-lg-6 mb-3">

          <label className="form-label">
            Sales
          </label>

          <input
            type="number"
            name="sales"
            value={product.sales}
            onChange={handleChange}
            className="form-control"
          />

          <small className="text-danger">
            {errors.sales}
          </small>

        </div>


        <div className="col-12 mb-3">

          <label className="form-label">
            Image URL
          </label>

          <input
            type="text"
            name="image"
            value={product.image}
            onChange={handleChange}
            className="form-control"
          />

          <small className="text-danger">
            {errors.image}
          </small>

        </div>

      </div>


      <button
        type="submit"
        className="btn text-light me-2"
        style={{
          backgroundColor:
            "#755846"
        }}
      >
        {initialData
          ? "Update Product"
          : "Add Product"}
      </button>


      <button
        type="button"
        onClick={resetForm}
        className="btn btn-secondary"
      >
        Reset
      </button>

    </form>
  )
}

export default ProductForm