import axios from "axios";
import { useEffect, useState } from "react";
import { FaRegEdit } from "react-icons/fa";
import handleDelete from "../../utils/delete";
import { IoTrashBin } from "react-icons/io5";
import { toast } from "react-toastify";

const Messages = () => {
  const [messages, setMessges] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");

  const fetchMessages = async () => {
    setError("");
    axios
      .get(`${import.meta.env.VITE_BASE_URL}/messages?status=${status}`)
      .then((result) => {
        setMessges(result?.data?.data || []);
        setLoading(false);
      })
      .catch((err) => {
        setLoading(false);
        setMessges([]);
        setError(err?.response?.data?.message);
      });
  };
  useEffect(() => {
    fetchMessages();
  }, [status]);

  const handleUpdateStatus = async (id) => {
    axios
      .patch(`${import.meta.env.VITE_BASE_URL}/messages/${id}`, {
        status: "Replied",
      })
      .then(() => {
        toast.success("Status changed successfully");
        fetchMessages();
      })
      .catch((err) => {
        setError(err?.response?.data?.message);
      });
  };

  return (
    <div>
      <div className=" flex items-center gap-10">
        <h3 className="text-2xl font-semibold text-teal-600 uppercase">
          Messages
        </h3>
        <div className="flex items-center gap-4">
          <label className="font-semibold" htmlFor="">
            Filter
          </label>
          <select
            name=""
            onChange={(e) => setStatus(e.target.value)}
            className="border p-2 rounded"
            id=""
          >
            <option value="">All</option>
            <option value="Pending">Pending</option>
            <option value="Replied">Replied</option>
          </select>
        </div>
      </div>
      {error && <p className="text-red-600">{error}</p>}
      <div className="mt-10">
        <div className="overflow-x-auto">
          <table className="table table-zebra">
            {/* head */}
            <thead>
              <tr>
                <th className="uppercase">SL</th>
                <th className="uppercase">NAME</th>
                <th className="uppercase">PHONE</th>
                <th className="uppercase">EMAIL</th>
                <th className="uppercase">Subject</th>
                <th className="uppercase">Message</th>
                <th className="uppercase">Date</th>
                <th className="uppercase">STATUS</th>
                <th className="uppercase">ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={10} className="text-center">
                    <span className="loading loading-dots loading-md"></span>
                  </td>
                </tr>
              ) : (
                messages?.map((message, index) => {
                  return (
                    <tr key={index}>
                      <td>{index + 1}</td>
                      <td className="font-semibold">{message?.name}</td>
                      <td className="font-semibold">{message?.phone}</td>
                      <td className="font-semibold">{message?.email}</td>
                      <td className="font-medium">{message?.subject}</td>
                      <td className="font-medium">{message?.message}</td>
                      <td className="font-medium">
                        {new Date(message?.createdAt).toLocaleString("en-GB", {
                          timeStyle: "short",
                          dateStyle: "short",
                          hour12: true,
                        })}
                      </td>
                      <td>
                        <span
                          className={`${
                            message?.status === "Replied"
                              ? " bg-teal-600 font-semibold"
                              : "bg-yellow-500 font-semibold"
                          } badge text-white uppercase text-xs`}
                        >
                          {message?.status}
                        </span>
                      </td>
                      <td>
                        <div className="flex gap-3">
                          <button
                            title="update status"
                            onClick={() => handleUpdateStatus(message._id)}
                          >
                            <FaRegEdit color="teal" size={20} />
                          </button>
                          <button
                            onClick={() =>
                              handleDelete(
                                "/messages",
                                message?._id,
                                fetchMessages
                              )
                            }
                          >
                            <IoTrashBin color="red" size={20} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Messages;
