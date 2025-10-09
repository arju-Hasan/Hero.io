import React, { useEffect, useState } from "react";
import imgD from "../../assets/icon-downloads.png";
import imgRa from "../../assets/icon-ratings.png";
import imgRe from "../../assets/icon-review.png";
import AppError from "../../Components/Error/AppError";
import { toast } from "react-toastify";

const Installed = () => {
  const [Installed, setInstalled] = useState([]);
  const [sortOrder, setSortOrder] = useState("none");
  useEffect(() => {
    const saveList = JSON.parse(localStorage.getItem("Installed"));
    if (saveList) setInstalled(saveList);
  }, []);

  // const { title, image, companyName, size, downloads, ratingAvg, reviews } =
  //   Installed;
  const sortedItem = (() => {
    if (sortOrder === "rating") {
      return [...Installed].sort((a, b) => a.ratingAvg - b.ratingAvg);
    } else if (sortOrder === "reviews") {
      return [...Installed].sort((a, b) => a.reviews - b.reviews);
    } else if (sortOrder === "size") {
      return [...Installed].sort((a, b) => a.downloads - b.downloads);
    } else {
      return Installed;
    }
  })();
  const handelRemove = (id) => {
    const localList = JSON.parse(localStorage.getItem("Installed")) || [];
    const updateList = localList.filter((p) => p.id !== id);
    localStorage.setItem("Installed", JSON.stringify(updateList));
    setInstalled(updateList);
    toast("Uninstall successfully ❎");
  };

  return (
    <div className="bg-[#f5f4f4]">
      <div className="w-11/12 mx-auto">
        {/* banner section */}
        <div className="grid items-center p-4 m-4">
          <h2 className="text-3xl font-bold text-center">
            Your Installed Apps
          </h2>
          <p className="text-gray-500 text-center">
            Explore All Trending Apps on the Market developed by us
          </p>
          <div className="flex mt-10 justify-between w-full ">
            <h2 className="font-bold text-xl">{Installed.length} Apps Found</h2>
            <label className="form-control w-full max-w-xs">
              <select
                className="select select-bordered"
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
              >
                <option value="none">Sort by</option>
                <option value="size">Sort by size</option>
                <option value="rating">Sort by Rating</option>
                <option value="reviews">Sort by Review</option>
              </select>
            </label>
          </div>
        </div>
        {/* content  sortedItem */}
        {
            sortedItem.length !== 0 ?
             sortedItem.map((id) => (
          <div className="grid gap-5" key={id}>
            <div className="flex justify-between items-center bg-[#dd972d21] rounded-xl gap-4 m-4 ">
              <div className="flex p-4 ">
                <img
                  className="h-50 w-50 rounded-xl object-cover"
                  src={id.image}
                  alt=""
                />
                <div className="px-5">
                  <h2 className="text-4xl font-bold p-4">SmPlan: {id.title}</h2>

                  <div className="flex gap-6 md:gap-10 lg:gap-15 justify-around items-center p-4">
                    <div className="flex gap-2 items-center">
                      <img src={imgD} alt="" />
                      <span className="text-xl font-bold">{id.downloads}M</span>
                    </div>
                    <div className="flex gap-2 items-center">
                      <img src={imgRa} alt="" />
                      <span className="text-xl font-bold">{id.ratingAvg} </span>
                    </div>
                    <div className="flex gap-2">
                      <img src={imgRe} alt="" />
                      <span className="text-xl font-bold items-center">
                        {id.reviews}K
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <button
                  onClick={() => handelRemove(id.id)}
                  className="btn m-4 bg-green-600 text-white"
                >
                  Uninstall
                </button>
              </div>
            </div>
          </div>
        ))
        : <AppError></AppError>
        }
       
      </div>
    </div>
  );
};

export default Installed;
