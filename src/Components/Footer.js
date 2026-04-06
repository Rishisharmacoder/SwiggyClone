export default function Footer() {
  return (
    <footer className="mt-20">

      {/* 🔶 App Download Banner */}
      <div className="w-full">
        <img
          className="w-full"
          src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/m/seo/App_download_banner.png"
          alt="App Download Banner"
        />
      </div>

      {/* 🔶 App Store Buttons */}
      <div className="bg-black py-10">
        <div className="w-[80%] mx-auto flex justify-center gap-10">
          
          <img
            className="cursor-pointer"
            src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_200,h_65/icon-AppStore_lg30tv"
            alt="App Store"
          />

          <img
            className="cursor-pointer"
            src="http://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_200,h_65/icon-GooglePlay_1_zixjxl"
            alt="Google Play"
          />

        </div>
      </div>

      {/* 🔶 Bottom Footer */}
      <div className="bg-[#f7f7f7] py-14">
        <div className="w-[80%] mx-auto grid grid-cols-4 text-gray-600">

          <div>
            <h4 className="font-bold mb-3">Company</h4>
            <p>About</p>
            <p>Careers</p>
            <p>Team</p>
          </div>

          <div>
            <h4 className="font-bold mb-3">Contact</h4>
            <p>Help & Support</p>
            <p>Partner with us</p>
            <p>Ride with us</p>
          </div>

          <div>
            <h4 className="font-bold mb-3">Legal</h4>
            <p>Terms & Conditions</p>
            <p>Privacy Policy</p>
          </div>

          <div>
            <h4 className="font-bold mb-3">We deliver to</h4>
            <p>Bangalore</p>
            <p>Delhi</p>
            <p>Mumbai</p>
            <p>Pune</p>
          </div>

        </div>
      </div>

    </footer>
  );
}
