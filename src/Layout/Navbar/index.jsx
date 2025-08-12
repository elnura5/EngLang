import React from 'react';
import "./style.css";
import { Link, useNavigate } from 'react-router';
import { FaAngleDown } from "react-icons/fa6";
import { useAuth } from '../../Context/AuthProvider';

function Navbar() {
    const { isAuthenticated } = useAuth();
    const navigate = useNavigate();

    const handleProfileClick = () => {
        if (isAuthenticated) {
            navigate('/dashboard'); // login olubsa dashboard
        } else {
            navigate('/login'); // login olunmayıbsa login səhifəsi
        }
    };

    return (
        <div className='headerr'>
            <div className='navbar'>
                <div className='logo'>
                    <img src="../../../public/logo.png" alt="logo" />
                </div>

                <div className='links'>
                    <ul>
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/learnFromVideo">Learn from Video</Link></li>
                        <li><Link to="/allWords">All words</Link></li>
                        <li><Link to="/TalkZone">TalkZone</Link></li>
                        <li><Link to="/about">About us</Link></li>
                    </ul>
                </div>

                <div className='others'>
                    <div className='search'>
                        <input type="text" placeholder="search..." />
                        <img src="../../../public/search.png" alt="" />
                    </div>
                    <div className='tools'>
                        <div className="lang">
                            EN <FaAngleDown className="lang_icon" />
                        </div>
                        <div className="icons">
                            <img
                                src="../../../public/fav.png"
                                alt=""
                            />
                            <img
                                src="../../../public/profile.png"
                                alt="profile"
                                onClick={handleProfileClick}
                                style={{ cursor: 'pointer' }}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Navbar;
