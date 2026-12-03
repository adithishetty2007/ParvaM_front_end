
import React, { useState } from 'react';

// Menu item details
interface MenuItem {
  id: number;
  name: string;
  price: number;
  emoji: string;
}

// Canteen Menu
const menuItems: MenuItem[] = [
  { id: 1, name: 'Masala Dosa', price: 50, emoji: '🥞' },
  { id: 2, name: 'Veg Biryani', price: 80, emoji: '🍚' },
  { id: 3, name: 'Cold Coffee', price: 40, emoji: '☕' },
  { id: 4, name: 'Veg Sandwich', price: 45, emoji: '🥪' },
  { id: 5, name: 'Idli Sambar', price: 30, emoji: '🍛' },
  { id: 6, name: 'Fresh Juice', price: 35, emoji: '🧃' }
];

// Reusable ProductCard Component
interface ProductCardProps {
  item: MenuItem;
  quantity: number;
  onAdd: () => void;
  onIncrease: () => void;
  onDecrease: () => void;
  children?: React.ReactNode;
}

const ProductCard: React.FC<ProductCardProps> = ({
  item,
  quantity,
  onAdd,
  onIncrease,
  onDecrease,
  children
}) => {
  return (
    <div style={{
      border: '1px solid #cbd5e1',
      borderRadius: '12px',
      padding: '20px',
      backgroundColor: 'white',
      width: '220px'
    }}>
      <h1>{item.emoji}</h1>

      <h3>{item.name}</h3>

      <h3 style={{ color: '#2563eb' }}>
        ₹{item.price}
      </h3>

      {children}

      {quantity === 0 ? (
        <button onClick={onAdd} style={buttonStyle}>
          + Add to Cart
        </button>
      ) : (
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '15px'
        }}>
          <button onClick={onDecrease}>-</button>

          <strong>{quantity}</strong>

          <button onClick={onIncrease}>+</button>
        </div>
      )}
    </div>
  );
};

// Button Style
const buttonStyle: React.CSSProperties = {
  backgroundColor: '#16a34a',
  color: 'white',
  padding: '10px',
  border: 'none',
  borderRadius: '6px',
  cursor: 'pointer',
  width: '100%'
};

// Main Student Workspace Component
export const Mod01_StudentWorkspace: React.FC = () => {

  // Store cart quantities
  const [cart, setCart] = useState<{ [key: number]: number }>({});

  // Add item to cart
  const addToCart = (id: number) => {
    setCart(prev => ({
      ...prev,
      [id]: 1
    }));
  };

  // Increase quantity
  const increaseQuantity = (id: number) => {
    setCart(prev => ({
      ...prev,
      [id]: (prev[id] || 0) + 1
    }));
  };

  // Decrease quantity
  const decreaseQuantity = (id: number) => {
    setCart(prev => {
      const newCart = { ...prev };

      if (newCart[id] > 1) {
        newCart[id]--;
      } else {
        delete newCart[id];
      }

      return newCart;
    });
  };

  // Calculate total price
  const totalPrice = menuItems.reduce(
    (total, item) =>
      total + item.price * (cart[item.id] || 0),
    0
  );

  // Calculate total items
  const totalItems = Object.values(cart).reduce(
    (sum, quantity) => sum + quantity,
    0
  );

  return (
    <div style={{
      padding: '25px',
      backgroundColor: '#f1f5f9',
      minHeight: '100vh',
      fontFamily: 'Arial'
    }}>

      <h2>🍽️ College Canteen Order App</h2>

      <p>Welcome! Choose your favourite food items.</p>

      {/* Display Menu Items using map() */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '20px'
      }}>

        {menuItems.map((item) => (
          <ProductCard
            key={item.id}
            item={item}
            quantity={cart[item.id] || 0}
            onAdd={() => addToCart(item.id)}
            onIncrease={() => increaseQuantity(item.id)}
            onDecrease={() => decreaseQuantity(item.id)}
          >
            <p style={{ color: 'green' }}>
              ✓ Available Today
            </p>
          </ProductCard>
        ))}

      </div>

      {/* Shopping Cart */}
      <div style={{
        marginTop: '30px',
        padding: '20px',
        border: '2px solid #172554',
        borderRadius: '12px',
        backgroundColor: 'white'
      }}>

        <h2>
          🛒 Your Cart ({totalItems} items)

          <span style={{
            float: 'right',
            color: '#16a34a'
          }}>
            Total: ₹{totalPrice}
          </span>
        </h2>

        {totalItems === 0 ? (
          <p>
            Your cart is empty. Click + Add to Cart!
          </p>
        ) : (
          menuItems.map(item => {
            const quantity = cart[item.id] || 0;

            if (quantity === 0) return null;

            return (
              <div
                key={item.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  padding: '10px',
                  borderBottom: '1px solid #ddd'
                }}
              >
                <span>
                  {item.emoji} {item.name}
                </span>

                <span>
                  {quantity} × ₹{item.price} = ₹
                  {quantity * item.price}
                </span>
              </div>
            );
          })
        )}

      </div>

    </div>
  );
};
