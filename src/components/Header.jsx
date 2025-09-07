import React, { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { AuthContext } from '../Provider/AuthProvider';
import Swal from 'sweetalert2';

const Header = () => {
  const { user, signOutUser } = useContext(AuthContext);
  const handleSignOut = () => {
    signOutUser().then(() => {
      Swal.fire({
        position: 'center',
        icon: 'success',
        title: 'You are sign out successfully.',
        showConfirmButton: false,
        timer: 1500,
      });
    });
  };
  return (
    <div>
      <div className="navbar fixed top-0 bg-base-100 shadow-sm">
        <div className="flex-1">
          <a className="btn btn-ghost text-xl">UMS</a>
        </div>
        <div className="flex-none">
          <ul className="menu menu-horizontal px-1">
            <li>
              <NavLink to="/">Home</NavLink>
            </li>

            {user ? (
              <li>
                <NavLink className="cursor-pointer">
                  <button onClick={handleSignOut} className="cursor-pointer">
                    Sign Out
                  </button>
                </NavLink>
              </li>
            ) : (
              <li>
                <NavLink className="cursor-pointer" to="/signIn">
                  Sign In
                </NavLink>
              </li>
            )}
            {!user ? (
              <li>
                <NavLink className="cursor-pointer" to="/signUp">
                  Sign Up
                </NavLink>
              </li>
            ) : (
              ''
            )}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Header;
