import { useEffect, useState } from "react";
import SectionHeading from "./shared/SectionHeading";
import axios from "axios";
import ReviewCard from "./shared/ReviewCard";
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
// import required modules
import { Autoplay, EffectCoverflow, Pagination } from "swiper/modules";
const Reviews = () => {
  const [reviews, setReviews] = useState([]);

  const fetchReviews = async () => {
    axios
      .get(`${import.meta.env.VITE_BASE_URL}/reviews?status=Approved`)
      .then((res) => {
        setReviews(res?.data?.data);
      })
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    fetchReviews();
  }, []);
  return (
    <div className="max-w-screen-xl mx-auto mt-24 px-4 lg:px-0">
      <SectionHeading title={"Reviews"}></SectionHeading>
      <div className="">
        <Swiper
          effect={"coverflow"}
          grabCursor={true}
          centeredSlides={true}
          breakpoints={{
            320: {
              slidesPerView: 1,
              spaceBetween: 20,
            },
            565: {
              slidesPerView: 2,
              spaceBetween: 20,
            },
            768: {
              slidesPerView: 2,
              spaceBetween: 30,
            },
            1024: {
              slidesPerView: 3,
              spaceBetween: 40,
            },
          }}
          slidesPerView={3}
          loop={true}
          coverflowEffect={{
            rotate: 60,
            stretch: 0,
            depth: 100,
            modifier: 1,
            slideShadows: false,
          }}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          pagination={true}
          modules={[EffectCoverflow, Autoplay, Pagination]}
          className="mySwiper min-h-[250px]"
        >
          {reviews?.map((reviews, i) => {
            return (
              <SwiperSlide className="rounded-md" key={i}>
                <ReviewCard item={reviews}></ReviewCard>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>
    </div>
  );
};

export default Reviews;
