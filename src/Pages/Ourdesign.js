import React from 'react';
import Header from '../Components/Header';
import { ourDesign } from '../assets/assets';

const OurDesign = () => {
    return (
        <div className="bg-[#F7F7FA] px-4 sm:px-6 lg:px-8 py-16 overflow-x-hidden">
            <div className='text-center mb-10 flex flex-col items-center justify-center'>
                <div className="w-20 h-1 bg-blue-600 mb-2 rounded-full"></div>
                <Header text1="Our design and" text2="development approach" />
            </div>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
                {ourDesign.map((item) => (
                    <li
                        key={item.id}
                        className="flex items-center gap-4 sm:gap-6 p-4 sm:p-6 bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md hover:border-blue-300 transition-all duration-300"
                    >
                        <div className={`flex-shrink-0 w-20 h-20 rounded-lg ${item.bgColor} flex items-center justify-center`}>
                            <img
                                src={item.img}
                                alt=""
                                width="48"
                                height="48"
                                loading="lazy"
                                className="w-12 h-12 object-contain"
                            />
                        </div>
                        <div className="flex-1">
                            <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-1">{item.title}</h3>
                            <p className="text-sm text-gray-600 leading-6">{item.description}</p>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default OurDesign;
