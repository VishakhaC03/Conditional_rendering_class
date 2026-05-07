import React, { Component } from "react";

class App extends Component {
  constructor(props) {
    super(props);

    this.state = {
      selectedCategory: "All",

      products: [
        { id: 1, name: "iPhone 15", price: "₹80,000", category: "Phones" },
        { id: 2, name: "Samsung Galaxy", price: "₹60,000", category: "Phones" },
        { id: 3, name: "Nike Air Max", price: "₹5,000", category: "Shoes" },
        { id: 4, name: "Puma Sneakers", price: "₹4,500", category: "Shoes" },
        { id: 5, name: "Rolex Watch", price: "₹1,20,000", category: "Watches" },
        { id: 6, name: "T-Shirt", price: "₹800", category: "Clothes" },
        { id: 7, name: "Jeans", price: "₹1,500", category: "Clothes" }
      ]
    };
  }

  handleCategory = (category) => {
    this.setState({ selectedCategory: category });
  };

  render() {
    const { products, selectedCategory } = this.state;

    const filteredProducts =
      selectedCategory === "All"
        ? products
        : products.filter(
            (product) => product.category === selectedCategory
          );

    return (
      <div className="container py-5">
        <h1 className="text-center mb-4 text-danger">
          E-Commerce Store
        </h1>

        <div className="d-flex justify-content-center flex-wrap gap-3 mb-5">
          <button
            className="btn btn-info"
            onClick={() => this.handleCategory("All")}
          >
            All
          </button>

          <button
            className="btn btn-warning"
            onClick={() => this.handleCategory("Phones")}
          >
            Phones
          </button>

          <button
            className="btn btn-success"
            onClick={() => this.handleCategory("Shoes")}
          >
            Shoes
          </button>

          <button
            className="btn btn-dark"
            onClick={() => this.handleCategory("Watches")}
          >
            Watches
          </button>

          <button
            className="btn btn-danger"
            onClick={() => this.handleCategory("Clothes")}
          >
            Clothes
          </button>
        </div>

        <div className="row">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <div className="col-md-3 mb-4" key={product.id}>
                <div className="card shadow h-100">
                  <div className="card-body text-center">
                    <h4 className="card-title mb-3">
                      {product.name}
                    </h4>

                    <p className="card-text">
                      <strong>Price:</strong> {product.price}
                    </p>

                    <p className="card-text">
                      <strong>Category:</strong> {product.category}
                    </p>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <h2 className="text-center text-danger">
              No Products Found
            </h2>
          )}
        </div>
      </div>
    );
  }
}

export default App;