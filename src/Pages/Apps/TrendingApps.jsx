import React, { Suspense } from 'react';
import { Download } from 'lucide-react';
import { FaStar } from "react-icons/fa";
import { Link } from 'react-router';
import useLoadApps from '../../Hooks/useLoadApps';
import Loader from '../../Components/Loader/loader';




const TrendingApps = () => {
    const { Apps, loading, error } = useLoadApps();
    // console.log(Apps);
    const data = Apps.slice(0, 8);
    
    
    //  console.log(data);
    //  const {image, title, ratingAvg, downloads } = data;
    return (
      <div className="bg-[#f5f4f4]">
        <div className="w-11/12 mx-auto pt-8 pb-25">
          <h2 className="text-4xl font-bold p-4 text-center ">Trending Apps  </h2>
          <p className="text-center pb-8">
            Explore All Trending Apps on the Market developed by us
          </p>
          {/* data loding */}
          <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4'>
            
            <Suspense fallback={<Loader></Loader>}>
              {data.map((app, index) => (
                <Link key={index} to={`/details/${app.id}`}>
                <div className='hover:scale-110 transition ease ease-in-out'
                 key={index}>
                  <div className='bg-white m-4 p-4 rounded-2xl'>
                    <img className='h-100 rounded-2xl object-cover' src={app.image} alt="apps logo" />
                  <h2 className='text-2xl py-4'> {app.title}</h2>
                  <div className='flex justify-between'>
                    <span className='bg-[#F1F5E8] p-4 text-[#00D390] text-2xl rounded-xl flex justify-center items-center font-bold gap-2'> <Download />{app.downloads}M</span>
                    <h2 className='text-[#FF8811] bg-[#FFF0E1] rounded-xl text-xl p-4 flex justify-center items-center font-bold gap-2'><FaStar></FaStar>{app.ratingAvg}</h2>                    
                  </div>
                  </div>
                </div>
                </Link>
              ))}
              ;
            </Suspense>
          </div>
          <Link to="/apps">
          <button className='block mx-auto text-2xl mt-10 font-semibold text-white bg-gradient-to-r from-[#632EE3] to-[#9F62F2]  hover:cursor-pointer p-4 rounded-lg'>Show All</button>
          </Link>
        </div>
      </div>
    );
};

export default TrendingApps;
{/* <Link to='/'><li className="m-2 hover:underline">Home</li></Link> */}
