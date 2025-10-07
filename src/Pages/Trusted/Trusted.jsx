import React from 'react';

const Trusted = () => {
    return (
      <div className="bg-gradient-to-r pb-10 from-[#632EE3] to-[#9F62F2]">
        <div className="w-11/12 mx-auto p-10">
          <h2 className="text-4xl font-bold text-white text-center p-8">
            Trusted by Millions, Built for You
          </h2>
          <div className="flex justify-around items-center text-white">
            <div className="flex flex-col justify-center items-center">
              <h4>Total Downloads</h4>
              <span className="text-7xl font-bold p-6">29.6 M</span>
              <p>21% more than last month</p>
            </div>
            <div className="flex flex-col justify-center items-center">
              <h4>Total Reviews</h4>
              <span className="text-7xl font-bold p-6">906 K</span>
              <p>46% more than last month</p>
            </div>
            <div className="flex flex-col justify-center items-center">
              <h4>Active Apps</h4>
              <span className="text-7xl font-bold p-6">132 +</span>
              <p>31 more will Launch</p>
            </div>
          </div>
        </div>
      </div>
    );
};

export default Trusted;