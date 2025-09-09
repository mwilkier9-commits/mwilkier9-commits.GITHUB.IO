import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Gamepad2, Play, Gift, Mail, CreditCard, DollarSign, Wallet } from "lucide-react";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";

const DEBUG = true; // Activado para mostrar registros de depuración

export default function GamerStore() {
  console.log('Iniciando el componente GamerStore');

  const categories = [
    { id: 1, name: "Accesorios Gamer", icon: "🎧" },
    { id: 2, name: "Hardware", icon: "💻" },
    { id: 3, name: "Software", icon: "🖥️" },
    { id: 4, name: "Licencias Digitales", icon: "🔑" },
    { id: 5, name: "PlayStation Plus", icon: Play },
    { id: 6, name: "Xbox Game Pass", icon: Gift },
    { id: 7, name: "Gift Cards", icon: Gift },
  ];

  const exchangeRateHNL = 24.0;

  const popularGames = [
    { id: 1, title: "Cyberpunk 2077", image: "https://picsum.photos/400/300?random=21", priceUSD: 59.99 },
    { id: 2, title: "FIFA 24", image: "https://picsum.photos/400/300?random=22", priceUSD: 49.99 },
    { id: 3, title: "Call of Duty Modern Warfare", image: "https://picsum.photos/400/300?random=23", priceUSD: 69.99 },
    { id: 4, title: "Elden Ring", image: "https://picsum.photos/400/300?random=24", priceUSD: 59.99 },
    { id: 5, title: "The Legend of Zelda: Tears of the Kingdom", image: "https://picsum.photos/400/300?random=25", priceUSD: 69.99 },
    { id: 6, title: "Grand Theft Auto V", image: "https://picsum.photos/400/300?random=26", priceUSD: 29.99 },
  ];

  const promotions = [
    { id: 1, title: "50% en accesorios", description: "Oferta limitada en todos los accesorios gamer", image: "https://picsum.photos/400/200?random=31" },
    { id: 2, title: "Combo de juegos", description: "Compra 2 y obtén 1 gratis", image: "https://picsum.photos/400/200?random=32" },
  ];

  const paymentMethods = [
    { id: 1, name: 'Tarjeta de Crédito', icon: CreditCard },
    { id: 2, name: 'PayPal', icon: Wallet },
    { id: 3, name: 'Pago en Efectivo', icon: DollarSign },
    { id: 4, name: 'Transferencia Bancaria', icon: Mail },
  ];

  const faq = [
    { id: 1, question: '¿Cómo realizo una compra?', answer: 'Selecciona tus productos y agrégalos al carrito. Luego procede al pago.' },
    { id: 2, question: '¿Cuáles son los métodos de pago disponibles?', answer: 'Aceptamos Tarjeta de Crédito, PayPal, Pago en Efectivo y Transferencia Bancaria.' },
    { id: 3, question: '¿Puedo devolver un producto?', answer: 'Sí, tienes 14 días para solicitar devolución en productos no digitales.' },
  ];

  const [cart, setCart] = useState([]);
  console.log('Estado inicial del carrito:', cart);

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem('cart') || '[]');
    console.log('Carrito cargado desde localStorage:', savedCart);
    setCart(savedCart);
  }, []);

  useEffect(() => {
    console.log('Guardando carrito en localStorage:', cart);
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (game) => {
    console.log('Agregando al carrito:', game);
    setCart(prevCart => {
      const newCart = [...prevCart, game];
      console.log('Carrito actualizado después de agregar:', newCart);
      return newCart;
    });
  };

  const removeFromCart = (index) => {
    console.log('Eliminando item en índice:', index);
    setCart(prevCart => {
      const newCart = prevCart.filter((_, i) => i !== index);
      console.log('Carrito actualizado después de eliminar:', newCart);
      return newCart;
    });
  };

  const totalUSD = cart.reduce((sum, item) => sum + (item.priceUSD || 0), 0);
  console.log('Total actual en USD:', totalUSD);

  console.log('Componente GamerStore listo para renderizar');

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      <section className="px-6 py-20 text-center relative bg-black overflow-hidden">
        {[...Array(10)].map((_, i) => (
          <motion.div key={i} className="absolute w-px h-full bg-pink-500/40 animate-pulse" style={{ left: `${i * 10}%`, top: 0 }} />
        ))}
        <motion.img src="https://i.ibb.co/9p9hFvK/neon-flames-controller.png" alt="Neon Flames Controller" className="absolute w-32 md:w-48 animate-bounce" style={{ top: '10%', right: '10%' }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 2 }} />
        <motion.h1 className="text-6xl md:text-8xl font-extrabold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 drop-shadow-lg" initial={{ opacity: 0, y: -50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>GamerHN Store</motion.h1>
        <motion.p className="text-xl md:text-3xl text-pink-300 mb-6 drop-shadow-md" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 1 }}>¡Sumérgete en la experiencia neon de cada juego!</motion.p>
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1, duration: 0.5 }}>
          <Button onClick={() => {console.log('Botón Explorar Productos clickeado')}} className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-pink-600 hover:to-purple-600 px-8 py-4 text-xl font-bold shadow-lg">Explorar Productos</Button>
        </motion.div>
      </section>
      <div className="text-center mt-10 text-green-300">
        <p>Para ejecutar localmente en Windows: abre PowerShell, navega a la carpeta del proyecto usando <code>cd</code>, instala dependencias con <code>npm install</code> y luego ejecuta <code>npm run dev</code>. La aplicación estará en <a href="http://localhost:3000" className="underline">http://localhost:3000</a>.</p>
      </div>
    </div>
  );
}
