export default function Header({ title }) {
  return (
    <div className="mb-8">
      <h1 className="text-4xl font-extrabold tracking-tight text-white drop-shadow">
        {title}
      </h1>
      <div className="h-[3px] w-20 mt-2 bg-gradient-to-r from-orange-400 to-transparent rounded-full"></div>
    </div>
  );
}
