// closures is a phenomeon in which a function remembers its outer scope even after being executed outside of it

// . Code likho: ek function once(fn) banao jo fn ko sirf pehli baar chalaye. Uske baad har call pe pehli baar wala result hi return kare.

// js
// const init = once(() => {
//   console.log("init chala");
//   return 42;
// });

// init(); // "init chala" print hoga, 42 return hoga
// init(); // kuch print nahi hoga, 42 return hoga

// answer

// function once(fn) {
//   let result;
//   let called = false;

//   if (!called) {
//     called = true;
//     return (result = fn.apply(this, args));
//   } else return result;
// }

// once();

function once(fn) {
  let result;
  let called = false;

  return function (...args) {
    if (!called) {
      called = true;
      result = fn.apply(this, args);
    }
    return result;
  };
}
