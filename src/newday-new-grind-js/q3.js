// promise.race
// returns a promise but whoever gets first

function promiseRace(promiseArr) {
  return new Promise((resolve, reject) => {
    if (promiseArr.length === 0) {
      resolve();
    }

    promiseArr.forEach((p) => {
      Promise.resolve(p)
        .then((val) => {
          resolve(val);
        })
        .catch((err) => reject(err));
    });
  });
}

// promise.any means it takes iterables of a promise and returns a promise which gives first promise which resolves if every promise fail than aggregator error

// function promiseAny(promiseArr) {
//   let completed = 0;

//   return new Promise((resolve, reject) => {
//     promiseArr.forEach((p) => {
//       if (Promise.reject(p)) {
//         completed++;

//         if (completed === promiseArr.length) {
//           return "Aggreate Error";
//         }
//       } else {
//         Promise.resolve(p).then((val) => {
//           resolve(val);
//           return;
//         });
//       }
//     });
//   });
// }

function promiseAny(promiseArr) {
  return new Promise((resolve, reject) => {
    let completed = 0;
    let errors = [];

    if (promiseArr.length === 0) {
      throw new Error("Aggregate Error");
    }
    promiseArr.forEach((p, index) => {
      Promise.resolve(p)
        .then((val) => {
          resolve(val);
        })
        .catch((err) => {
          errors[index] = err;
          completed++;

          if (completed === promiseArr.length) {
            throw new Error("Aggregate error");
          }
        });
    });
  });
}
