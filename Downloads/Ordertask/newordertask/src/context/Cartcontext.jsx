// import { createContext } from "react";
// const CartContext=createContext()

// const CartProvider=({children})=>{
//     return(
//         <CartContext.Provider>
//             {children}
//         </CartContext.Provider>
//     )
// }

// export {CartProvider}

// import React, { createContext, useState } from "react";

// // Create the context
// export const OrdersContext = createContext();

// // Context provider component
// export const OrdersProvider = ({ children }) => {
//   const [orders, setOrders] = useState([]);

//   const addOrders = (newOrders) => {
//     setOrders((prevOrders) => [...prevOrders, ...newOrders]);
//   };

//   return (
//     <OrdersContext.Provider value={{ orders, addOrders }}>
//       {children}
//     </OrdersContext.Provider>
//   );
// };
// import React, { createContext, useState } from "react";

// // Create the context
// export const OrdersContext = createContext();

// // Context provider component
// export const OrdersProvider = ({ children }) => {
//   const [orders, setOrders] = useState([]);

//   // Add new orders to the context
//   const addOrders = (newOrders) => {
//     setOrders((prevOrders) => [...prevOrders, ...newOrders]);
//   };

//   return (
//     <OrdersContext.Provider value={{ orders, addOrders }}>
//       {children}
//     </OrdersContext.Provider>
//   );
// };
import React, { createContext, useState } from "react";

// Create the context
export const OrdersContext = createContext();

// Context provider component
export const OrdersProvider = ({ children }) => {
//   const [ordersOne, setOrders] = useState([]);
  const [orders, setOrders] = useState([
    {
        orderDetails: "",
        count: 1,
        id: crypto.randomUUID(), // Generate unique order ID
        timestamp: new Date().toISOString(), // Add timestamp
      },
  ]);

  const addOrders = (newOrders) => {
    setOrders((prevOrders) => [...prevOrders, ...newOrders]);
  };

  return (
    <OrdersContext.Provider value={{ orders, addOrders, setOrders }}>
      {children}
    </OrdersContext.Provider>
  );
};
