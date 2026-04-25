import { lazy, Suspense, useState } from "react";
import { Provider } from "react-redux";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { store } from "./store/store";
import Header from "./components/common/Header";
import Footer from "./components/common/Footer";
import Loader from "./components/common/Loader";
import Cart from "./components/cart/Cart";

// Lazy load pages
const Home = lazy(() => import("./components/pages/Home.jsx"));
const CategoryPage = lazy(() => import("./components/pages/CategoryPage"));
const ProductViewPage = lazy(
  () => import("./components/pages/ProductViewPage")
);
const MyAccount = lazy(() => import("./components/pages/MyAccount"));
const MyOrders = lazy(() => import("./components/pages/MyOrders"));

// Import Login and Register directly (not lazy) to avoid the lazy loading error
import Login from "./components/auth/Login";
import Register from "./components/auth/Register";

function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);

  const handleProductClick = (product) => {
    setSelectedProduct(product);
    setCurrentPage("product");
    window.scrollTo(0, 0);
  };

  const handleNavigate = (page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  const handleBackToHome = () => {
    setCurrentPage("home");
    window.scrollTo(0, 0);
  };

  const handleLoginClick = () => {
    setShowLogin(true);
    setShowRegister(false);
  };
  // App.jsx
  const handleRegisterClick = () => {
    console.log("App: handleRegisterClick called");
    setShowRegister(true);
    setShowLogin(false);
  };

  const handleCloseLogin = () => {
    setShowLogin(false);
  };

  const handleCloseRegister = () => {
    setShowRegister(false);
  };

  const handleSwitchToRegister = () => {
    setShowLogin(false);
    setShowRegister(true);
  };

  const handleSwitchToLogin = () => {
    setShowRegister(false);
    setShowLogin(true);
  };

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return (
          <Home
            onProductClick={handleProductClick}
            onCategoryClick={(category) => handleNavigate("categories")}
            onNavigate={handleNavigate}
          />
        );
      case "categories":
        return (
          <CategoryPage
            onProductClick={handleProductClick}
            onBack={handleBackToHome}
          />
        );
      case "product":
        return selectedProduct ? (
          <ProductViewPage
            product={selectedProduct}
            onBack={() => setCurrentPage("home")}
            onProductClick={handleProductClick}
          />
        ) : (
          <Home
            onProductClick={handleProductClick}
            onCategoryClick={(category) => handleNavigate("categories")}
            onNavigate={handleNavigate}
          />
        );
      case "account":
        return (
          <MyAccount onNavigate={handleNavigate} onBack={handleBackToHome} />
        );
      case "orders":
        return (
          <MyOrders
            onBack={handleBackToHome}
            onProductClick={handleProductClick}
          />
        );
      default:
        return (
          <Home
            onProductClick={handleProductClick}
            onCategoryClick={(category) => handleNavigate("categories")}
            onNavigate={handleNavigate}
          />
        );
    }
  };

  return (
    <Provider store={store}>
      <div className="min-h-screen bg-white flex flex-col">
        <Header
          onNavigate={handleNavigate}
          onLoginClick={handleLoginClick}
          onRegisterClick={handleRegisterClick}
        />

        <main className="flex-grow">
          <Suspense fallback={<Loader />}>{renderPage()}</Suspense>
        </main>

        <Footer />

        <Cart />

        {/* Login Modal - Not wrapped in Suspense since it's imported directly */}
        {showLogin && (
          <Login
            onClose={handleCloseLogin}
            onSwitchToRegister={handleSwitchToRegister}
          />
        )}

        {/* Register Modal - Not wrapped in Suspense since it's imported directly */}
        {/* Register Modal - Not wrapped in Suspense since it's imported directly */}
        {showRegister && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
            // click on backdrop closes modal
            onClick={() => setShowRegister(false)}
          >
            <div
              className="w-full max-w-3xl"
              onClick={(e) => e.stopPropagation()} // prevent backdrop click from closing when clicking inside
            >
              <Register
                onClose={handleCloseRegister}
                onSwitchToLogin={handleSwitchToLogin}
              />
            </div>
          </div>
        )}

        <ToastContainer
          position="bottom-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
        />
      </div>
    </Provider>
  );
}

export default App;
