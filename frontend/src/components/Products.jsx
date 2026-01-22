const products = [
    {
      id: 1,
      name: 'Embroidered Cushion Cover',
      href: '#',
      imageSrc:
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
      imageAlt: 'Handcrafted embroidered cushion cover.',
      price: '₹1,299',
      category: 'Cushion Covers',
    },
    {
      id: 2,
      name: 'Luxury Embroidered Curtains',
      href: '#',
      imageSrc:
        'https://images.unsplash.com/photo-1615874959474-d609969a20ed?auto=format&fit=crop&w=800&q=80',
      imageAlt: 'Elegant embroidered curtains.',
      price: '₹4,999',
      category: 'Curtains',
    },
    {
      id: 3,
      name: 'Handcrafted Embroidered Quilt',
      href: '#',
      imageSrc:
        'https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=800&q=80',
      imageAlt: 'Traditional embroidered quilt.',
      price: '₹6,499',
      category: 'Quilts',
    },
    {
      id: 4,
      name: 'Embroidered Cushion Cover',
      href: '#',
      imageSrc:
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
      imageAlt: 'Handcrafted embroidered cushion cover.',
      price: '₹1,299',
      category: 'Cushion Covers',
    },
  ];
  
  export default function Products() {
    return (
      <div className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-24">
  
          {/* SECTION TITLE */}
          <h2
            className="
              font-[Playfair_Display]
              text-3xl sm:text-4xl
              uppercase tracking-[0.25em]
              text-gray-900
            "
          >
            Customers Also Purchased
          </h2>
  
          {/* PRODUCT GRID */}
          <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
              <div key={product.id} className="group relative">
  
                {/* IMAGE */}
                <div className="overflow-hidden rounded-md bg-gray-100">
                  <img
                    src={product.imageSrc}
                    alt={product.imageAlt}
                    className="
                      h-80 w-full object-cover
                      transition-transform duration-500
                      group-hover:scale-105
                    "
                  />
                </div>
  
                {/* TEXT */}
                <div className="mt-4 flex justify-between items-start">
                  <div>
                    <h3
                      className="
                        font-[Playfair_Display]
                        text-sm uppercase
                        tracking-widest
                        text-gray-800
                      "
                    >
                      <a href={product.href}>{product.name}</a>
                    </h3>
                    <p
                      className="
                        mt-1 text-xs uppercase tracking-[0.2em]
                        text-gray-500
                        font-[Playfair_Display]
                      "
                    >
                      {product.category}
                    </p>
                  </div>
  
                  <p
                    className="
                      font-[Playfair_Display]
                      text-sm font-medium
                      text-gray-900
                    "
                  >
                    {product.price}
                  </p>
                </div>
              </div>
            ))}
          </div>
  
        </div>
      </div>
    );
  }
  