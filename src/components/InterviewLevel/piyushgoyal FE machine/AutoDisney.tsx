import React, { useEffect, useState } from "react";

type Product = {
  id: number;
  title: string;
};

const AutoDisney = () => {
  const [productsData, setProductsData] = useState<Product[]>([]);
  const [inputVal, setInputVal] = useState("");
  const [debouncedVal, setDebouncedVal] = useState("");

  useEffect(() => {
    const timerId = setTimeout(() => {
      setDebouncedVal(inputVal);
    }, 300);

    return () => {
      clearTimeout(timerId);
    };
  }, [inputVal]);

  useEffect(() => {
    if (!debouncedVal.trim()) {
      setProductsData([]);
      return;
    }

    async function fetchData() {
      const res = await fetch(
        `https://dummyjson.com/products/search?q=${encodeURIComponent(
          debouncedVal
        )}`
      );

      const data = await res.json();
      setProductsData(data.products);
    }

    fetchData();
  }, [debouncedVal]);

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-5">
      <input
        value={inputVal}
        onChange={(event) => setInputVal(event.target.value)}
        style={{ border: "2px solid black" }}
      />

      <div className="flex flex-col gap-4 overflow-scroll">
        {productsData.map((item) => (
          <div key={item.id}>{item.title}</div>
        ))}
      </div>
    </div>
  );
};

export default AutoDisney;
