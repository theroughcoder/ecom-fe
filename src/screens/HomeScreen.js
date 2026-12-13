import { useEffect, useReducer, useState } from "react";
import logger from "use-reducer-logger";
// import data from '../data'
import axios from "axios";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { Link } from "react-router-dom";
import Product from "../components/Product";
import LoadingBox from "../components/LoadingBox";
import MessageBox from "../components/MessageBox";
import { getError} from "../utils";

function HomeScreen() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const { data } = await axios.get(`${process.env.REACT_APP_PRODUCT_URL}/api/products/categories`);
        setCategories(data);
      } catch (err) {
        // categories are a nice-to-have on this screen; ignore failures silently
      }
    };
    fetchCategories();
  }, []);

  const reducer = (state, action) => {
    switch (action.type) {
      case "FETCH_REQUEST":
        return { ...state, loading: true };
      case "FETCH_SUCCESS":
        return { ...state, products: action.payload, loading: false };
      case "FETCH_FAIL":
        return { ...state, loading: false, error: action.payload };
      default:
        return state;
    }
  };

  const [{ loading, error, products }, dispatch] = useReducer(logger(reducer), {
    products: [],
    loading: true,
    error: "",
  });
  // const [products, setProducts] = useState([]);
  useEffect(() => {
    const fetchData = async () => {
      dispatch({ type: "FETCH_REQUEST" });
      try {
        const result = await axios.get(`${process.env.REACT_APP_PRODUCT_URL}/api/products`);
        dispatch({ type: "FETCH_SUCCESS", payload: result.data });
      } catch (err) {
        dispatch({ type: "FETCH_FAIL", payload: getError(err) });
      }

      // setProducts(result.data);
    };
    fetchData(); 
  }, []);

  

  return (
    <>
      {categories.length > 0 && (
        <div className="category-rail">
          {categories.map((category) => (
            <Link
              key={category}
              to={`/search?category=${category}`}
              className="category-chip"
            >
              {category}
            </Link>
          ))}
        </div>
      )}

      <p className="featured">Featured Products</p>

      {loading ? (
        <div className="loading"><LoadingBox/></div>
      ) : error ? (
        <MessageBox variant="danger">{error}</MessageBox>
      ) : (
        // 2 cards per row on phones, 3 on tablets, 4–5 on desktop.
        <Row xs={2} sm={3} lg={4} xl={5} className="product-grid g-3 g-md-4">
          {products.map((value) => (
            <Col key={value.slug}>
              <Product product={value} />
            </Col>
          ))}
        </Row>
      )}
    </>
  );
}

export default HomeScreen;
