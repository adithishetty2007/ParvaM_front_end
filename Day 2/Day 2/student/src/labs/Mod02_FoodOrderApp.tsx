import React, { useState } from "react";


// ==========================================
// 1. TYPED BUTTON WITH OPTIONAL PROPS
// ==========================================

type CustomButtonProps = {
  children: React.ReactNode;
  color?: string;
  disabled?: boolean;
  onPress: () => void;
};

function CustomButton({
  children,
  color = "blue",
  disabled = false,
  onPress
}: CustomButtonProps) {
  const colors: { [key: string]: string } = {
    blue: "#2563eb",
    green: "#16a34a",
    red: "#dc2626",
    orange: "#ea580c"
  };

  return (
    <button
      onClick={onPress}
      disabled={disabled}
      style={{
        backgroundColor: colors[color] || "blue",
        color: "white",
        padding: "12px 20px",
        border: "none",
        borderRadius: "8px",
        margin: "5px",
        cursor: disabled ? "not-allowed" : "pointer",
        fontWeight: "bold"
      }}
    >
      {children}
    </button>
  );
}

// ==========================================
// 2. COMPOSITION USING CHILDREN
// ==========================================

type FareBoxProps = {
  total: number;
  children: React.ReactNode;
};

function FareBox({ total, children }: FareBoxProps) {
  return (
    <div
      style={{
        border: "2px solid #2563eb",
        borderRadius: "12px",
        padding: "20px",
        marginTop: "20px",
        backgroundColor: "#eff6ff"
      }}
    >
      <h2>🚕 Cab Fare Calculator</h2>

      <h3>Total Fare: ₹{total}</h3>

      <p>Base Fare: ₹50</p>

      <hr />

      {/* Children are displayed here */}
      {children}
    </div>
  );
}

// ==========================================
// 3. MAIN PARENT COMPONENT
// ==========================================

export function Mod02_FoodOrderApp() {

  const [distance, setDistance] = useState(0);
  const [discount, setDiscount] = useState(false);

  const baseFare = 50;
  const pricePerKm = 15;

  const totalFare =
    Math.max(0, baseFare + distance * pricePerKm -
      (discount ? 30 : 0));

  // Child buttons call these parent functions
  const addDistance = () => {
    setDistance(distance + 1);
  };

  const removeDistance = () => {
    setDistance(Math.max(0, distance - 1));
  };

  const applyDiscount = () => {
    setDiscount(true);
  };

  const resetFare = () => {
    setDistance(0);
    setDiscount(false);
  };

  return (
    <div
      style={{
        padding: "25px",
        fontFamily: "Arial",
        maxWidth: "600px",
        margin: "auto"
      }}
    >
      <h1>🚖 Cab Booking App</h1>

      <p>Calculate your cab fare easily!</p>

      <FareBox total={totalFare}>

        <h3>Distance: {distance} km</h3>

        {/* Default button color is blue */}
        <CustomButton onPress={addDistance}>
          + Add 1 KM
        </CustomButton>

        {/* Optional color prop */}
        <CustomButton
          color="orange"
          onPress={removeDistance}
          disabled={distance === 0}
        >
          - Remove 1 KM
        </CustomButton>

        <CustomButton
          color="green"
          onPress={applyDiscount}
          disabled={discount}
        >
          Apply ₹30 Discount
        </CustomButton>

        <CustomButton
          color="red"
          onPress={resetFare}
        >
          Reset Trip
        </CustomButton>

        <hr />

        <p>Price per KM: ₹15</p>

        <p>
          Discount: {discount ? "₹30 Applied" : "No Discount"}
        </p>

        <h2>Final Fare: ₹{totalFare}</h2>

      </FareBox>
    </div>
  );
}
