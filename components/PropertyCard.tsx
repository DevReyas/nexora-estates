type PropertyCardProps = {
  image: string;
  title: string;
  details: string;
  price: string;
};

export default function PropertyCard({
  image,
  title,
  details,
  price,
}: PropertyCardProps) {
  return (
    <div
  className="
  bg-zinc-900
  rounded-xl
  overflow-hidden
  transform
  hover:scale-105
  hover:-translate-y-2
  transition-all
  duration-500
  shadow-lg
  hover:shadow-yellow-500/20
"
>
      <img
        src={image}
        alt={title}
        className="w-full h-64 object-cover"
      />

      <div className="p-6">
        <h3 className="text-2xl font-bold">{title}</h3>

        <p className="text-gray-400 mt-2">
          {details}
        </p>

        <p className="text-2xl mt-4">
          {price}
        </p>
      </div>
    </div>
  );
}