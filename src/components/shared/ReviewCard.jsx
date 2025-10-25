import { FaStar } from "react-icons/fa";
import PropTypes from "prop-types";

const ReviewCard = ({ item }) => {
  const { name, personType, image, message, ratings } = item;
  return (
    <div className="bg-teal-50 shadow-md  rounded-2xl p-6 space-y-4">
      <div className="flex items-center space-x-4">
        <img
          src={
            image === "undefined" || image === null
              ? "/assets/profile.png"
              : image
          }
          alt={name}
          className="w-14 h-14 rounded-full object-cover border"
        />
        <div>
          <h3 className="text-lg font-semibold">{name}</h3>
          <p className="text-sm text-gray-500">{personType}</p>
        </div>
      </div>

      <p className="text-gray-700 text-sm">{message}</p>

      <div className="flex items-center">
        {Array.from({ length: 5 }, (_, i) => (
          <FaStar
            key={i}
            size={20}
            className={`${
              i < Math.floor(ratings)
                ? "text-yellow-400 fill-yellow-400"
                : "text-gray-300"
            }`}
          />
        ))}{" "}
        <span className="ml-2 font-semibold">{ratings}</span>
      </div>
    </div>
  );
};

ReviewCard.propTypes = {
  item: PropTypes.shape({
    name: PropTypes.string.isRequired,
    personType: PropTypes.string,
    image: PropTypes.string,
    message: PropTypes.string.isRequired,
    ratings: PropTypes.number.isRequired,
  }).isRequired,
};

export default ReviewCard;
