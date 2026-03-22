import ProductCard from "../components/ProductCard";
import b1 from "../assets/images/banner.webp";
import b2 from "../assets/images/banner2.webp";
import b3 from "../assets/images/banner3.webp";

const products = [
  {
    name: "Ben & Jerry Chunky Monkey",
    oldPrice: 394.95,
    price: 296.21,
    discount: 25,
    rating: 4,
    image: "/images/product1.jpg"
  },
  {
    name: "Ben & Jerry Snackable S'mores",
    oldPrice: 394.95,
    price: 296.21,
    discount: 20,
    rating: 5,
    image: "/images/product5.jpg"
  },
  {
    name: "Ben & Jerry Doggie Dessert Pontch's Mix",
    oldPrice: 394.95,
    price: 296.21,
    discount: 20,
    rating: 5,
    image: "/images/product8.jpg"
  },
  {
    name: "Ben & Jerry Chocolate Fudge Brownie Bars",
    oldPrice: 394.95,
    price: 296.21,
    discount: 20,
    rating: 5,
    image: "/images/product10.webp"
  }
];

const Home = () => {
  return (
    <>
      {/* CAROUSEL */}
      <div id="carouselExample" className="carousel slide" data-bs-ride="carousel">
        <div className="carousel-indicators">
          <button type="button" data-bs-target="#carouselExample" data-bs-slide-to="0" className="active"></button>
          <button type="button" data-bs-target="#carouselExample" data-bs-slide-to="1"></button>
          <button type="button" data-bs-target="#carouselExample" data-bs-slide-to="2"></button>
        </div>

        <button className="carousel-control-prev" type="button" data-bs-slide="prev">
          <span className="carousel-control-prev-icon"></span>
          <span className="visually-hidden">Previous</span>
        </button>

        <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
          <span className="carousel-control-next-icon"></span>
          <span className="visually-hidden">Next</span>
        </button>

        <div className="carousel-inner">
          <div className="carousel-item active">
            <img src={b1} className="d-block w-100" alt="Slide 1" />
          </div>

          <div className="carousel-item">
            <img src={b2} className="d-block w-100" alt="Slide 2" />
          </div>

          <div className="carousel-item">
            <img src={b3} className="d-block w-100" alt="Slide 2" />
          </div>
        </div>
      </div>
      
      {/* PRODUCTS SECTION */}
      <div className="container mt-5">
        <h2 className="mb-4">Featured Products</h2>

        <div className="row">
          {products.map((product, index) => (
            <div className="col-md-3 mb-4" key={index}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Home;
