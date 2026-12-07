// Promise.all(promises).then((val) => {
//   console.log(val);
// });

// function promiseAll(promises) {
//  let result=[]

//   if (promises.length === 0) {
//     resolve([]);
//   }

//   promises.forEach((indivisialPromise)=>{
//     indivisialPromise.then((val)=>{
//         result

//     })

//   })

// }

// Promise.all takes input of promises as arguement and returns a single promise.

const p1 = Promise.resolve("hello");

const p2 = new Promise((resolve, reject) => {
  resolve("hello");
});

const resolvedVal = Promise.all([p1, p2])
  .then((res) => {
    console.log(res);
  })
  .catch((error) => {});

// returns a promise resolvedVal.then((res)=>{
//  clg [hello,hello]
// })

// clg [hello,hello]

// promise.all polyfill

function promiseAllpolyfill(promiseArr) {
  return new Promise((resolve, reject) => {
    let result = [];
    let completed = 0;

    if (promiseArr.length === 0) {
      resolve([]);
    }

    promiseArr.forEach((p, index) => {
      Promise.resolve(p)
        .then((val) => {
          result[index] = val;
          completed++;

          if (completed.length === promiseArr.length) {
            resolve(result);
            return;
          }
        })
        .catch((err) => {
          reject(err);
        });
    });
  });
}
