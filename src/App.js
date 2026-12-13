// import logo from './logo.svg';
import "./App.css";
import { toast, ToastContainer } from "react-toastify";
import { Helmet } from "react-helmet-async";
import "react-toastify/dist/ReactToastify.css";
import HomeScreen from "./screens/HomeScreen";
import ProductScreen from "./screens/ProductScreen";
import SigninScreen from "./screens/SigninScreen";
import SignupScreen from "./screens/SignupScreen";
import ShippingAddressScreen from "./screens/ShippingAddressScreen";
import PaymentMethodScreen from "./screens/PaymentMethodScreen";
import PlaceOrderScreen from "./screens/PlaceOrderScreen";
import OrderScreen from "./screens/OrderScreen";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Navbar from "react-bootstrap/Navbar";
import Container from "react-bootstrap/Container";
import { LinkContainer } from "react-router-bootstrap";
import Nav from "react-bootstrap/Nav";
import Badge from "react-bootstrap/Badge";

import { Store } from "./Store";
import { useContext, useEffect, useState } from "react";
import { CartScreen } from "./screens/CartScreen";
import { Button, NavDropdown } from "react-bootstrap";
import OrderHistoryScreen from "./screens/OrderHistoryScreen";
import ProfileScreen from "./screens/ProfileScreen";
import { getError } from "./utils";
import axios from "axios";
import SearchBox from "./components/SearchBox";
import NotificationBell from "./components/NotificationBell";
import FloatingCartBar from "./components/FloatingCartBar";
import SearchScreen from "./screens/SearchScreen";
import ProtectedRoute from "./components/ProtectedRoute";
import DashboardScreen from "./screens/DashboardScreen";
import AdminRoute from "./components/AdminRoute";
import ProductListScreen from "./screens/ProductListScreen";
import ProductEditScreen from "./screens/ProductEditScreen";
import OrderListScreen from "./screens/OrderListScreen";
import UserListScreen from "./screens/UserListScreen";
import UserEditScreen from "./screens/UserEditScreen";

function App() {
  const { state, dispatch: ctxDispatch } = useContext(Store);

  const { cart, userInfo } = state;
  const signoutHandler = () => {
    ctxDispatch({ type: "USER_SIGNOUT" });
  };
  const [sidebarIsOpen, setSidebarIsOpen] = useState(false);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const { data } = await axios.get(`${process.env.REACT_APP_PRODUCT_URL}/api/products/categories`);
        setCategories(data);
      } catch (err) {
        toast.error(getError(err));
      }
    };
    fetchCategories();
  }, []);
  return (
    <BrowserRouter>
      <div className="App site-container">
        {/* Used on pages that don't set their own title, so the tab never keeps a stale one. */}
        <Helmet defaultTitle="Bluesdare" />
        <ToastContainer position="bottom-center" limit={1} />
        <header className="App-header">
          <Navbar className="navbar-green" expand>
            {/* Desktop: one row (brand | search | actions). Phones: brand + actions, search below. */}
            <Container className="nav-inner">
              <div className="nav-left">
                <Button
                  variant="dark"
                  className="menu-btn"
                  aria-label="Open categories"
                  onClick={() => setSidebarIsOpen(!sidebarIsOpen)}
                >
                  <i className="fas fa-bars" />
                </Button>
                <LinkContainer to="/">
                  <Navbar.Brand>
                    <i className="fas fa-bolt brand-bolt" /> Bluesdare
                  </Navbar.Brand>
                </LinkContainer>
              </div>
              <div className="nav-search">
                <SearchBox />
              </div>
              <Nav className="nav-actions">
                <Link to="/cart" className="nav-link icon-pill-btn" aria-label="Cart">
                  <i className="fas fa-shopping-cart" />
                  <span className="d-none d-sm-inline">Cart</span>
                  {cart.cartItems.length > 0 && (
                    <Badge pill bg="danger">
                      {cart.cartItems.reduce((a, c) => a + c.quantity, 0)}
                    </Badge>
                  )}
                </Link>
                <NotificationBell />
                {userInfo ? (
                  <NavDropdown
                    title={
                      <span className="nav-user">
                        <i className="fas fa-user-circle" />
                        <span className="d-none d-md-inline nav-user-name">{userInfo.name}</span>
                      </span>
                    }
                    id="basic-nav-dropdown"
                    align="end"
                  >
                    <LinkContainer to="/profile">
                      <NavDropdown.Item>User Profile</NavDropdown.Item>
                    </LinkContainer>
                    <LinkContainer to="/orderhistory">
                      <NavDropdown.Item>Order History</NavDropdown.Item>
                    </LinkContainer>
                    <NavDropdown.Divider />
                    <Link
                      className="dropdown-item"
                      to="#signout"
                      onClick={signoutHandler}
                    >
                      Sign Out
                    </Link>
                  </NavDropdown>
                ) : (
                  <Link className="nav-link signin-link" to="/signin">
                    Sign In
                  </Link>
                )}
                {userInfo && userInfo.isAdmin && (
                    <NavDropdown
                      title={
                        <span className="nav-user">
                          <i className="fas fa-sliders-h" />
                          <span className="d-none d-lg-inline">Admin</span>
                        </span>
                      }
                      id="admin-nav-dropdown"
                      align="end"
                    >
                      <LinkContainer to="/admin/dashboard">
                        <NavDropdown.Item>Dashboard</NavDropdown.Item>
                      </LinkContainer>
                      <LinkContainer to="/admin/products">
                        <NavDropdown.Item>Products</NavDropdown.Item>
                      </LinkContainer>
                      <LinkContainer to="/admin/orders">
                        <NavDropdown.Item>Orders</NavDropdown.Item>
                      </LinkContainer>
                      <LinkContainer to="/admin/users">
                        <NavDropdown.Item>Users</NavDropdown.Item>
                      </LinkContainer>
                      <LinkContainer to="/admin/support">
                        <NavDropdown.Item>Support</NavDropdown.Item>
                      </LinkContainer>
                    </NavDropdown>
                  )}
              </Nav>
            </Container>
          </Navbar>

        </header>
        {/* Dimmed backdrop behind the drawer; clicking it closes the drawer. */}
        <div
          className={sidebarIsOpen ? "sidebar-backdrop show" : "sidebar-backdrop"}
          onClick={() => setSidebarIsOpen(false)}
          aria-hidden="true"
        />
        <aside
          className={sidebarIsOpen ? "side-navbar active-nav" : "side-navbar"}
          aria-label="Categories"
        >
          <div className="sidebar-head">
            <span className="sidebar-title">Categories</span>
            <button
              type="button"
              className="sidebar-close"
              aria-label="Close categories"
              onClick={() => setSidebarIsOpen(false)}
            >
              &times;
            </button>
          </div>
          <Nav className="flex-column w-100 px-2 pb-3">
            {categories.map((category) => (
              <Nav.Item key={category}>
                <LinkContainer
                  to={`/search?category=${category}`}
                  onClick={() => setSidebarIsOpen(false)}
                >
                  <Nav.Link>
                    <span className="sidebar-link">{category}</span>
                  </Nav.Link>
                </LinkContainer>
              </Nav.Item>
            ))}
          </Nav>
        </aside>
        <main>
          <Container>
            <Routes>
              <Route path="/" element={<HomeScreen />} />;
              <Route path="/product/:id" element={<ProductScreen />} />;
              <Route path="/admin/product/:productId" element={<ProductEditScreen/>} />;
              <Route path="/order/:id" element={<ProtectedRoute><OrderScreen/></ProtectedRoute>} />;
              <Route path="/signin" element={<SigninScreen />} />;
              <Route path="/signup" element={<SignupScreen />} />;
              <Route path="/cart" element={<CartScreen />} />;
              <Route path="/shipping" element={<ShippingAddressScreen />} />;
              <Route path="/payment" element={<PaymentMethodScreen />} />;
              <Route path="/placeorder" element={<PlaceOrderScreen />} />;
              <Route path="/orderhistory" element={<ProtectedRoute><OrderHistoryScreen /></ProtectedRoute>} />;
              <Route path="/profile" element={<ProtectedRoute><ProfileScreen /></ProtectedRoute> } />;
              <Route path="/search" element={<SearchScreen />} />;
              <Route path="/admin/dashboard" element={<AdminRoute><DashboardScreen /></AdminRoute>}></Route>
              <Route path="/admin/products" element={<AdminRoute><ProductListScreen /></AdminRoute>}></Route>
              <Route path="/admin/orders" element={<AdminRoute><OrderListScreen/></AdminRoute>}></Route>
              <Route path="/admin/users" element={<AdminRoute><UserListScreen/></AdminRoute>}></Route>
              <Route path="/admin/user/:id" element={<AdminRoute><UserEditScreen/></AdminRoute>}></Route>
            </Routes>
          </Container>
        </main>
        <FloatingCartBar />
        <footer>
          <div className="text-center">
            &copy; {new Date().getFullYear()} Bluesdare &middot; All rights reserved
          </div>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
