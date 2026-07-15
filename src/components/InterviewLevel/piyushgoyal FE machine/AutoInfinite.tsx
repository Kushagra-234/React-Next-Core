import React, { useEffect, useState } from "react";

const AutoInfinite = () => {
  const [productsData, setProductsData] = useState<any[]>([]);
  const [curPage, setCurPage] = useState(1);
  const LIMIT = 10;
  const start = 1;
  const end = (curPage - start) * LIMIT;

  useEffect(() => {
    async function fetchData() {
      const res = await fetch(`https://dummyjson.com/products/search?q=q`);

      const data = await res.json();
      setProductsData(data.products);
    }

    fetchData();
  }, []);

  const handleScroll = (e) => {
    const { scrollHeight, clientHeight, scrollTop } = e.target;

    if (scrollTop + clientHeight >= scrollHeight - 50) {
      setCurPage((prev) => prev + 1);
    }
  };

  const data = productsData.slice(0, curPage * LIMIT);

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-5">
      <h3>infinite scroll</h3>
      <div
        onScroll={handleScroll}
        className="flex flex-col  h-[200px] gap-4 overflow-scroll"
      >
        {data.map((item) => (
          <div key={item.id}>{item.title}</div>
        ))}
      </div>
    </div>
  );
};

export default AutoInfinite;
