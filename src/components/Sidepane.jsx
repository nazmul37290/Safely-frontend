import { useState } from "react";
import { FaAngleLeft, FaAngleRight } from "react-icons/fa";
const Sidepane = () => {
  const [isSidepanOpen, setIsSidepanOpen] = useState(false);
  const settings = JSON.parse(localStorage.getItem("settings"));
  return (
    <div className="flex items-center fixed z-[999] top-1/2 -translate-y-1/2 right-0">
      <div
        onClick={() => setIsSidepanOpen(!isSidepanOpen)}
        className="bg-teal-600 border-white border-y border-l  w-10 h-24 hover:w-11 cursor-pointer  duration-200 rounded-l-2xl  group  flex items-center justify-center"
      >
        {isSidepanOpen ? (
          <FaAngleRight className="size-5 text-white group-hover:mr-3 duration-200"></FaAngleRight>
        ) : (
          <FaAngleLeft className="size-5 text-white group-hover:mr-3 duration-200"></FaAngleLeft>
        )}
      </div>
      <div
        className={`h-screen bg-teal-600 ${
          isSidepanOpen ? "w-96" : "w-0"
        } duration-500 ease-in-out `}
      >
        <div className="p-5 overflow-y-auto w-96  h-full">
          <div
            dangerouslySetInnerHTML={{ __html: settings?.sidepane }}
            className="bg-teal-50  min-h-screen p-2"
          ></div>
        </div>
      </div>
    </div>
  );
};

export default Sidepane;
