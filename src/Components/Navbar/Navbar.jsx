/*import React, { useState } from 'react'
import "./Navbar.css"
import logo from "../../assets/logo.webp"
import cart_icon from "../../assets/cart_icon.png"
import { Link } from 'react-router-dom'
import { useContext } from 'react'
import { ShopContext } from '../../Context/ShopContext'
const Navbar = () => {
    const [menu,setMenu]=useState("home")
    const {getTotalCartItems} = useContext(ShopContext)
  return (
    <div className='navbar'>
        <div className="nav-logo">
            <img src={logo} alt="" height="50px" />
            <p>StyleStreet</p>
        </div>
        <ul className='nav-menu'>
            <li onClick={()=>{setMenu("home")}}><Link style={{textDecoration:"none",color:"#626262"}} to="/">Home</Link>{menu==="home" ? <hr/>:<></>}</li>
            <li onClick={()=>{setMenu("mens")}}><Link style={{textDecoration:"none",color:"#626262"}} to="/mens">Men
            </Link>{menu==="mens" ? <hr/>:<></>}</li>
            <li onClick={()=>{setMenu("womens")}}><Link style={{textDecoration:"none",color:"#626262"}} to="/womens">Women
            </Link>{menu==="womens" ? <hr/>:<></>}</li>
            <li onClick={()=>{setMenu("kids")}}><Link style={{textDecoration:"none",color:"#626262"}} to="/kids">Kids</Link>{menu==="kids" ? <hr/>:<></>}</li>
        </ul>
        <div className="nav-login-cart">
           <Link to="/login"> <button>Login</button></Link>
            <Link to="/cart"><img src={cart_icon} alt="" height="40px" /></Link>
            <div className="nav-cart-count">{getTotalCartItems()}</div>
        </div>
    </div>
  )
}

export default Navbar

*/
/*
import React, { useState, useEffect, useContext } from 'react';
import "./Navbar.css";
import logo from "../../assets/logo.webp";
import cart_icon from "../../assets/cart_icon.png";
import { Link } from 'react-router-dom';
import { ShopContext } from '../../Context/ShopContext';

const Navbar = () => {
    const [menu, setMenu] = useState("home");
    const [user, setUser] = useState(null); // ✅ store current user
    const { getTotalCartItems } = useContext(ShopContext);

    useEffect(() => {
        const currentUser = JSON.parse(localStorage.getItem("currentUser"));
        if (currentUser) {
            setUser(currentUser);
        }
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("currentUser");
        setUser(null);
        window.location.reload(); // optional: reload page to reset state
    };

    return (
        <div className='navbar'>
            <div className="nav-logo">
                <img src={logo} alt="" height="50px" />
                <p>StyleStreet</p>
            </div>
            <ul className='nav-menu'>
                <li onClick={() => setMenu("home")}>
                    <Link style={{ textDecoration: "none", color: "#626262" }} to="/">Home</Link>
                    {menu === "home" ? <hr /> : null}
                </li>
                <li onClick={() => setMenu("mens")}>
                    <Link style={{ textDecoration: "none", color: "#626262" }} to="/mens">Men</Link>
                    {menu === "mens" ? <hr /> : null}
                </li>
                <li onClick={() => setMenu("womens")}>
                    <Link style={{ textDecoration: "none", color: "#626262" }} to="/womens">Women</Link>
                    {menu === "womens" ? <hr /> : null}
                </li>
                <li onClick={() => setMenu("kids")}>
                    <Link style={{ textDecoration: "none", color: "#626262" }} to="/kids">Kids</Link>
                    {menu === "kids" ? <hr /> : null}
                </li>
            </ul>

            <div className="nav-login-cart">
                {user ? (
                    <>
                        <span style={{ marginRight: "10px" }}>Hello, {user.name}</span>
                        <button onClick={handleLogout}>Logout</button>
                    </>
                ) : (
                    <Link to="/login"><button>Login</button></Link>
                )}
                <Link to="/cart"><img src={cart_icon} alt="" height="40px" /></Link>
                <div className="nav-cart-count">{getTotalCartItems()}</div>
            </div>
        </div>
    );
};

export default Navbar;
*/
/*
import React, { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import { ShopContext } from '../../Context/ShopContext';
import { UserContext } from '../../Context/UserContext';
import "./Navbar.css";
import logo from "../../assets/logo.webp";
import cart_icon from "../../assets/cart_icon.png";

const Navbar = () => {
    const [menu, setMenu] = useState("home");
    const { getTotalCartItems } = useContext(ShopContext);
    const { user, logoutUser } = useContext(UserContext);

    return (
        <div className='navbar'>
            <div className="nav-logo">
                <img src={logo} alt="" height="50px" />
                <p>StyleStreet</p>
            </div>

            <ul className='nav-menu'>
                <li onClick={() => setMenu("home")}><Link to="/">Home</Link>{menu === "home" && <hr />}</li>
                <li onClick={() => setMenu("mens")}><Link to="/mens">Men</Link>{menu === "mens" && <hr />}</li>
                <li onClick={() => setMenu("womens")}><Link to="/womens">Women</Link>{menu === "womens" && <hr />}</li>
                <li onClick={() => setMenu("kids")}><Link to="/kids">Kids</Link>{menu === "kids" && <hr />}</li>
            </ul>

            <div className="nav-login-cart">
                {user ? (
                    <>
                        <span>Hello, {user.name}</span>
                        <button onClick={logoutUser}>Logout</button>
                    </>
                ) : (
                    <Link to="/login"><button>Login</button></Link>
                )}

                <Link to="/cart"><img src={cart_icon} alt="" height="40px" /></Link>
                <div className="nav-cart-count">{getTotalCartItems()}</div>
            </div>
        </div>
    );
};

export default Navbar;
*/

import React, { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import { ShopContext } from '../../Context/ShopContext';
import { UserContext } from '../../Context/UserContext';
import "./Navbar.css";
import logo from "../../assets/logo.webp";
import cart_icon from "../../assets/cart_icon.png";

const Navbar = () => {
    const [menu, setMenu] = useState("home");
    const { getTotalCartItems } = useContext(ShopContext);
    const { user, logoutUser } = useContext(UserContext);

    return (
        <div className='navbar'>
            {/* Logo */}
            <div className="nav-logo">
                <img src={logo} alt="Logo" height="50px" />
                <p>StyleStreet</p>
            </div>

            {/* Navigation Links */}
            <ul className='nav-menu'>
                <li onClick={() => setMenu("home")}>
                    <Link to="/">Home</Link>
                    {menu === "home" && <hr />}
                </li>
                <li onClick={() => setMenu("mens")}>
                    <Link to="/mens">Men</Link>
                    {menu === "mens" && <hr />}
                </li>
                <li onClick={() => setMenu("womens")}>
                    <Link to="/womens">Women</Link>
                    {menu === "womens" && <hr />}
                </li>
                <li onClick={() => setMenu("kids")}>
                    <Link to="/kids">Kids</Link>
                    {menu === "kids" && <hr />}
                </li>
            </ul>

            {/* User & Cart */}
            <div className="nav-login-cart">
                {user ? (
                    <>
                        <span className="nav-user">Hello, {user.name}</span>
                        <button onClick={logoutUser}>Logout</button>
                    </>
                ) : (
                    <Link to="/login"><button>Login</button></Link>
                )}

                <div className="cart-wrapper">
                    <Link to="/cart">
                        <img src={cart_icon} alt="Cart" height="40px" />
                        {getTotalCartItems() > 0 && (
                            <div className="nav-cart-count">{getTotalCartItems()}</div>
                        )}
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Navbar;
