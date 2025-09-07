import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../Provider/AuthProvider';
import Swal from 'sweetalert2';

const SignIn = () => {
  const { signInUser, signInWithGoogle } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSignIn = (event) => {
    event.preventDefault();
    const form = event.target;
    const email = form.email.value;
    const password = form.password.value;
    const user = { email, password };
    console.log(user);

    // sign in user
    signInUser(email, password)
      .then((result) => {
        const loggedUser = result.user;
        console.log(loggedUser);

        Swal.fire({
          position: 'center',
          icon: 'success',
          title: 'You have successfully signed in',
          showConfirmButton: false,
          timer: 1500,
        });

        // navigate after login
        navigate('/');
      })
      .catch((error) => {
        console.log(error.message);
        Swal.fire({
          position: 'center',
          icon: 'error',
          title: 'Sign in failed. Please check your credentials and try again.',
          showConfirmButton: false,
          timer: 1500,
        });
      });
  };

  const handleGoogleSignIn = () => {
    signInWithGoogle()
      .then((result) => {
        console.log(result.user);
        Swal.fire({
          position: 'center',
          icon: 'success',
          title: 'You have successfully signed in with Google',
          showConfirmButton: false,
          timer: 1500,
        });

        // navigate after login
        navigate('/');
      })
      .catch((error) => {
        console.log(error.message);
        Swal.fire({
          position: 'center',
          icon: 'error',
          title: 'Google sign-in failed. Please try again.',
          showConfirmButton: false,
          timer: 1500,
        });
      });
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-white text-gray-500 max-w-96 mx-4 md:p-6 p-4 text-left text-sm rounded-xl shadow-[0px_0px_10px_0px] shadow-black/10">
        <h2 className="text-2xl font-semibold mb-6 text-center text-gray-800">
          Sign In
        </h2>
        <form onSubmit={handleSignIn}>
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
          <div className="text-right py-4">
            <a className="text-blue-600 underline" href="#">
              Forgot Password
            </a>
          </div>
          <input
            type="submit"
            value="Sign In"
            className="w-full mb-3 bg-indigo-500 py-2.5 rounded-full text-white cursor-pointer"
          />
        </form>
        <p className="text-center mt-4">
          Don’t have an account?{' '}
          <Link to="/signUp" className="text-indigo-500">
            Sign Up
          </Link>
        </p>

        <button
          onClick={handleGoogleSignIn}
          type="button"
          className="w-full flex items-center gap-2 justify-center my-3 cursor-pointer bg-white border border-gray-500/30 py-2.5 rounded-full text-gray-800"
        >
          <img
            className="h-4 w-4"
            src="https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/login/googleFavicon.png"
            alt="googleFavicon"
          />
          Sign In with Google
        </button>
      </div>
    </div>
  );
};

export default SignIn;
