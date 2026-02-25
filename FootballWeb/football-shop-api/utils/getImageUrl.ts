export const getImageUrl = (imagePath: string) => {
    if (!imagePath) return 'https://via.placeholder.com/150'; // ถ้ารูปไม่มีให้ใส่รูปเปล่าๆ
    if (imagePath.startsWith('http')) return imagePath; // ถ้ารูปเป็น URL เต็มอยู่แล้ว ให้ใช้ได้เลย

    // ✅ เปลี่ยนตรงนี้ให้ชี้ไปที่ Render ของคุณ
    return `https://football-shop-api.onrender.com${imagePath}`;
};