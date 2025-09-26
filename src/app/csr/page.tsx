"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { memo, useEffect, useState } from "react";

export interface Product {
  id: number;
  title: string;
  category: string;
  price: number;
  rating: number;
  thumbnail: string;
}

const Csr = () => {
  const [data, setData] = useState<Product[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch("https://dummyjson.com/products");
      const json = await res.json();
      setData(json.products);
    };
    fetchData();
  }, []);

  const router = useRouter();
  const handleNavigate = (id: string) => {
    router.push(`/csr/${id}`);
  };

  return (
    <div className="container mx-auto px-4 py-8 grid grid-cols-4 gap-6 max-md:grid-cols-3 max-sm:grid-cols-2">
      {data.map((product) => (
        <div
          onClick={() => handleNavigate(String(product.id))}
          key={product.id}
          className="border border-gray-200 rounded-xl shadow-md overflow-hidden hover:shadow-xl transition duration-300 bg-white cursor-pointer"
        >
          <div className="h-48 w-full overflow-hidden">
            <Image
              src={product.thumbnail}
              width={300}
              height={200}
              alt={product.title}
              className="w-full h-full object-contain hover:scale-105 transition-transform duration-300"
            />
          </div>

          <div className="p-4 flex flex-col gap-2">
            <h1 className="text-lg font-semibold text-gray-800 line-clamp-1">
              {product.title}
            </h1>
          </div>
        </div>
      ))}
    </div>
  );
};

export default memo(Csr);
