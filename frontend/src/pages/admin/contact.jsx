import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { deleteContact, getAllContact } from "../../store/admin-slice/contact-slice";
import { toast } from "react-toastify";

const AdminContact = () => {
  const dispatch = useDispatch();
  const { contactList } = useSelector((state) => state.adminContact);

  function handleDelete(id){
    dispatch(deleteContact(id)).then((data) => {
      if(data?.payload?.success){
        toast.success(data.payload.message)
        dispatch(getAllContact())
      }
    })
  }

  useEffect(() => {
    dispatch(getAllContact());
  },[dispatch]);
  return (
    <div className=" bg-gray-100 flex items-center justify-center ">
      <div className="w-full bg-white shadow-lg rounded-lg overflow-hidden mx-3">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-custom-green text-white">
              <th className="p-3 text-left">SNO</th>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Email</th>
              <th className="p-3 text-left">Message</th>
              <th className="p-3 text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {contactList && contactList.length > 0 ? (
              contactList.map((row, i) => (
                <tr key={row.sno} className="border-b hover:bg-gray-50">
                  <td className="p-3">{i + 1}</td>
                  <td className="p-3">{row.name}</td>
                  <td className="p-3">{row.email}</td>
                  <td className="p-3">{row.message}</td>
                  <td className="p-3 text-center">
                    <button
                      className="bg-custom-green text-white px-4 py-1 rounded hover:bg-custom-green-hover cursor-pointer"
                      onClick={() => handleDelete(row._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>No Contact Details Found!</tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminContact;
