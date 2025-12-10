// import SortBy from "../../ui/SortBy";
// import Filter from "../../ui/Filter";
// import TableOperations from "../../ui/TableOperations";



// //TODO modify all the optiond values like the abdou data base 
// //TODO and also go to claude.ai and copy go to implimante api side sort and filter chat and copy past the code 
// function BookingTableOperations() {
//   return (
//     <TableOperations>
//       <Filter
//         filterField="status"
//         options={[
//           { value: "all", label: "All" },
//           { value: "checked-out", label: "Checked out" },
//           { value: "checked-in", label: "Checked in" },
//           { value: "unconfirmed", label: "Unconfirmed" },
//         ]}
//       />

//       <SortBy
//         options={[
//           { value: "startDate-desc", label: "Sort by date (recent first)" },
//           { value: "startDate-asc", label: "Sort by date (earlier first)" },
//           {
//             value: "totalPrice-desc",
//             label: "Sort by amount (high first)",
//           },
//           { value: "totalPrice-asc", label: "Sort by amount (low first)" },
//         ]}
//       />
//     </TableOperations>
//   );
// }

// export default BookingTableOperations;


import React from "react";

const searchBarStyle = {
  width: "35%", // Make width 100%
};

const inputStyle = {
  width: "100%", // Make width 100%
  padding: "0.5rem", // Adjust padding
  border: "1px solid #6b7280", // Set outline border to white
  borderRadius: "5px  ", // Add border radius
  fontSize: "1.4rem", // Adjust font size
  backgroundColor: "#374151", // Set background color
};


function BookingTableOperations() {
  return (
    <div style={searchBarStyle}>
      <input
        type="text"
        placeholder="  Search..."
        style={inputStyle}
      />
    </div>
  );
}

export default BookingTableOperations;
