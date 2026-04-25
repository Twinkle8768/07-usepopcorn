import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
// import StarRating from "./StarRating";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
    {/* <StarRating maxrating={5} />
    <StarRating message={["Terrible", "Bad", "Okay", "Good", "Amazing"]} />
    <StarRating size={24} color="red" className="test" />
    <StarRating size={24} color="red" className="test" defaultRating={3} /> */}
    {/* <Test /> */}
  </React.StrictMode>,
);

// function Test() {
//   const [movieRating, setMovierating] = useState(0);

//   return (
//     <div>
//       <div>
//         <StarRating
//           maxrating={12}
//           size={24}
//           color="blue"
//           className="test"
//           onSetRating={setMovierating}
//         />
//         <p>This movie was rated {movieRating} times</p>
//       </div>
//     </div>
//   );
// }
