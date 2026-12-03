import React, { useState } from 'react';

// Campus Project Kit Builder
// Mod02: Props, Destructuring, Defaults & Callbacks

type ButtonProps = {
  label: string;
  onPress: () => void;
  color?: string;
  disabled?: boolean;
};

// Reusable Button Component with Default Props
const CustomButton: React.FC<ButtonProps> = ({
  label,
  onPress,
  color = '#2563eb',
  disabled = false
}) => {
  return (
    <button
      onClick={onPress}
      disabled={disabled}
      style={{
        backgroundColor: disabled ? '#94a3b8' : color,
        color: 'white',
        padding: '10px 16px',
        border: 'none',
        borderRadius: '8px',
        cursor: disabled ? 'not-allowed' : 'pointer',
        fontWeight: 'bold',
        width: '100%'
      }}
    >
      {label}
    </button>
  );
};

// Order Box accepts children directly
const OrderBox: React.FC<{
  title: string;
  total: number;
  children: React.ReactNode;
}> = ({ title, total, children }) => {
  return (
    <div style={{
      backgroundColor: '#ffffff',
      padding: '20px',
      borderRadius: '14px',
      border: '2px solid #cbd5e1',
      marginTop: '20px'
    }}>
      <h2>{title}</h2>

      {children}

      <hr style={{ margin: '18px 0' }} />

      <h2 style={{ color: '#15803d' }}>
        Total Amount: ₹{total}
      </h2>
    </div>
  );
};

// Main Student Workspace
export const Mod02_StudentWorkspace: React.FC = () => {
  const [notebook, setNotebook] = useState(0);
  const [highlighter, setHighlighter] = useState(0);
  const [projectFile, setProjectFile] = useState(0);
  const [discount, setDiscount] = useState(false);

  const subtotal =
    notebook * 120 +
    highlighter * 80 +
    projectFile * 50;

  const total = Math.max(0, subtotal - (discount ? 30 : 0));

  const resetOrder = () => {
    setNotebook(0);
    setHighlighter(0);
    setProjectFile(0);
    setDiscount(false);
  };

  const products = [
    {
      name: 'Notebook Pack',
      price: 120,
      emoji: '📓',
      quantity: notebook,
      update: setNotebook
    },
    {
      name: 'Highlighter Set',
      price: 80,
      emoji: '🖍️',
      quantity: highlighter,
      update: setHighlighter
    },
    {
      name: 'Project File',
      price: 50,
      emoji: '📁',
      quantity: projectFile,
      update: setProjectFile
    }
  ];

  return (
    <div style={{
      padding: '24px',
      backgroundColor: '#eff6ff',
      borderRadius: '14px',
      color: '#1e293b'
    }}>

      <h1>🎓 Campus Project Kit Builder</h1>

      <p>
        Create your perfect college project kit!
        Select your stationery below.
      </p>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
        gap: '15px'
      }}>

        {products.map((item) => (
          <div key={item.name} style={{
            backgroundColor: 'white',
            padding: '18px',
            borderRadius: '12px',
            border: '1px solid #cbd5e1'
          }}>
            <div style={{ fontSize: '38px' }}>
              {item.emoji}
            </div>

            <h3>{item.name}</h3>

            <h3 style={{ color: '#2563eb' }}>
              ₹{item.price}
            </h3>

            <CustomButton
              label="+ Add Item"
              onPress={() =>
                item.update(q => q + 1)
              }
            />

            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginTop: '14px'
            }}>
              <button
                onClick={() =>
                  item.update(q => Math.max(0, q - 1))
                }
              >
                -
              </button>

              <strong>{item.quantity}</strong>

              <button
                onClick={() =>
                  item.update(q => q + 1)
                }
              >
                +
              </button>
            </div>
          </div>
        ))}
      </div>

      <OrderBox
        title="🛒 Your Project Kit Order"
        total={total}
      >

        <p>📓 Notebook Pack: {notebook}</p>
        <p>🖍️ Highlighter Set: {highlighter}</p>
        <p>📁 Project File: {projectFile}</p>

        <p>Subtotal: ₹{subtotal}</p>

        <CustomButton
          label={discount ? 'Coupon Applied ✓' : 'Apply Student Discount (₹30)'}
          color="#16a34a"
          disabled={discount || subtotal === 0}
          onPress={() => setDiscount(true)}
        />

        {discount && (
          <p style={{ color: '#16a34a' }}>
            Student discount of ₹30 applied!
          </p>
        )}

        <div style={{ marginTop: '12px' }}>
          <CustomButton
            label="Reset Order"
            color="#dc2626"
            onPress={resetOrder}
          />
        </div>

      </OrderBox>

      <p style={{
        textAlign: 'center',
        marginTop: '18px',
        color: '#475569'
      }}>
        ✨ Smart shopping for smart students!
      </p>

    </div>
  );
};