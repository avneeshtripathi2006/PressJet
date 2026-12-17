function FeatureCard({ image, alt, title, text }) {
  return (
    <div className="flex flex-col items-center gap-3 max-w-100 text-center">
      <div className="bg-blue-50 rounded-full w-fit p-4">
        <img src={image} alt={alt} className="w-25 h-25" />
      </div>
      <h3 className="font-semibold">{title}</h3>
      <p className="text-gray-500">{text}</p>
    </div>
  );
}
export default FeatureCard;
