import React from 'react';
import { useLoaderData, useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';

const UpdateUser = () => {
  const user = useLoaderData();
  const navigate = useNavigate();

  const handleUpdate = (event) => {
    event.preventDefault();
    const form = event.target;
    const name = form.name.value;
    const email = form.email.value;

    const updatedUser = { name, email };
    console.log(updatedUser);

    // send data to the server
    fetch(`https://user-management-curd-server.vercel.app/users/${user?._id}`, {
      method: 'PATCH',
      headers: {
        'content-type': 'application/json',
      },
      body: JSON.stringify(updatedUser),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        if (data.modifiedCount > 0) {
          Swal.fire({
            position: 'center',
            icon: 'success',
            title: 'User has been updated',
            showConfirmButton: false,
            timer: 1500,
          });

          // navigate after login
          navigate('/');
        }
      });
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-white text-gray-500 max-w-96 mx-4 md:p-6 p-4 text-left text-sm rounded-xl shadow-[0px_0px_10px_0px] shadow-black/10">
        <h2 className="text-2xl font-semibold mb-6 text-center text-gray-800">
          Update User
        </h2>
        <form onSubmit={handleUpdate}>
          <input
            name="name"
            className="w-full bg-transparent border my-3 border-gray-500/30 outline-none rounded py-2.5 px-4"
            type="text"
            placeholder="Enter your name"
            defaultValue={user?.name}
            required
          />
          <input
            name="email"
            className="w-full bg-transparent border my-3 border-gray-500/30 outline-none rounded py-2.5 px-4"
            type="email"
            placeholder="Enter your email"
            defaultValue={user?.email}
            required
          />

          <input
            type="submit"
            value="Update"
            className="w-full mt-4 mb-3 bg-indigo-500 py-2.5 cursor-pointer rounded-full text-white"
          />
        </form>
      </div>
    </div>
  );
};

export default UpdateUser;
