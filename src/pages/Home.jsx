import Banner from "../components/Banner";
import CreateReviewModal from "../components/CreateReviewModal";
import Locations from "../components/Locations";
import Reviews from "../components/Reviews";
import Sidepane from "../components/Sidepane";

const Home = () => {
  return (
    <div className="relative">
      <Banner></Banner>
      <Locations></Locations>
      <Sidepane></Sidepane>
      <Reviews></Reviews>
      <CreateReviewModal></CreateReviewModal>
    </div>
  );
};

export default Home;
