import React from 'react';
import imge from '../../assets/App-Error.png'
import { Link } from 'react-router';


const AppError = () => {
    return (
      <>
      
        <div className="flex justify-center items-center">
          <img src={imge} alt="app error page" />
          <h2>App in not Found</h2>
          <p>
            The App you are requesting is not found on our system. please try
            another apps
          </p>
          <Link to="/">
            <button className="block flex gap-2 items-center mx-auto text-2xl mt-10 font-semibold text-white bg-gradient-to-r from-[#632EE3] to-[#9F62F2]  hover:cursor-pointer p-4 rounded-lg">
              <ArrowLeftFromLine /> Back to Home
            </button>
          </Link>
        </div>
      </>
    );
};

export default AppError;