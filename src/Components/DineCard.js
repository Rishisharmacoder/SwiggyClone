export default function DineCard({ RestData }) {
  const info = RestData?.info;

  return (
    <div className="w-80 flex-none font-sans">
    <a target="_blank" href={RestData?.cta?.link}>
      {/* IMAGE */}
      <div className="relative rounded-xl overflow-hidden">
        <img
          className="w-full h-48 object-cover"
          src={
            "https://media-assets.swiggy.com/swiggy/image/upload/" +
            RestData?.info?.mediaFiles?.[0]?.url
          }
          alt={RestData?.info?.name}
        />

        {/* Gradient */}
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/80 to-transparent"></div>

        {/* Restaurant Name */}
        <p className="absolute bottom-3 left-3 text-white text-lg font-bold z-10">
          {RestData?.info?.name}
        </p>

        {/* Rating */}
        <div className="absolute bottom-3 right-3 bg-white px-2 py-1 rounded-md text-sm font-semibold flex items-center gap-1 z-10">
          ⭐ {RestData?.info?.rating?.value}
        </div>
      </div>

      {/* DETAILS */}
      <div className="mt-3 text-sm text-gray-600">

        <div className="flex justify-between">
          <p>{RestData?.info?.cuisines?.join(", ")}</p>
          <p>{RestData?.info?.costForTwo}</p>
        </div>

        <div className="flex justify-between">
          <p>{RestData?.info?.locationInfo?.formattedAddress}</p>
          <p>{RestData?.info?.locationInfo?.distanceString}</p>
        </div>

        <p className="mt-1 text-[#02060C99] flex items-center gap-1">
          ☑ Table booking
        </p>
      </div>

      {/* OFFER */}
      {RestData?.info?.offerInfoV2?.otherOffers?.offers?.length > 0 && (
      <div className="mt-3 bg-[#1ba672] text-white text-sm font-semibold px-3 py-2 rounded-lg flex justify-between items-center">
          <span>
            💸 {RestData?.info.offerInfoV2.otherOffers.offers[0].header}
          </span>
          <span className="opacity-80">+1 more</span>
        </div>
      )}

      {/* BANK OFFER */}
      <p className="mt-2 text-sm text-[#1ba672] bg-[#c8f9e5]">
        Up to 10% off with bank offers
      </p>
     </a>
    </div>
  );
}