import React, { useContext, useState } from 'react';
import { Link, useLoaderData } from 'react-router-dom';
import { AuthContext } from '../Provider/AuthProvider';
import { IoClose } from 'react-icons/io5';
import { FaPen } from 'react-icons/fa';
import Swal from 'sweetalert2';

const Home = () => {
  const { user } = useContext(AuthContext);
  const loadedUsers = useLoaderData();
  const [users, setUsers] = useState(loadedUsers);
  console.log(loadedUsers);

  const handleDelete = (id) => {
    console.log(id);
    Swal.fire({
      title: 'Are you sure to delete?',
      text: "You won't be able to revert this!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, delete it!',
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`https://user-management-curd-server.vercel.app/users/${id}`, {
          method: 'DELETE',
        })
          .then((res) => res.json())
          .then((data) => {
            console.log(data);
            if (data.deletedCount > 0) {
              Swal.fire({
                title: 'Deleted!',
                text: 'User has been deleted.',
                icon: 'success',
                timer: 1500,
                showConfirmButton: false,
              });

              // update the UI here
              const remaining = users.filter((user) => user._id !== id);
              setUsers(remaining);
            }
          });
      }
    });
  };

  return (
    <div className="max-w-5xl mx-auto mt-6 py-16">
      <h2 className="text-4xl text-center">User Management System</h2>

      <div className="mt-4">
        {user ? (
          <div className="overflow-x-auto">
            <table className="table">
              {/* head */}
              <thead>
                <tr>
                  <th>Sl No</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Creation Time</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user, index) => (
                  <tr>
                    <th>{index + 1}</th>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>{user.creationTime}</td>
                    <td>
                      <Link to={`/updateUser/${user?._id}`}>
                        <button className="btn btn-soft btn-info cursor-pointer hover:text-white mx-1">
                          <FaPen />
                        </button>
                      </Link>

                      <button
                        onClick={() => handleDelete(user?._id)}
                        className="btn btn-soft btn-error cursor-pointer hover:text-white mx-1"
                      >
                        <IoClose />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <h3 className="text-2xl text-center">
            Please Sign In or Sign Up to view.
          </h3>
        )}
      </div>
    </div>
  );
};

export default Home;
