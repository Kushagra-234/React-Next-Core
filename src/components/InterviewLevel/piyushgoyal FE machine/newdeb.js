function debounce(fn, delay) {
  let timerId;
  let result;

  function debCur(...args) {
    clearTimeout(timerId);
    timerId = setTimeout(() => {
      result = fn.apply(this, args);
    }, delay);
  }

  return result;
}

// promise based debounce
// a promise is a js object which represents the state of  eventual completion of a asynchornous task
// 3 states pending,fulfilled,rejected

// Promise.all;;
// tskes array of promsies and returns resolved results it failes even if one failes

Promise.myAll = function (promises) {
  return new Promise((resolve, reject) => {
    let results = [];
    let completed = 0;
    if (promises.length === 0) {
      resolve([]);
    }

    promises.forEach((promise, index) => {
      Promise.resolve(promise)
        .then((val) => {
          results[index] = val;

          if (results.length === promises.length) {
            resolve(results);
          }
        })
        .catch((err) => {
          reject(err);
        });
    });
  });
};

const arr = [1, 2, 3, 4];
const newArr = arr.map((val) => {
  return val * 2;
});

Array.prototype.myMap = function (cb) {
  let results = [];

  for (let i = 0; i < this.length; i++) {
    results.push(cb(this, i, sthis[i]));
  }

  return results;
};

// function throttle implementation after fixed interval of time no matter what

function throttle(fn, delay) {
  let isThrottle = true;

  return function (...args) {
    if (!isThrottle) return;

    fn.apply(this, args);

    isThrottle = false;

    setTimeout(() => {
      isThrottle = true;
    }, delay);
  };
}

let arr1 = [1, 2, 3, 4];

arr1.reduce((acc, cur) => {
  return acc + cur;
});

Array.prototype.myReduce = function (initialVal, cb) {
  let acc = initialVal !== undefined ? initialVal : this[0];
  let starT = initialVal !== undefined ? 0 : 1;

  for (let i = starT; i < this.length; i++) {
    acc = cb(acc, this[i], i, this);
  }

  return acc;
};

function add(a, b, c) {
  return a + b + c;
}
 
function curry(a) {
  return function (b) {
    return function (c) {
      return a + b + c;
    };
  };
}

function curry(func) {
  return function curried(...args) {
    if (args.length >= func.length) {
      func.apply(this, args);
    } else
      return function (...next) {
        return curried.apply(this, [...args, ...next]);
      };
  };
}
