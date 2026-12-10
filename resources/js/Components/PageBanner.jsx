import React from 'react';

export default function PageBanner({
    bgImage = '/media/images.jpg',
    children,
}) {
    return (
        <section className="relative overflow-hidden bg-[#0f172a] text-white py-12 md:py-16 border-b-4 border-blue-700">
            <img
                src={bgImage}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover object-center opacity-40"
            />
            <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-[#0f172a]/92 via-[#0f172a]/80 to-[#1e3a8a]/75"
            />
            <div className="relative z-10 max-w-[1380px] mx-auto px-4 sm:px-6">
                {children}
            </div>
        </section>
    );
}
