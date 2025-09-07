import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../Provider/AuthProvider';
import Swal from 'sweetalert2';

const SignUp = () => {
  const { createUser, signInWithGoogle } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSignUp = (event) => {
    event.preventDefault();
    const form = event.target;
    const name = form.name.value;
    const email = form.email.value;
    const password = form.password.value;

    // create user
    createUser(email, password)
      .then((result) => {
        console.log(result?.user);
        const newUser = {
          name,
          email,
          creationTime: result?.user?.metadata?.creationTime,
        };

        // send user data to the server
        fetch('https://user-management-curd-server.vercel.app/users', {
          method: 'POST',
          headers: {
            'content-type': 'application/json',
          },
          body: JSON.stringify(newUser),
        })
          .then((res) => res.json())
          .then((data) => {
            console.log(data);
            if (data.insertedId) {
              Swal.fire({
                position: 'center',
                icon: 'success',
                title: 'Your account has been created',
                showConfirmButton: false,
                timer: 1500,
              });

              // navigate after sign up
              navigate('/');
            }
          });
      })
      .catch((error) => {
        console.log(error.message);
        Swal.fire({
          position: 'center',
          icon: 'error',
          title: 'Your account has not been created',
          showConfirmButton: false,
          timer: 1500,
        });
      });
  };

  const handleSignInWithGoogle = () => {
    signInWithGoogle()
      .then((result) => {
        console.log(result.user);

        const newUser = {
          name: result?.user?.displayName,
          email: result?.user?.email,
          creationTime: result?.user?.metadata?.creationTime,
        };

        // send user data to the server
        fetch('https://user-management-curd-server.vercel.app/users', {
          method: 'POST',
          headers: {
            'content-type': 'application/json',
          },
          body: JSON.stringify(newUser),
        })
          .then((res) => res.json())
          .then((data) => {
            console.log(data);
            if (data.insertedId) {
              Swal.fire({
                position: 'center',
                icon: 'success',
                title: 'Your account has been created',
                showConfirmButton: false,
                timer: 1500,
              });

              // navigate after sign up
              navigate('/');
            }
          });
      })
      .catch((error) => {
        console.log(error.message);
        Swal.fire({
          position: 'center',
          icon: 'error',
          title: 'Your account has not been created',
          showConfirmButton: false,
          timer: 1500,
        });
      });
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-white text-gray-500 max-w-96 mx-4 md:p-6 p-4 text-left text-sm rounded-xl shadow-[0px_0px_10px_0px] shadow-black/10">
        <h2 className="text-2xl font-semibold mb-6 text-center text-gray-800">
          Sign Up
        </h2>
        <form onSubmit={handleSignUp}>
          <input
            name="name"
            className="w-full bg-transparent border my-3 border-gray-500/30 outline-none rounded-full py-2.5 px-4"
            type="text"
            placeholder="Enter your name"
            required
          />
          <input
            name="email"
            className="w-full bg-transparent border my-3 border-gray-500/30 outline-none rounded-full py-2.5 px-4"
            type="email"
            placeholder="Enter your email"
            required
          />
          <input
            name="password"
            className="w-full bg-transparent border mt-1 border-gray-500/30 outline-none rounded-full py-2.5 px-4"
            type="password"
            placeholder="Enter your password"
            required
          />

          <input
            type="submit"
            value="Sign Up"
            className="w-full mt-4 mb-3 bg-indigo-500 py-2.5 cursor-pointer rounded-full text-white"
          />
        </form>
        <p className="text-center mt-4">
          Already have an account?{' '}
          <Link to="/signIn" className="text-indigo-500">
            Sign In
          </Link>
        </p>

        <button
          onClick={handleSignInWithGoogle}
          type="button"
          className="w-full flex items-center gap-2 justify-center my-3 cursor-pointer bg-white border border-gray-500/30 py-2.5 rounded-full text-gray-800"
        >
          <img
            className="h-4 w-4"
            src="https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/login/googleFavicon.png"
            alt="googleFavicon"
          />
          Sign Up with Google
        </button>
      </div>
    </div>
  );
};

export default SignUp;
