import { Heart, Search, CircleUser, ShoppingCart } from "lucide-react";

const Navbar = () => {
  return (
    <div className="relative flex items-center px-6 py-4 bg-white shadow-md">
      
      {/* CENTER BRAND */}
      <h1 className="absolute left-1/2 -translate-x-1/2
  text-3xl font-medium
  uppercase tracking-[0.35em]
  font-[Playfair_Display]
  text-gray-900">
        ANIK DESIGN
      </h1>

      {/* RIGHT ICONS */}
      <div className="ml-auto flex items-center gap-6">
        <Search className="text-red-500 cursor-pointer hover:scale-110 transition" />
        <Heart className="text-red-500 cursor-pointer hover:scale-110 transition" />
        <CircleUser className="text-red-500 cursor-pointer hover:scale-110 transition" />
        <ShoppingCart className="text-red-500 cursor-pointer hover:scale-110 transition" />
      </div>
      

    </div>
  );
};

export default Navbar;
