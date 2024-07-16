import Link from "next/link";

export default function() {
  return (
    <div>
      <div className="text-center p-10">
        <h1 className="font-bold text-4xl mb-4">Katalog Undangan Digital</h1>
        <h1 className="text-3xl">Pagerayu</h1>
      </div>

      <section id="Projects"
        className="w-fit mx-auto grid grid-cols-1 lg:grid-cols-3 md:grid-cols-2 justify-items-center justify-center gap-y-20 gap-x-14 mt-10 mb-5">

        <div className="w-72 bg-white shadow-md rounded-xl duration-500 hover:scale-105 hover:shadow-xl">
          <Link scroll={false} href="/stagging/checkout?theme=Aurora">
            <img src="https://api.our-wedding.link/uploads/75e2ed40-f39b-11ed-a12e-b1169f5e6240.png"
              alt="Product" className="h-80 w-72 object-cover rounded-t-xl" />
            <div className="px-4 py-3 w-72">
              <span className="text-gray-400 mr-3 uppercase text-xs">Simple</span>
              <p className="text-lg font-bold text-black truncate block capitalize">Aurora</p>
              <div className="flex items-center">
                <p className="text-lg font-semibold text-black cursor-auto my-3">Rp 70.000</p>
                <del>
                </del>
                <div className="ml-auto"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"
                  fill="currentColor" className="bi bi-bag-plus" viewBox="0 0 16 16">
                  <path fill-rule="evenodd"
                    d="M8 7.5a.5.5 0 0 1 .5.5v1.5H10a.5.5 0 0 1 0 1H8.5V12a.5.5 0 0 1-1 0v-1.5H6a.5.5 0 0 1 0-1h1.5V8a.5.5 0 0 1 .5-.5z" />
                  <path
                    d="M8 1a2.5 2.5 0 0 1 2.5 2.5V4h-5v-.5A2.5 2.5 0 0 1 8 1zm3.5 3v-.5a3.5 3.5 0 1 0-7 0V4H1v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V4h-3.5zM2 5h12v9a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V5z" />
                </svg></div>
              </div>
            </div>
          </Link>
        </div>

        <div className="w-72 bg-white shadow-md rounded-xl duration-500 hover:scale-105 hover:shadow-xl">
          <Link scroll={false} href="/stagging/checkout?theme=Black%20Rose">
            <img src="https://api.our-wedding.link/uploads/7783a1d0-f32c-11ee-9c9e-ebdb25c4c02a.jpg"
              alt="Product" className="h-80 w-72 object-cover rounded-t-xl" />
            <div className="px-4 py-3 w-72">
              <span className="text-gray-400 mr-3 uppercase text-xs">Premium</span>
              <p className="text-lg font-bold text-black truncate block capitalize">Black Rose</p>
              <div className="flex items-center">
                <p className="text-lg font-semibold text-black cursor-auto my-3">Rp 70.000</p>
                <del>
                  
                </del>
                <div className="ml-auto"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"
                  fill="currentColor" className="bi bi-bag-plus" viewBox="0 0 16 16">
                  <path fill-rule="evenodd"
                    d="M8 7.5a.5.5 0 0 1 .5.5v1.5H10a.5.5 0 0 1 0 1H8.5V12a.5.5 0 0 1-1 0v-1.5H6a.5.5 0 0 1 0-1h1.5V8a.5.5 0 0 1 .5-.5z" />
                  <path
                    d="M8 1a2.5 2.5 0 0 1 2.5 2.5V4h-5v-.5A2.5 2.5 0 0 1 8 1zm3.5 3v-.5a3.5 3.5 0 1 0-7 0V4H1v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V4h-3.5zM2 5h12v9a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V5z" />
                </svg></div>
              </div>
            </div>
          </Link>
        </div>

        <div className="w-72 bg-white shadow-md rounded-xl duration-500 hover:scale-105 hover:shadow-xl">
          <Link scroll={false} href="/stagging/checkout?theme=Lavender">
            <img src="https://api.our-wedding.link/uploads/d9ec83f0-f39b-11ed-b658-c7cadb77c24a.jpeg"
              alt="Product" className="h-80 w-72 object-cover rounded-t-xl" />
            <div className="px-4 py-3 w-72">
              <span className="text-gray-400 mr-3 uppercase text-xs">Luxury</span>
              <p className="text-lg font-bold text-black truncate block capitalize">Lavender</p>
              <div className="flex items-center">
                <p className="text-lg font-semibold text-black cursor-auto my-3">Rp 70.000</p>
                <del>
                  
                </del>
                <div className="ml-auto"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"
                  fill="currentColor" className="bi bi-bag-plus" viewBox="0 0 16 16">
                  <path fill-rule="evenodd"
                    d="M8 7.5a.5.5 0 0 1 .5.5v1.5H10a.5.5 0 0 1 0 1H8.5V12a.5.5 0 0 1-1 0v-1.5H6a.5.5 0 0 1 0-1h1.5V8a.5.5 0 0 1 .5-.5z" />
                  <path
                    d="M8 1a2.5 2.5 0 0 1 2.5 2.5V4h-5v-.5A2.5 2.5 0 0 1 8 1zm3.5 3v-.5a3.5 3.5 0 1 0-7 0V4H1v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V4h-3.5zM2 5h12v9a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V5z" />
                </svg></div>
              </div>
            </div>
          </Link>
        </div>

        <div className="w-72 bg-white shadow-md rounded-xl duration-500 hover:scale-105 hover:shadow-xl">
          <Link scroll={false} href="/stagging/checkout?theme=Dandelion">
            <img src="https://api.our-wedding.link/uploads/83c56710-0e8b-11ef-b751-37674022e818.jpg"
              alt="Product" className="h-80 w-72 object-cover rounded-t-xl" />
            <div className="px-4 py-3 w-72">
              <span className="text-gray-400 mr-3 uppercase text-xs">Simple</span>
              <p className="text-lg font-bold text-black truncate block capitalize">Dandelion</p>
              <div className="flex items-center">
                <p className="text-lg font-semibold text-black cursor-auto my-3">Rp 70.000</p>
                <del>
                  
                </del>
                <div className="ml-auto"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"
                  fill="currentColor" className="bi bi-bag-plus" viewBox="0 0 16 16">
                  <path fill-rule="evenodd"
                    d="M8 7.5a.5.5 0 0 1 .5.5v1.5H10a.5.5 0 0 1 0 1H8.5V12a.5.5 0 0 1-1 0v-1.5H6a.5.5 0 0 1 0-1h1.5V8a.5.5 0 0 1 .5-.5z" />
                  <path
                    d="M8 1a2.5 2.5 0 0 1 2.5 2.5V4h-5v-.5A2.5 2.5 0 0 1 8 1zm3.5 3v-.5a3.5 3.5 0 1 0-7 0V4H1v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V4h-3.5zM2 5h12v9a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V5z" />
                </svg></div>
              </div>
            </div>
          </Link>
        </div>

        <div className="w-72 bg-white shadow-md rounded-xl duration-500 hover:scale-105 hover:shadow-xl">
          <Link scroll={false} href="/stagging/checkout?theme=Red%20Cherry">
            <img src="https://api.our-wedding.link/uploads/f3aeaff0-44e7-11ee-afff-fbb406ac45aa.jpg"
              alt="Product" className="h-80 w-72 object-cover rounded-t-xl" />
            <div className="px-4 py-3 w-72">
              <span className="text-gray-400 mr-3 uppercase text-xs">Simple</span>
              <p className="text-lg font-bold text-black truncate block capitalize">Red Cherry</p>
              <div className="flex items-center">
                <p className="text-lg font-semibold text-black cursor-auto my-3">Rp 70.000</p>
                <del>
                  
                </del>
                <div className="ml-auto"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"
                  fill="currentColor" className="bi bi-bag-plus" viewBox="0 0 16 16">
                  <path fill-rule="evenodd"
                    d="M8 7.5a.5.5 0 0 1 .5.5v1.5H10a.5.5 0 0 1 0 1H8.5V12a.5.5 0 0 1-1 0v-1.5H6a.5.5 0 0 1 0-1h1.5V8a.5.5 0 0 1 .5-.5z" />
                  <path
                    d="M8 1a2.5 2.5 0 0 1 2.5 2.5V4h-5v-.5A2.5 2.5 0 0 1 8 1zm3.5 3v-.5a3.5 3.5 0 1 0-7 0V4H1v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V4h-3.5zM2 5h12v9a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V5z" />
                </svg></div>
              </div>
            </div>
          </Link>
        </div>

        <div className="w-72 bg-white shadow-md rounded-xl duration-500 hover:scale-105 hover:shadow-xl">
          <Link scroll={false} href="/stagging/checkout?theme=Traditional">
            <img src="https://api.our-wedding.link/uploads/5a4b3c80-306e-11ee-8003-3b0d218bc3c4.jpg"
              alt="Product" className="h-80 w-72 object-cover rounded-t-xl" />
            <div className="px-4 py-3 w-72">
              <span className="text-gray-400 mr-3 uppercase text-xs">Luxury</span>
              <p className="text-lg font-bold text-black truncate block capitalize">Traditional</p>
              <div className="flex items-center">
                <p className="text-lg font-semibold text-black cursor-auto my-3">Rp 70.000</p>
                <del>
                  
                </del>
                <div className="ml-auto"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"
                  fill="currentColor" className="bi bi-bag-plus" viewBox="0 0 16 16">
                  <path fill-rule="evenodd"
                    d="M8 7.5a.5.5 0 0 1 .5.5v1.5H10a.5.5 0 0 1 0 1H8.5V12a.5.5 0 0 1-1 0v-1.5H6a.5.5 0 0 1 0-1h1.5V8a.5.5 0 0 1 .5-.5z" />
                  <path
                    d="M8 1a2.5 2.5 0 0 1 2.5 2.5V4h-5v-.5A2.5 2.5 0 0 1 8 1zm3.5 3v-.5a3.5 3.5 0 1 0-7 0V4H1v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V4h-3.5zM2 5h12v9a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V5z" />
                </svg></div>
              </div>
            </div>
          </Link>
        </div>

      </section>
    </div>
  );
}