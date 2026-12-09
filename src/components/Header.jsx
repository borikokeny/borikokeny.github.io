import React, { useState } from "react";
import { NavLink } from "react-router-dom";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const closeNavbar = () => {
    setIsOpen(false);
  };

  return (
    <header className="site-header">
      <nav className="container navbar navbar-expand-md">
        <NavLink to="/" end className="navbar-brand" onClick={closeNavbar}>
          B<span>o</span>ri Kokeny
        </NavLink>

        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-controls="navbarNav"
          aria-expanded={isOpen}
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className={`collapse navbar-collapse ${isOpen ? "show" : ""}`}
          id="navbarNav"
        >
          <ul className="navbar-nav ms-auto align-items-md-center">
            <li className="nav-item">
              <NavLink to="/" end className="nav-link" onClick={closeNavbar}>
                Home
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/international-sourcing"
                className="nav-link"
                onClick={closeNavbar}
              >
                Sourcing
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/physical-products"
                className="nav-link"
                onClick={closeNavbar}
              >
                Physical Products
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/projects"
                className="nav-link"
                onClick={closeNavbar}
              >
                Digital Projects
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/about" className="nav-link" onClick={closeNavbar}>
                About
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/contact"
                className="nav-link contact-nav-link"
                onClick={closeNavbar}
              >
                Contact
              </NavLink>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}

// import React, { useState } from "react";
// import { NavLink } from "react-router-dom";

// export default function Header() {
//   const [isOpen, setIsOpen] = useState(false);

//   const toggleNavbar = () => {
//     setIsOpen((prev) => !prev);
//   };

//   const closeNavbar = () => {
//     setIsOpen(false);
//   };

//   return (
//     <header className="shadow-sm">
//       <nav className="container navbar navbar-expand-md navbar-light bg-white">

//         <button
//           className="navbar-toggler"
//           type="button"
//           onClick={toggleNavbar}
//           aria-controls="navbarNav"
//           aria-expanded={isOpen}
//           aria-label="Toggle navigation"
//         >
//           <span className="navbar-toggler-icon"></span>
//         </button>

//         <div
//           className={`collapse navbar-collapse ${
//             isOpen ? "show" : ""
//           }`}
//           id="navbarNav"
//         >
//           <ul className="navbar-nav ms-auto">

//             <li className="nav-item">
//               <NavLink
//                 to="/"
//                 end
//                 className="nav-link mx-3"
//                 onClick={closeNavbar}
//               >
//                 Home
//               </NavLink>
//             </li>

//             <li className="nav-item">
//               <NavLink
//                 to="/physical-products"
//                 className="nav-link mx-3"
//                 onClick={closeNavbar}
//               >
//                 Physical & Business Products
//               </NavLink>
//             </li>

//             <li className="nav-item">
//               <NavLink
//                 to="/projects"
//                 className="nav-link mx-3"
//                 onClick={closeNavbar}
//               >
//                 Digital Products
//               </NavLink>
//             </li>

//             <li className="nav-item">
//               <NavLink
//                 to="/about"
//                 className="nav-link mx-3"
//                 onClick={closeNavbar}
//               >
//                 About
//               </NavLink>
//             </li>

//             <li className="nav-item">
//               <NavLink
//                 to="/contact"
//                 className="nav-link mx-3"
//                 onClick={closeNavbar}
//               >
//                 Contact
//               </NavLink>
//             </li>

//           </ul>
//         </div>
//       </nav>
//     </header>
//   );
// }
