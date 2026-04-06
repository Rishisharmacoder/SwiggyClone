export default function FoodCard({ foodData }) {
  return (
    <a href={foodData?.action?.link} className="w-40 block">
      <img
        className="w-40 h-40 object-cover"
        src={
          "https://media-assets.swiggy.com/swiggy/image/upload/" +
          foodData?.imageId
        }
        alt={foodData?.accessibility?.altText}
      />
    </a>
  );
}