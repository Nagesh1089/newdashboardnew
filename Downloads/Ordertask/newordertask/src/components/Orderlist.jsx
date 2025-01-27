// import React from "react";
// import { useContext } from "react";
// import { OrdersContext } from "../context/Cartcontext";
// const Orderlist = () => {
//   const { orders } = useContext(OrdersContext);

//   console.log(orders);
//   return (
//     <div>
//       {orders.map((element, i) => {
//         return (
//           <div key={i}>
//             <div>{element?.orderDetails}</div>
//             <div>{element?.count}</div>
//           </div>
//         );
//       })}
//     </div>
//   );
// };

// export default Orderlist;

// import React, { useContext } from "react";
// import { OrdersContext } from "../context/Cartcontext";

// const Orderlist = () => {
//   const { orders } = useContext(OrdersContext);

//   console.log(orders);

//   return (
//     <div className="p-4">
//       <h2 className="text-lg font-bold mb-4">Order List</h2>
//       <table className="table-auto border-collapse border border-gray-300 w-full">
//         <thead>
//           <tr className="bg-gray-200">
//             <th className="border border-gray-300 px-4 py-2">#</th>
//             <th className="border border-gray-300 px-4 py-2">Order Details</th>
//             <th className="border border-gray-300 px-4 py-2">Count</th>
//           </tr>
//         </thead>
//         <tbody>
//           {orders.map((element, i) => (
//             <tr key={i} className="text-center">
//               <td className="border border-gray-300 px-4 py-2">{i + 1}</td>
//               <td className="border border-gray-300 px-4 py-2">
//                 {element?.orderDetails || "N/A"}
//               </td>
//               <td className="border border-gray-300 px-4 py-2">
//                 {element?.count || 0}
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default Orderlist;
import React, { useContext } from "react";
import { OrdersContext } from "../context/Cartcontext";

const Orderlist = () => {
  const { orders } = useContext(OrdersContext);

  // Sort orders by most recent timestamp (descending order)
  const sortedOrders = [...orders].sort(
    (a, b) => new Date(b.timestamp) - new Date(a.timestamp)
  );

  return (
    <div className="p-4">
      <h2 className="text-lg font-bold mb-4">Order List</h2>
      <table className="table-auto border-collapse border border-gray-300 w-full">
        <thead>
          <tr className="bg-gray-200">
            <th className="border border-gray-300 px-4 py-2">#</th>
            <th className="border border-gray-300 px-4 py-2">Order Details</th>
            <th className="border border-gray-300 px-4 py-2">Count</th>
            <th className="border border-gray-300 px-4 py-2">Timestamp</th>
          </tr>
        </thead>
        <tbody>
          {sortedOrders.map((element, i) => (
            <tr key={i} className="text-center">
              <td className="border border-gray-300 px-4 py-2">{i + 1}</td>
              <td className="border border-gray-300 px-4 py-2">
                {element?.orderDetails || "N/A"}
              </td>
              <td className="border border-gray-300 px-4 py-2">
                {element?.count || 0}
              </td>
              <td className="border border-gray-300 px-4 py-2">
                {new Date(element.timestamp).toLocaleString() || "N/A"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Orderlist;
