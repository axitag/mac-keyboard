import React from "react";

const Hero = () => {
  return (
    <div className="my-50 flex w-full flex-col items-center font-primary">
      <h1 className="max-w-3xl bg-linear-to-b from-neutral-50 to-neutral-500 bg-clip-text text-center text-7xl leading-tight font-bold tracking-tight text-transparent">
        Unleash the power of intuitive finance
      </h1>
      <p className="mx-auto mt-10 max-w-3xl text-center text-xl tracking-wide text-neutral-500 selection:bg-white">
        Say goodbye to the outdated financial tools. Every small business owner,
        regardless of the background, can now manage their business like a pro.
        Simple. Intuitive. And never boring.
      </p>
      <div className="mt-8 flex justify-center w-full max-w-lg">
        <input type="text" placeholder="Enter your Email" className="placeholder:text-white border rounded-xl border-neutral-600 mr-4 px-4 flex-1 focus:outline-none focus:ring-1 focus:ring-sky-500 transition-duration-200 text-white" />
        <button className="relative cursor-pointer rounded-full border-[0.5px] border-gray-600 bg-transparent px-4 py-2 text-sm text-neutral-500 transition-all transition-duration-200 hover:text-neutral-100">
          <div className="absolute inset-x-0 -bottom-px h-px w-full bg-linear-to-r from-transparent via-primary to-transparent"></div>
          Join the waitlist
        </button>
      </div>
    </div>
  );
};

export default Hero;
