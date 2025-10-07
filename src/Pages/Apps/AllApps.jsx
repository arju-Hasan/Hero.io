// import React, { Suspense } from "react";
// import { PropagateLoader } from "react-spinners";
// import { Download } from "lucide-react";
// import { FaStar } from "react-icons/fa";
// import { Link } from "react-router";
// import { useLoaderData } from "react-router";
// 
// const AllApps = () => {
//   const data = useLoaderData();
//  
//   return (
//     <div className="bg-[#f5f4f4]">
//       <div className="w-11/12 mx-auto py-8">
//         <h2 className="text-4xl font-bold text-center p-4">
//           Our All Applications
//         </h2>
//         <p className="text-gray-400 text-center p-4 pb-4">
//           Explore All Apps on the Market developed by us. We code for Millions
//         </p>
//         {/* top bar */}
//         <div className="flex justify-between items-center">
//           <h2 className="font-bold text-xl">({data.length}) Apps Found</h2>
//           <label className="input">
//             <input type="search" placeholder="Search" />
//           </label>
//         </div>
//         {/* lode data */}
//         <div>
//           <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
//             <Suspense fallback={<PropagateLoader />}>
//               {data.map((app, index) => (
//                 <Link to="/detalis">
//                   <div key={index}>
//                     <div className="bg-white m-4 p-4 rounded-2xl">
//                       <img
//                         className="h-100 rounded-2xl object-cover"
//                         src={app.image}
//                         alt="apps logo"
//                       />
//                       <h2 className="text-2xl py-4"> {app.title}</h2>
//                       <div className="flex justify-between">
//                         <span className="bg-[#F1F5E8] px-4 py-2 text-[#00D390] text-2xl rounded-xl flex justify-center items-center font-bold gap-2">
//                           <Download />
//                           {app.downloads}M
//                         </span>
//                         <h2 className="text-[#FF8811] bg-[#FFF0E1] rounded-xl text-xl px-4 py-2 flex justify-center items-center font-bold gap-2">
//                           <FaStar></FaStar>
//                           {app.ratingAvg}
//                         </h2>
//                       </div>
//                     </div>
//                   </div>
//                 </Link>
//               ))}
//               ;
//             </Suspense>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };
// 
// export default AllApps;

import React, { Suspense, useState } from "react";
import { PropagateLoader } from "react-spinners";
import { Download } from "lucide-react";
import { FaStar } from "react-icons/fa";
import { Link } from "react-router"; 
import { useLoaderData } from "react-router";
import AppError from "../../Components/Error/AppError";


const AllApps = () => {
  const data = useLoaderData();
  const [searchTerm, setSearchTerm] = useState("");

  // 🔍 Filter apps based on title
  const filteredApps = data.filter((app) =>
    app.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-[#f5f4f4] min-h-screen">
      <div className="w-11/12 mx-auto py-8">
        <h2 className="text-4xl font-bold text-center p-4">
          Our All Applications
        </h2>
        <p className="text-gray-400 text-center pb-6">
          Explore all apps on the market developed by us. We code for millions.
        </p>
        <div className="flex justify-between items-center flex-wrap gap-4 mb-6">
          <h2 className="font-bold text-xl">
            ({filteredApps.length}) Apps Found
          </h2>
          <input
            type="search"
            placeholder="Search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-2 w-60 focus:outline-none focus:ring-2 focus:ring-purple-400"
          />
        </div>
        {filteredApps.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            <Suspense fallback={<PropagateLoader />}>
              {filteredApps.map((app, index) => (
                // <Link key={index} to={`/details/${app.id}`}>
                <Link key={index} to={`/details`}>
                  <div className="bg-white m-4 p-4 rounded-2xl hover:shadow-lg transition-all duration-300">
                    <img
                      className="h-40 w-full rounded-2xl object-cover"
                      src={app.image}
                      alt="app logo"
                    />
                    <h2 className="text-2xl py-4 font-semibold text-gray-800">
                      {app.title}
                    </h2>

                    <div className="flex justify-between items-center">
                      <span className="bg-[#F1F5E8] px-4 py-2 text-[#00D390] text-xl rounded-xl flex items-center font-bold gap-2">
                        <Download size={18} />
                        {app.downloads}M
                      </span>
                      <h2 className="text-[#FF8811] bg-[#FFF0E1] rounded-xl text-xl px-4 py-2 flex items-center font-bold gap-2">
                        <FaStar />
                        {app.ratingAvg}
                      </h2>
                    </div>
                  </div>
                </Link>
              ))}
            </Suspense>
          </div>
        ) : (
          <AppError></AppError>
        )}
      </div>
    </div>
  );
};

export default AllApps;

