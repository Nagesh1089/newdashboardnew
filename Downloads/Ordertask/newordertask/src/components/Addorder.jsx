// import React, { useContext, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { OrdersContext } from "../context/Cartcontext";

// const Addorder = () => {
//   const { orders, setOrders } = useContext(OrdersContext);
//   const navigate = useNavigate();
//   const [errors, setErrors] = useState([]);

//   const handleChange = (e, index) => {
//     const newOrders = [...orders];
//     newOrders[index].orderDetails = e.target.value;
//     setOrders(newOrders);

//     // Clear error for the specific field when it is valid
//     const newErrors = [...errors];
//     if (e.target.value.trim() !== "") {
//       newErrors[index] = "";
//     }
//     setErrors(newErrors);
//   };

//   const incrementCount = (index) => {
//     const newOrders = [...orders];
//     newOrders[index].count += 1;
//     setOrders(newOrders);
//   };

// const decrementCount = (index) => {
//     const newOrders = [...orders];

//     if (newOrders[index].count > 0) {
//       newOrders[index].count -= 1;
//     }

//     const updatedOrders = newOrders.filter((order) => order.count > 0);

//     // Update the state
//     setOrders(updatedOrders);
//   };

//   const addOrder = () => {
//     setOrders([
//       ...orders,
//       {
//         orderDetails: "",
//         count: 1,
//       },
//     ]);

//     setErrors([...errors, ""]);
//   };

//   const handleSubmit = () => {
//     const newErrors = [...errors];
//     let isValid = true;

//     // Validate all orders
//     orders.forEach((order, index) => {
//       if (order.orderDetails.trim() === "") {
//         newErrors[index] = "This field cannot be empty.";
//         isValid = false;
//       }
//     });

//     setErrors(newErrors);

//     if (isValid) {
//       navigate("/");
//     }
//   };

//   return (
//     <>
//       {orders.map((element, index) => (
//         <div className="m-3" key={index}>
//           <form>
//             <label htmlFor={`order-${index}`}>Add Order</label>
//             <div className="form-group m-3 d-flex justify-content-between align-items-center">
//               <input
//                 type="text"
//                 className={`form-control shadow-none mt-3 p-2 ${
//                   errors[index] ? "is-invalid" : ""
//                 }`}
//                 id={`order-${index}`}
//                 placeholder="Enter order"
//                 value={element.orderDetails}
//                 onChange={(e) => handleChange(e, index)}
//               />
//               <button
//                 type="button"
//                 className="btn btn-primary mt-3 p-3"
//                 onClick={() => incrementCount(index)}
//               >
//                 +
//               </button>
//               <p className="mt-3">{element.count}</p>
//               <button
//                 type="button"
//                 className="btn btn-secondary mt-3 p-3"
//                 onClick={() => decrementCount(index)}
//               >
//                 -
//               </button>
//             </div>
//             {errors[index] && (
//               <div className="text-danger">{errors[index]}</div>
//             )}
//           </form>
//         </div>
//       ))}
//       <button
//         type="button"
//         className="btn btn-secondary mt-3"
//         onClick={addOrder}
//       >
//         Add Item
//       </button>
//       <button
//         type="button"
//         className="btn btn-primary m-3"
//         onClick={handleSubmit}
//       >
//         Submit
//       </button>
//     </>
//   );
// };

// export default Addorder;

import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { OrdersContext } from "../context/Cartcontext";

const Addorder = () => {
  const { orders, setOrders } = useContext(OrdersContext);
  const navigate = useNavigate();
  const [errors, setErrors] = useState([]);

  const handleChange = (e, index) => {
    const newOrders = [...orders];
    newOrders[index].orderDetails = e.target.value;
    setOrders(newOrders);

    // Clear error for the specific field when it is valid
    const newErrors = [...errors];
    if (e.target.value.trim() !== "") {
      newErrors[index] = "";
    }
    setErrors(newErrors);
  };

  const incrementCount = (index) => {
    const newOrders = [...orders];
    newOrders[index].count += 1;
    setOrders(newOrders);
  };

  const decrementCount = (index) => {
    const newOrders = [...orders];
    if (newOrders[index].count > 0) {
      newOrders[index].count -= 1;
    }

    const updatedOrders = newOrders.filter((order) => order.count > 0);
    setOrders(updatedOrders);
  };

  const addOrder = () => {
    setOrders([
      ...orders,
      {
        orderDetails: "",
        count: 1,
        id: crypto.randomUUID(), // Generate unique order ID
        timestamp: new Date().toISOString(), // Add timestamp
      },
    ]);

    setErrors([...errors, ""]);
  };

  const handleSubmit = () => {
    const newErrors = [...errors];
    let isValid = true;

    // Validate all orders
    orders.forEach((order, index) => {
      if (order.orderDetails.trim() === "") {
        newErrors[index] = "This field cannot be empty.";
        isValid = false;
      }
    });

    setErrors(newErrors);

    console.log(orders)

    if (isValid) {
      console.log("Submitted Orders:", orders); // Log orders for debugging
      navigate("/");
    }
  };

  return (
    <>
      {orders.map((element, index) => (
        <div className="m-3" key={element.id}>
          <form>
            <label htmlFor={`order-${index}`}>Add Order</label>
            <div className="form-group m-3 d-flex justify-content-between align-items-center">
              <input
                type="text"
                className={`form-control shadow-none mt-3 p-2 ${
                  errors[index] ? "is-invalid" : ""
                }`}
                id={`order-${index}`}
                placeholder="Enter order"
                value={element.orderDetails}
                onChange={(e) => handleChange(e, index)}
              />
              <button
                type="button"
                className="btn btn-primary mt-3 p-3"
                onClick={() => incrementCount(index)}
              >
                +
              </button>
              <p className="mt-3">{element.count}</p>
              <button
                type="button"
                className="btn btn-secondary mt-3 p-3"
                onClick={() => decrementCount(index)}
              >
                -
              </button>
            </div>
            {errors[index] && (
              <div className="text-danger">{errors[index]}</div>
            )}
          </form>
        </div>
      ))}
      <button
        type="button"
        className="btn btn-secondary mt-3"
        onClick={addOrder}
      >
        Add Item
      </button>
      <button
        type="button"
        className="btn btn-primary m-3"
        onClick={handleSubmit}
      >
        Submit
      </button>
    </>
  );
};

export default Addorder;
