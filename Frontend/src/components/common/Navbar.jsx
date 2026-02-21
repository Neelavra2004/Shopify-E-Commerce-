// import { Link } from "react-router-dom";
// import { useContext } from "react";
// import { AuthContext } from "../../context/AuthContext";

// const Navbar = () => {
//   const { user, logout } = useContext(AuthContext);

//   return (
//     <nav className="bg-white shadow-md border-b">
//       <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
//         {/* Logo */}
//         <Link 
//           to="/" 
//           className="text-2xl font-bold text-indigo-600 hover:text-indigo-700 transition"
//         >
//           ShopEase
//         </Link>

//         {/* Nav Links */}
//         <div className="flex items-center gap-6 text-gray-700 font-medium">
//           <Link 
//             to="/" 
//             className="hover:text-indigo-600 transition"
//           >
//             Home
//           </Link>

//           <Link 
//             to="/cart" 
//             className="hover:text-indigo-600 transition"
//           >
//             Cart
//           </Link>

//           {user ? (
//             <>
//               <Link 
//                 to="/orders" 
//                 className="hover:text-indigo-600 transition"
//               >
//                 Orders
//               </Link>

//               {user.role === "admin" && (
//                 <Link 
//                   to="/admin" 
//                   className="hover:text-indigo-600 transition"
//                 >
//                   Admin
//                 </Link>
//               )}

//               <button
//                 onClick={logout}
//                 className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
//               >
//                 Logout
//               </button>
//             </>
//           ) : (
//             <>
//               <Link 
//                 to="/login" 
//                 className="hover:text-indigo-600 transition"
//               >
//                 Login
//               </Link>

//               <Link 
//                 to="/register" 
//                 className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
//               >
//                 Register
//               </Link>
//             </>
//           )}
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;

import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="fixed top-0 w-full z-50 backdrop-blur-lg bg-white/10 border-b border-white/20 shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link
          to="/"
          className="text-4xl font-bold text-black tracking-wide hover:scale-105 transition-transform duration-300"
        >
          Shopify
        </Link>

        {/* Links */}
        <div className="flex items-center gap-6 text-black-200 font-medium">

          <Link
            to="/"
            className="relative group transition duration-300"
          >
            Home
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-indigo-400 transition-all duration-300 group-hover:w-full"></span>
          </Link>

          <Link
            to="/cart"
            className="relative group transition duration-300"
          >
            Cart
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-indigo-400 transition-all duration-300 group-hover:w-full"></span>
          </Link>

          {user ? (
            <>
              <Link
                to="/orders"
                className="relative group transition duration-300"
              >
                Orders
                <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-indigo-400 transition-all duration-300 group-hover:w-full"></span>
              </Link>

              {user.role === "admin" && (
                <Link
                  to="/admin"
                  className="relative group transition duration-300"
                >
                  Admin
                  <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-indigo-400 transition-all duration-300 group-hover:w-full"></span>
                </Link>
              )}

              <button
                onClick={logout}
                className="px-4 py-2 rounded-lg bg-red-500/80 hover:bg-red-600 transition-all duration-300 hover:scale-105 text-white shadow-md"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="relative group transition duration-300"
              >
                Login
                <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-indigo-400 transition-all duration-300 group-hover:w-full"></span>
              </Link>

              <Link
                to="/register"
                className="px-4 py-2 rounded-lg bg-indigo-500/80 hover:bg-indigo-600 transition-all duration-300 hover:scale-105 text-white shadow-md"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

