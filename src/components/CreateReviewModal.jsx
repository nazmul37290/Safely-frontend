import axios from "axios";
import { useState } from "react";
import { FaStar } from "react-icons/fa";
import { toast } from "react-toastify";

import ImageCropper from "./shared/ImageCropper";

const CreateReviewModal = () => {
  const [ratings, setRatings] = useState(4);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [image, setImage] = useState(null);
  const [croppedFile, setCroppedFile] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) setImage(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.target);
    formData.append("ratings", Number(ratings).toString());

    formData.append("image", croppedFile);

    axios
      .post(
        `${import.meta.env.VITE_BASE_URL}/reviews/create-review`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      )
      .then(() => {
        toast.success("Review submitted successfully");
        setLoading(false);
        e.target.reset();
        setImage(null);
      })
      .catch((err) => {
        setLoading(false);
        setError(err?.response?.data?.errorSources[0].message);
      });

    // Optionally send formData to your backend here
  };
  return (
    <dialog id="createReviewModal" className="modal">
      <div className="modal-box relative bg-teal-700">
        <form method="dialog">
          {/* if there is a button in form, it will close the modal */}
          <button className="btn bg-red-300 btn-sm btn-circle btn-ghost absolute right-2 top-2">
            ✕
          </button>
        </form>
        <div className="max-w-lg mx-auto p-6 bg-white rounded-xl ">
          <h2 className="text-xl font-bold mb-4">Submit a Review</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="" className="font-semibold ">
                Your Name <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                className="w-full border border-gray-300 rounded px-3 mt-2 py-2"
                required
              />
            </div>
            <div>
              <label htmlFor="" className="font-semibold ">
                Are you? <span className="text-red-600">*</span>
              </label>
              <div className="flex gap-4 mt-1">
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="personType"
                    value="Student"
                    defaultChecked
                  />
                  Student
                </label>
                <label className="flex items-center gap-2">
                  <input type="radio" name="personType" value="Parents" />
                  Parents
                </label>
              </div>
            </div>
            <div>
              <label htmlFor="" className="font-semibold ">
                Your Image
              </label>
              <input
                onChange={handleFileChange}
                type="file"
                placeholder="Image URL (optional)"
                className="w-full border border-gray-300 rounded px-3 mt-2 py-2"
              />
              {image && (
                <>
                  <ImageCropper
                    aspectRatio={1}
                    image={image}
                    setCroppedFile={setCroppedFile}
                  ></ImageCropper>
                </>
              )}
            </div>
            <div>
              <label htmlFor="" className="font-semibold ">
                Review <span className="text-red-600">*</span>
              </label>
              <textarea
                name="message"
                placeholder="Your Review"
                className="w-full border border-gray-300 rounded mt-2 px-3 py-2"
                rows="4"
                required
              ></textarea>
            </div>

            <div className="w-full flex gap-2 sm:gap-4 rounded px-3 py-2">
              {[1, 2, 3, 4, 5].map((value, i) => (
                <button
                  type="button"
                  key={value}
                  onClick={() => setRatings(value)}
                >
                  <FaStar
                    className={`${
                      i < ratings
                        ? "text-yellow-400 fill-yellow-400"
                        : "text-gray-300"
                    } size-10 ease-in-out duration-300`}
                  ></FaStar>
                </button>
              ))}
            </div>
            {error && <p className="text-red-600">{error}</p>}
            <button
              type="submit"
              className="bg-teal-600 hover:bg-teal-700 text-white duration-200 font-medium py-2 px-4 rounded"
            >
              {loading ? (
                <span className="loading loading-dots loading-sm"></span>
              ) : (
                "Submit"
              )}
            </button>
          </form>
        </div>
      </div>
    </dialog>
  );
};

export default CreateReviewModal;
