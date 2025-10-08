import React from 'react';
import imge from '../../assets/App-Error.png'
import { Link } from 'react-router';
import { ArrowLeftFromLine } from 'lucide';


const AppError = () => {
    return (
      <>
      
        <div className="grid justify-center items-center m-10">
          <img className='pl-10' src={imge} alt="app error page" />
          <h2 className='text-4xl font-bold p-6 text-center'>App in not Found</h2>
          <p className='text-gray-600 p-4 text-center'>
            The App you are requesting is not found on our system. please try
            another apps
          </p>
          <Link to="/">
            <button className="block flex gap-2 items-center mx-auto text-2xl mt-10 font-semibold text-white bg-gradient-to-r from-[#632EE3] to-[#9F62F2]  hover:cursor-pointer p-4 rounded-lg">
              Back to Home
            </button>
          </Link>
        </div>
      </>
    );
};

export default AppError;
//  <ArrowLeftFromLine />;