import axios from "axios";
import { useEffect, useState } from "react";
import { FaRegEdit } from "react-icons/fa";
import { toast } from "react-toastify";
import handleDelete from "../../utils/delete";
import { IoTrashBin } from "react-icons/io5";

const Reviews = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");

  const fetchReviews = async () => {
    setError("");
    axios
      .get(`${import.meta.env.VITE_BASE_URL}/reviews?status=${status}`)
      .then((result) => {
        setReviews(result?.data?.data || []);
        setLoading(false);
      })
      .catch((err) => {
        setLoading(false);
        setReviews([]);
        setError(err?.response?.data?.message);
      });
  };
  useEffect(() => {
    fetchReviews();
  }, [status]);

  const handleUpdateStatus = async (id) => {
    axios
      .patch(`${import.meta.env.VITE_BASE_URL}/reviews/${id}`, {
        status: "Approved",
      })
      .then(() => {
        toast.success("Status changed successfully");
        fetchReviews();
      })
      .catch((err) => {
        setError(err?.response?.data?.message);
      });
  };
  console.log(reviews);
  return (
    <div>
      <div className=" flex items-center gap-10">
        <h3 className="text-2xl font-semibold text-teal-600 uppercase">
          Reviews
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
            <option value="Approved">Approved</option>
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
                <th className="uppercase">Image</th>
                <th className="uppercase">NAME</th>
                <th className="uppercase">Person Type</th>
                <th className="uppercase">Ratings</th>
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
                reviews?.map((review, index) => {
                  return (
                    <tr key={index}>
                      <td>{index + 1}</td>
                      <td className="font-medium w-24">
                        <img
                          src={
                            review?.image === "undefined" ||
                            review?.image === null
                              ? "/assets/profile.png"
                              : review.image
                          }
                          className="h-14 w-14 object-cover object-center  rounded-full aspect-square"
                          alt={review?.name}
                        />
                      </td>
                      <td className="font-semibold">{review?.name}</td>
                      <td className="font-semibold">{review?.personType}</td>
                      <td className="font-semibold">{review?.ratings}</td>
                      <td className="font-medium">{review?.message}</td>
                      <td className="font-medium">
                        {new Date(review?.createdAt).toLocaleString("en-GB", {
                          timeStyle: "short",
                          dateStyle: "short",
                          hour12: true,
                        })}
                      </td>
                      <td>
                        <span
                          className={`${
                            review?.status === "Approved"
                              ? " bg-teal-600 font-semibold"
                              : "bg-yellow-500 font-semibold"
                          } badge text-white uppercase text-xs`}
                        >
                          {review?.status}
                        </span>
                      </td>
                      <td>
                        <div className="flex gap-3">
                          <button
                            title="update status"
                            onClick={() => handleUpdateStatus(review._id)}
                          >
                            <FaRegEdit color="teal" size={20} />
                          </button>
                          <button
                            onClick={() =>
                              handleDelete(
                                "/reviews",
                                review?._id,
                                fetchReviews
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

export default Reviews;
