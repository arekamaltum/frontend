import { motion } from "framer-motion";

const ProductPage = () => {
  return (
    <section className="bg-[#f7f5f2] min-h-screen font-playfair">
      <div className="max-w-7xl mx-auto px-6 py-24 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

        {/* Image Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="relative w-full"
        >
          <img
        src="https://images.unsplash.com/photo-0QmzQZndkOQ?auto=format&fit=crop&w=1200&q=80"
        alt="Black vase with dry grass"
        className="w-[400px] h-[500px] object-cover border"
      />


          {/* Subtle overlay */}
          <div className="absolute inset-0 bg-black/5" />
        </motion.div>

        {/* Content Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: "easeOut", delay: 0.2 }}
          className="space-y-8"
        >
          <div className="space-y-3">
            <p className="text-xs tracking-widest uppercase text-gray-500">
              Cushion Cover
            </p>

            <h1 className="text-4xl tracking-wide text-[#111]">
              Handcrafted Embroidered Cushion
            </h1>

            <div className="w-16 h-[1px] bg-black/30" />
          </div>

          <p className="text-sm leading-loose text-gray-700 max-w-lg">
            Crafted with precision and care, this embroidered cushion cover
            blends timeless artistry with modern sophistication. Designed to
            elevate refined interiors with understated elegance.
          </p>

          <div className="space-y-2 text-sm text-gray-700">
            <p><span className="font-medium">Material:</span> Cotton Blend</p>
            <p><span className="font-medium">Size:</span> 16 × 16 inches</p>
            <p><span className="font-medium">Care:</span> Dry Clean Only</p>
          </div>

          <div className="pt-6 flex gap-6 flex-wrap">
            <button className="px-10 py-3 text-xs tracking-widest uppercase border border-black hover:bg-black hover:text-white transition duration-500">
              Enquire Now
            </button>

            <button className="px-10 py-3 text-xs tracking-widest uppercase text-gray-700 hover:text-black transition">
              View Collection
            </button>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default ProductPage;
