//แถบนำทาง (Navbar) ของเว็บ ต่างๆ ใช้ React Router (Link) เพื่อเปลี่ยนหน้าแบบไม่รีเฟรช
//จำนวนสินค้าทั้งหมดในตะกร้า (totalQuantity) จาก Redux มาโชว์เป็น ป้ายกลมเล็ก ๆ
import React from 'react';
import { Link } from 'react-router-dom'; //ลิงก์เปลี่ยนหน้าใน SPA (ไม่รีโหลดทั้งหน้า)
import { useAppSelector } from '../app/hooks'; // Hook สำหรับดึงข้อมูลจาก Redux

const Navbar: React.FC = () => {
    // ดึง totalQuantity จาก Cart Slice [อ่าน state] — ดึงจำนวนสินค้าในตะกร้า
    const { totalQuantity } = useAppSelector(state => state.cart); 

    //[เมนูหน้า] — กำหนดรายการเมนูแถวกลาง
    const navItems = [
        { name: 'หน้าแรก', path: '/' },
        //{ name: 'สินค้าทั้งหมด', path: '/products' }, //ไม่เอาละ
        { name: 'จัดการสินค้า', path: '/admin' },
    ];

    return (
        // Navbar หลัก: ใช้ sticky top-0 และ z-index เพื่อให้ NavBar คงที่
        <nav className="bg-primary-green p-4 shadow-xl sticky top-0 z-20">
            <div className="container mx-auto flex justify-between items-center">
                {/* โลโก้/ชื่อร้าน */}
                <Link to="/" className="text-secondary-white text-2xl font-extrabold tracking-wider">
                    ⚽ FOOTBALL888
                </Link>

                {/* เมนูหลัก */}
                <div className="flex space-x-6">
                    {navItems.map((item) => (
                        <Link
                            key={item.name}
                            to={item.path}
                            className="text-secondary-white hover:text-green-200 transition duration-150 ease-in-out font-medium text-lg"
                        >
                            {item.name}
                        </Link>
                    ))}
                </div>

                {/* ปุ่มตะกร้า (Cart Icon/Link) */}
                <Link
                    to="/cart"
                    className="relative text-secondary-white hover:text-green-200 transition p-2 rounded-full hover:bg-green-600"
                >
                    <span className="text-xl">🛒</span>
                    
                    {/* ตัวเลขในตะกร้า (Cart Counter Badge) */}
                    {totalQuantity > 0 && ( // แสดงเมื่อมีสินค้าในตะกร้าเท่านั้น
                        <span className="absolute top-0 right-0 bg-red-600 text-xs text-white rounded-full w-5 h-5 flex items-center justify-center transform translate-x-1/2 -translate-y-1/2 font-bold shadow-md">
                            {totalQuantity}
                        </span>
                    )}
                </Link>
            </div>
        </nav>
    );
};

// [export] — ส่งคอมโพเนนต์ออกไปใช้
export default Navbar;