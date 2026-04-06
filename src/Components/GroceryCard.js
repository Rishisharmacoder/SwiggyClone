export default function GroceryCard({ GroceryData }) {
  return (
    <a
      href={GroceryData?.action?.link}
      className="min-w-[160px] block"
    >
      <img
        className="w-40 h-40 object-cover"
        src={
          "https://media-assets.swiggy.com/swiggy/image/upload/" +
          GroceryData?.imageId
        }
        alt={GroceryData?.accessibility?.altText}
      />
      <h2 className="mt-2 text-center text-sm font-medium">
        {GroceryData?.action?.text}
      </h2>
    </a>
  );
}