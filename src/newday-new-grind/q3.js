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
