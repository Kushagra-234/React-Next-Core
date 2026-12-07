import { useEffect } from "react";

useEffect(() => {
  fetch(`/api/search?q=${query}`)
    .then((r) => r.json())
    .then(setResults);
}, [query]);

useEffect(() => {
  fetch(`api/search?q=${query}`)
    .then((r) => r.json())
    .then((r) => setResults(r));
}, [query]);

// deboucne me ham kuch seconds rukke call krte hai specific interval of time ke baad krte hai call ham api ko

useEffect(() => {
  let timerId;
  let abortController = false;

  timerId = setTimeout(() => {
    fetch(`/api/search?q=${query}`)
      .then((r) => r.json())
      .then((r) => {
        if (!abortController) setResults(r);
      });
  }, 300);

  return () => {
    clearTimeout(timerId);
    abortController = true;
  };
}, [query]);
