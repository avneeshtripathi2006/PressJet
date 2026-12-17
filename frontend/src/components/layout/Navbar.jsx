function Navbar() {
  return (
    <div className="py-3.5 px-4 m-4 shadow-md rounded-2xl flex justify-between items-center">
      <div className="text-3xl font-semibold text-blue-800 h-fit w-fit">
        PressJet
      </div>
      <div className="flex items-center gap-2 sm:gap-3">
        <button className="border-2 border-blue-800 rounded-xl px-3 py-1 cursor-pointer">
          Log In
        </button>
        <button className="border-2 border-blue-800 bg-blue-900 rounded-xl px-3 py-1 text-white cursor-pointer">
          Get Started
        </button>
      </div>
    </div>
  );
}

export default Navbar;
