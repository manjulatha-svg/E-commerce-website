// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import ProductList from './Pages/ProductList.js';
// import ProductDetails from './Pages/ProductDetails.js';
// import CartPage from './Pages/CartPage.js';
// import Navbar from './Pages/Navbar.js';

// function App() {
//   return (
//     <Router>
//       <Navbar />
//       <Routes>
//         <Route path="/" element={<ProductList />} />
//         <Route path="/product-details" element={<ProductDetails />} />
//         <Route path="/cart-page" element={<CartPage />} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;





import React from 'react';
import Navbar from './Pages/Navbar';
import AppRouter from './Router';

function App() {
  return (
    <>
      <Navbar />
      <AppRouter />
    </>
  );
}

export default App;
