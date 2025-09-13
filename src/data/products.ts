import { Product } from "@/store/cartStore";
import iphoneImage from "@/assets/products/iphone-15-pro-max.jpg";
import macbookImage from "@/assets/products/macbook-pro-m3.jpg";
import airpodsImage from "@/assets/products/airpods-pro-2.jpg";
import watchImage from "@/assets/products/apple-watch-ultra-2.jpg";
import cameraImage from "@/assets/products/sony-alpha-a7-iv.jpg";
import playstationImage from "@/assets/products/playstation-5.jpg";

export const products: Product[] = [
  {
    id: "1",
    name: "iPhone 15 Pro Max",
    price: 8999.00,
    originalPrice: 9999.00,
    image: iphoneImage,
    rating: 4,
    reviewCount: 234,
    discount: 10,
    badge: "Mais Vendido",
    category: "Smartphones"
  },
  {
    id: "2",
    name: "MacBook Pro M3",
    price: 12999.00,
    originalPrice: 14999.00,
    image: macbookImage,
    rating: 4,
    reviewCount: 156,
    discount: 13,
    badge: "Novo",
    category: "Laptops"
  },
  {
    id: "3",
    name: "AirPods Pro 2",
    price: 1899.00,
    originalPrice: 2199.00,
    image: airpodsImage,
    rating: 4,
    reviewCount: 89,
    discount: 14,
    category: "Fones de Ouvido"
  },
  {
    id: "4",
    name: "Apple Watch Ultra 2",
    price: 4999.00,
    originalPrice: 5499.00,
    image: watchImage,
    rating: 4,
    reviewCount: 67,
    discount: 9,
    badge: "Premium",
    category: "Smartwatches"
  },
  {
    id: "5",
    name: "Sony Alpha A7 IV",
    price: 8499.00,
    originalPrice: 9299.00,
    image: cameraImage,
    rating: 4,
    reviewCount: 145,
    discount: 9,
    category: "Câmeras"
  },
  {
    id: "6",
    name: "PlayStation 5",
    price: 3999.00,
    originalPrice: 4499.00,
    image: playstationImage,
    rating: 4,
    reviewCount: 312,
    discount: 11,
    category: "Gaming"
  }
];

export const categories = [
  {
    id: "smartphones",
    name: "Smartphones",
    icon: "smartphone",
    productCount: 120
  },
  {
    id: "laptops",
    name: "Laptops",
    icon: "laptop",
    productCount: 85
  },
  {
    id: "headphones",
    name: "Fones de Ouvido",
    icon: "headphones",
    productCount: 95
  },
  {
    id: "smartwatches",
    name: "Smartwatches",
    icon: "watch",
    productCount: 60
  },
  {
    id: "cameras",
    name: "Câmeras",
    icon: "camera",
    productCount: 45
  },
  {
    id: "gaming",
    name: "Gaming",
    icon: "gamepad2",
    productCount: 75
  }
];