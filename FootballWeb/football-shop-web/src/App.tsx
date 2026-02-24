import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './index.css';

// ********** นำเข้า Component หลัก **********
import Navbar from './components/Navbar';
import ProductList from './pages/ProductList';
import AdminProducts from './pages/AdminProducts';
import Cart from './pages/Cart';
import ProductDetail from './pages/ProductDetail'; 

// [Placeholder] คอมโพเนนต์เล็ก ๆ ไว้แสดงหน้าที่ยังไม่ทำ
const Placeholder = ({ title }: { title: string }) => (
  <div className="p-8 text-center text-gray-500 text-xl font-light">🚧 {title} Page 🚧</div>
);


// [App Component] โครงหลักของแอป + Routing
const App: React.FC = () => {
  return (
    // 1. BrowserRouter: ห่อหุ้มทุกอย่างเพื่อเปิดใช้งานการกำหนดเส้นทาง
    <Router>
      {/* Navbar: แสดงผลทุกหน้า */}
      <Navbar />

      {/* Main Content Area */}
      <main className="container mx-auto p-4 min-h-screen">
        {/* Routes: กำหนดเส้นทางของแต่ละ Component */}
        <Routes>
          {/* หน้าแรก: แสดงรายการสินค้า */}
          <Route path="/" element={<ProductList />} />

          {/* หน้ารายละเอียดสินค้า: ใช้ :id สำหรับ Dynamic Routing */}
          <Route path="/products/:id" element={<ProductDetail />} />

          {/* หน้าจัดการสินค้า (Admin) */}
          <Route path="/admin" element={<AdminProducts />} />

          {/* หน้าตะกร้าสินค้า */}
          <Route path="/cart" element={<Cart />} />

          {/* หน้าเช็คเอาท์/ชำระเงิน */}
          <Route path="/checkout" element={<Placeholder title="Checkout" />} />

          {/* หน้าไม่พบ (404) */}
          <Route path="*" element={<Placeholder title="404 Not Found" />} />
        </Routes>
      </main>
      {/* Footer */}
      <footer className="text-center p-4 bg-gray-100 text-gray-600 border-t mt-8">
        © {new Date().getFullYear()} Football Shop. All rights reserved.
      </footer>
    </Router>
  );
};

export default App;