"use client";

import { useState } from "react";
import { useCartStore, Pizza } from "@/store/cartStore";
import { useTelegram } from "@/hooks/useTelegram";

const PIZZAS: Pizza[] = [
  { id: "1", name: "Маргарита пиццасы", description: "Классикалык италиялык пицца: помидор жана моцарелла", price: 500, image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500&q=80" },
  { id: "2", name: "Пеперони пиццасы", description: "Ачуу пеперони колбасасы жана сыр", price: 500, image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&q=80" },
  { id: "3", name: "Казы пиццасы", description: "Чыныгы улуттук даам: казы жана атайын соус", price: 500, image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&q=80" },
  { id: "4", name: "Филадельфия сушиси", description: "Кызыл балык жана жумшак сыр", price: 450, image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=500&q=80" },
  { id: "5", name: "Калифорния сушиси", description: "Краб жана тобико икрасы", price: 400, image: "https://images.unsplash.com/photo-1553621042-f6e147245754?w=500&q=80" },
  { id: "6", name: "Уй этинен Бургер", description: "Ширелүү котлет, сыр жана жашылчалар", price: 300, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&q=80" },
  { id: "7", name: "Фри картошкасы", description: "Кытырак фри", price: 150, image: "https://images.unsplash.com/photo-1576107232684-1279f390859f?w=500&q=80" },
  { id: "8", name: "шоро улуттук суусундук 1.5л", description: "Муздак суусундук", price: 90, image: "/shoro_maksym_bottle.png" }
];

export default function Home() {
  const { items, addItem, removeItem, getTotal, clearCart } = useCartStore();
  const { sendData } = useTelegram();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const total = getTotal();

  const handleCheckout = () => {
    if (!name || !phone) {
      alert("Сураныч, аты-жөнүңүздү жана телефон номериңизди киргизиңиз!");
      return;
    }
    const orderData = {
      name,
      phone,
      items,
      total
    };
    sendData(orderData);
    clearCart();
    setIsCartOpen(false);
  };

  if (isCartOpen) {
    return (
      <div className="container">
        <h2 style={{ marginBottom: 16, fontFamily: "var(--font-playfair)" }}>Куржун</h2>
        {items.map(item => (
          <div key={item.id} className="cart-card">
            <img src={item.image} alt={item.name} />
            <div className="cart-card-info">
              <div className="card-title" style={{fontSize: "16px"}}>{item.name}</div>
              <div className="card-price" style={{fontSize: "14px"}}>{(item.price * item.quantity).toLocaleString()} сом</div>
              <div style={{ marginTop: 8, display: "flex", alignItems: "center" }}>
                <button className="btn-add" style={{padding: "2px 10px"}} onClick={() => removeItem(item.id)}>-</button>
                <span style={{ margin: "0 10px", fontWeight: "bold" }}>{item.quantity}</span>
                <button className="btn-add" style={{padding: "2px 10px"}} onClick={() => addItem(item)}>+</button>
              </div>
            </div>
          </div>
        ))}

        <div style={{ marginTop: 24 }}>
          <h3 style={{ marginBottom: 12 }}>Сиздин маалыматыңыз:</h3>
          <input
            type="text"
            placeholder="Аты-жөнүңүз"
            className="input-field"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="tel"
            placeholder="Телефон номериңиз"
            className="input-field"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>

        <div className="sticky-bottom">
          <button className="btn-primary" onClick={handleCheckout}>
            Буйрутманы тастыктоо ({total.toLocaleString()} сом)
          </button>
          <button
            style={{ width: "100%", padding: 12, marginTop: 8, color: "#666", textAlign: "center", border: "none", background: "none", cursor: "pointer", fontSize: "16px" }}
            onClick={() => setIsCartOpen(false)}
          >
            Артка
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="hero">
        <div className="hero-content">
          <div className="hero-title">Даамдуу<br/>Тамактар</div>
          <div className="hero-subtitle">Биздин эң мыкты пицца жана сушилерден даам сызыңыз</div>
        </div>
      </div>
      <div className="container" style={{ paddingTop: 0 }}>
        <div className="menu-grid">
          {PIZZAS.map((pizza) => (
            <div key={pizza.id} className="card">
              <img src={pizza.image} alt={pizza.name} />
              <div className="card-info">
                <div className="card-title">{pizza.name}</div>
                <div className="card-desc">{pizza.description}</div>
                <div className="card-bottom">
                  <div className="card-price">{pizza.price.toLocaleString()} сом</div>
                  <button className="btn-add" onClick={() => addItem(pizza)}>Кошуу</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {total > 0 && (
          <div className="sticky-bottom">
            <button className="btn-primary" onClick={() => setIsCartOpen(true)}>
              🛒 Куржунга өтүү ({total.toLocaleString()} сом)
            </button>
          </div>
        )}
      </div>
    </>
  );
}
