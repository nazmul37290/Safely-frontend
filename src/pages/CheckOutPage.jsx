import axios from "axios";
import { useEffect, useState } from "react";
import { useLocation } from "react-router";
import { toast } from "react-toastify";

const CheckOutPage = () => {
  const [bus, setBus] = useState();
  const [error, setError] = useState("");
  const [couponError, setCouponError] = useState("");
  const [discount, setDiscount] = useState();
  const [isCouponApplied, setIsCouponApplied] = useState(false);
  const [couponCodes, setCouponCodes] = useState([]);
  const { totalPrice, bookedSeats, busId, id } = useLocation().state;
  const [totalPayableAmount, setTotalPayableAmount] = useState(
    Number(totalPrice) + (Number(totalPrice) * 2) / 100
  );
  const [bookingDetails, setBookingDetails] = useState({
    name: "",
    contactNumber: "",
    email: "",
    gender: "male",
    busId: id,
    seats: bookedSeats,
    totalPrice: totalPayableAmount,
    paidAmount: totalPayableAmount,
    paymentMethod: "",
  });

  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_BASE_URL}/buses/${busId}`)
      .then((res) => setBus(res.data.data));
  }, [busId]);
  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_BASE_URL}/coupons`)
      .then((res) => setCouponCodes(res.data.data));
  }, [busId]);

  const handleCouponCode = () => {
    setCouponError("");
    const inputElement = document.getElementById("couponField");
    const enteredCode = inputElement?.value?.trim();

    const basePriceWithCharge =
      Number(totalPrice) + (Number(totalPrice) * 2) / 100;

    if (!enteredCode) {
      setIsCouponApplied(false);
      setTotalPayableAmount(basePriceWithCharge);
      setDiscount(null);
      return;
    }

    if (isCouponApplied) {
      toast.warning("Coupon already applied");
      return;
    }

    const matchingCoupon = couponCodes.find(
      (coupon) => coupon.code === enteredCode
    );

    if (matchingCoupon) {
      const discountPercent = Number(matchingCoupon.discountPercentage);
      console.log(discountPercent);
      const discountAmount = (basePriceWithCharge * discountPercent) / 100;
      console.log(discountAmount);
      const finalAmount = basePriceWithCharge - discountAmount;

      setDiscount(discountAmount);
      setTotalPayableAmount(finalAmount);
      setIsCouponApplied(true);
      toast.success("Coupon applied successfully");
    } else {
      setCouponError("Invalid coupon code");
    }
  };
  const handlePayWithBkash = async () => {
    const currentBookingDetails = {
      ...bookingDetails,
      paymentMethod: "bkash",
    };
    if (!currentBookingDetails.name || !currentBookingDetails.contactNumber) {
      toast.error("Fill out all required fields");
      return;
    }

    try {
      const paymentRes = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/payment/bkash/create`,
        { amount: totalPayableAmount }
      );
      if (
        paymentRes?.data?.success === true &&
        paymentRes?.data?.data?.bkashURL
      ) {
        localStorage.setItem(
          "bookingData",
          JSON.stringify(currentBookingDetails)
        );
        window.location.href = paymentRes?.data?.data?.bkashURL;
      }
    } catch (err) {
      console.log(err);
      setError(err.message);
      localStorage.removeItem("bookingData");
      toast.error(err.message);
    }
  };
  const handlePayWithSSL = async (e) => {
    e.preventDefault();
    const currentBookingDetails = {
      ...bookingDetails,
      paymentMethod: "SSLCOMMERZ",
    };
    localStorage.setItem("bookingData", JSON.stringify(currentBookingDetails));
    if (!currentBookingDetails.name || !currentBookingDetails.contactNumber) {
      toast.error("Fill out all required fields");
      return;
    }
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/payment/ssl/init`,

        currentBookingDetails
      );
      const url = res?.data?.data;
      console.log(url);
      window.location.href = url;
    } catch (error) {
      console.log(error);
      localStorage.removeItem("bookingData");
      toast.error(error?.message);
      setError(error?.message);
    }
  };

  const handleFormDataChange = (e) => {
    const { name, value } = e.target;
    setBookingDetails((prev) => ({ ...prev, [name]: value }));
  };
  return (
    <div className="max-w-screen-xl mx-auto">
      <div className="flex flex-col-reverse sm:flex-row justify-center items-center sm:items-start sm:justify-between mt-4 bg-teal-50">
        <form id="checkoutForm" className="w-full sm:w-1/2 p-10">
          <label className=" text-base font-medium" htmlFor="name">
            Name: <span className="text-red-500">*</span>
          </label>
          <br />
          <input
            type="text"
            id="name"
            onChange={handleFormDataChange}
            name="name"
            placeholder="Enter your name here..."
            className="input input-bordered w-full max-w-xs my-2"
            required
          />
          <br />
          <label className=" text-base font-medium" htmlFor="gender">
            Gender: <span className="text-red-500">*</span>
          </label>
          <br />
          <select
            onChange={handleFormDataChange}
            className="select select-bordered w-full max-w-xs my-2"
            name="gender"
            id="gender"
          >
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
          <br />
          <label
            className=" text-base font-medium mb-5"
            htmlFor="contactNumber"
          >
            Contact Number: <span className="text-red-500">*</span>
          </label>
          <br />
          <input
            type="text"
            id="contactNumber"
            onChange={handleFormDataChange}
            name="contactNumber"
            placeholder="Enter your contact number here..."
            className="input input-bordered w-full max-w-xs my-2"
            required
          />
          <br />
          <label className=" text-base font-medium mb-5" htmlFor="email">
            Email:
          </label>
          <br />
          <input
            type="text"
            id="email"
            name="email"
            onChange={handleFormDataChange}
            placeholder="Enter your email here..."
            className="input input-bordered w-full max-w-xs my-2"
          />
          <br />
          <p className="text-red-600">{error}</p>
          <div className="flex items-center gap-4 flex-wrap">
            <button
              type="button"
              onClick={handlePayWithBkash}
              className="btn hover:bg-white btn-lg mt-10 bg-white overflow-hidden text-teal-600"
            >
              <img
                src="/assets/bkash-logo.png"
                className="w-16 object-cover"
                alt="bkash-logo"
              />
            </button>
            <button
              type="button"
              onClick={handlePayWithSSL}
              className="btn hover:bg-white btn-lg mt-10 bg-white overflow-hidden text-teal-600"
            >
              <img src="/assets/ssl.png" className="h-5" alt="ssl-logo" />
            </button>
          </div>
        </form>
        <div className="w-full px-4 sm:w-1/2 mt-4">
          <h3 className="text-white bg-teal-600 rounded-md p-2 flex items-center px-10 mr-10 gap-2  text-lg font-semibold">
            Booking Details
          </h3>
          <div className="overflow-x-auto ml-4">
            <p className="text-xl font-semibold  my-1">{bus?.tripName}</p>
            <table className="">
              {/* head */}
              <thead>
                <tr>
                  <td className="font-semibold">Bus name </td>
                  <td className="text-center px-5">: </td>
                  <td>{bus?.busName}</td>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="font-semibold">Exam Date </td>
                  <td className="text-center px-5">: </td>
                  <td>{bus?.unitId?.dateOfExam}</td>
                </tr>
                <tr>
                  <td className="font-semibold">Journey Date </td>
                  <td className="text-center px-5">: </td>
                  <td>{bus?.departureDate}</td>
                </tr>
                <tr>
                  <td className="font-semibold">Starting Point </td>
                  <td className="text-center px-5">: </td>
                  <td>{bus?.startingPoint}</td>
                </tr>
                <tr>
                  <td className="font-semibold">Seats</td>
                  <td className="text-center px-5">: </td>
                  <td>{bookedSeats.join(",")}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <h3 className="text-white bg-teal-600 rounded-md p-2 flex items-center px-10 mr-10 gap-2 mt-5  text-lg font-semibold">
            Payment Details
          </h3>
          <div className="overflow-x-auto ml-4 my-2">
            {/* <p className="text-xl font-semibold  my-1">{bus?.tripName}</p> */}
            <table className="">
              {/* head */}
              <thead>
                <tr>
                  <td className="font-semibold">Per seat price </td>
                  <td className="text-center px-5">: </td>
                  <td>{bus?.seatPrice}</td>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="font-semibold">Total Price</td>
                  <td className="text-center px-5">: </td>
                  <td>
                    {`${bus?.seatPrice} * ${bookedSeats?.length}`} ={" "}
                    {totalPrice}
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">Bkash Charge (2%)</td>
                  <td className="text-center px-5">: </td>
                  <td>{(Number(totalPrice) * 2) / 100}</td>
                </tr>
                <tr>
                  <td className="font-semibold">Amount</td>
                  <td className="text-center px-5">: </td>
                  <td>
                    {Number(totalPrice) + (Number(totalPrice) * 2) / 100} BDT
                  </td>
                </tr>
                {discount && (
                  <tr>
                    <td className="font-semibold">Discount</td>
                    <td className="text-center px-5">: </td>
                    <td className="">{discount} BDT</td>
                  </tr>
                )}
                <tr>
                  <td className="font-semibold">Total Payable Amount</td>
                  <td className="text-center px-5">: </td>
                  <td className="font-semibold">{totalPayableAmount} BDT</td>
                </tr>
              </tbody>
            </table>
            <div className="">
              <div className="mx-1 my-4 space-x-4 font-semibold">
                <input
                  type="text"
                  name="couponField"
                  id="couponField"
                  className="input input-bordered"
                  placeholder="coupon code"
                />
                <button
                  onClick={handleCouponCode}
                  className="btn bg-teal-600 text-white"
                >
                  Apply
                </button>
              </div>
              {couponError && <p className="text-red-600">{couponError}</p>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckOutPage;
