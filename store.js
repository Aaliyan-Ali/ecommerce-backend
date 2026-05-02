// store.js


const products = [
  { id: 'p1', name: 'Wireless Earbuds', price: 29.99, description: 'Bluetooth 5.0, noise cancelling', image: 'https://picsum.photos/seed/earbuds/300/300', stock: 50 },
  { id: 'p2', name: 'Smart Watch', price: 89.99, description: 'Fitness tracker, heart rate monitor', image: 'https://picsum.photos/seed/watch/300/300', stock: 30 },
  { id: 'p3', name: 'Laptop Stand', price: 19.99, description: 'Adjustable aluminum stand', image: 'https://picsum.photos/seed/stand/300/300', stock: 100 },
  { id: 'p4', name: 'USB-C Hub', price: 24.99, description: '7-in-1 multiport adapter', image: 'https://picsum.photos/seed/usbhub/300/300', stock: 75 },
  { id: 'p5', name: 'Mechanical Keyboard', price: 59.99, description: 'RGB backlit, blue switches', image: 'https://picsum.photos/seed/keyboard/300/300', stock: 40 },
  { id: 'p6', name: 'Wireless Mouse', price: 14.99, description: 'Ergonomic, silent clicks', image: 'https://picsum.photos/seed/mouse/300/300', stock: 120 },
  { id: 'p7', name: 'HDMI Cable 2m', price: 9.99, description: '4K 60Hz, gold plated', image: 'https://picsum.photos/seed/hdmi/300/300', stock: 200 },
  { id: 'p8', name: 'Webcam 1080p', price: 34.99, description: 'Built‑in microphone, auto focus', image: 'https://picsum.photos/seed/webcam/300/300', stock: 60 },
  { id: 'p9', name: 'Portable Speaker', price: 39.99, description: 'Waterproof, 12h battery', image: 'https://picsum.photos/seed/speaker/300/300', stock: 45 },
  { id: 'p10', name: 'Phone Tripod', price: 15.99, description: 'Flexible legs, remote shutter', image: 'https://picsum.photos/seed/tripod/300/300', stock: 90 },
  { id: 'p11', name: 'Desk Lamp LED', price: 22.99, description: 'Touch control, dimmable', image: 'https://picsum.photos/seed/lamp/300/300', stock: 85 },
  { id: 'p12', name: 'External SSD 1TB', price: 79.99, description: 'USB 3.2, 1050MB/s', image: 'https://picsum.photos/seed/ssd/300/300', stock: 25 },
  { id: 'p13', name: 'Screen Cleaning Kit', price: 7.99, description: 'Microfiber cloth + spray', image: 'https://picsum.photos/seed/cleaner/300/300', stock: 300 },
  { id: 'p14', name: 'Cable Organizer', price: 5.99, description: '6 slots, adhesive', image: 'https://picsum.photos/seed/organizer/300/300', stock: 400 },
  { id: 'p15', name: 'Noise Cancelling Headphones', price: 99.99, description: 'Over‑ear, 30h battery', image: 'https://picsum.photos/seed/headphones/300/300', stock: 20 },
  { id: 'p16', name: 'Smart Plug', price: 12.99, description: 'Wi‑Fi, voice control', image: 'https://picsum.photos/seed/plug/300/300', stock: 150 },
  { id: 'p17', name: 'Tablet Stand', price: 16.99, description: 'Foldable, aluminum', image: 'https://picsum.photos/seed/tabstand/300/300', stock: 70 },
  { id: 'p18', name: 'Laptop Sleeve 15.6"', price: 13.99, description: 'Water‑resistant, shockproof', image: 'https://picsum.photos/seed/sleeve/300/300', stock: 110 },
  { id: 'p19', name: 'USB Flash Drive 64GB', price: 8.99, description: 'USB 3.0, metal body', image: 'https://picsum.photos/seed/usb/300/300', stock: 500 },
  { id: 'p20', name: 'Wireless Charger', price: 18.99, description: '15W fast charge pad', image: 'https://picsum.photos/seed/charger/300/300', stock: 95 }
];

const orders = [];
const users = [
  { id: '1', name: 'Admin', email: 'admin@maroon.com', password: 'admin123', role: 'admin' }
];
module.exports = { users, products, orders };
