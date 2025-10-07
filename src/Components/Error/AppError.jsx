import React from 'react';
import imge from '../../assets/App-Error.png'

const AppError = () => {
    return (
        <div className='flex justify-center items-center'>
            <h2>App in not Found</h2>
            <img src={imge} alt="" />
        </div>
    );
};

export default AppError;