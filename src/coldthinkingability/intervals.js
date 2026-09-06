// setTimeout and setIntervals
// setTimeout - execute once after a specific delay
// let delay = 1000;
// setTimeout(() => {}, delay);

// function sayHello() {
//   console.log("hey");
// }

// setTimeout(sayHello, 2000);

// const timerId = setTimeout(() => {
//   console.log("bye");
//   console.log("hey");
// }, 1000);

// console.log(timerId);

// execution of intervals depend upon the delay more the delay lately it executes and less the delay faster it will execute macrotask queue me ye after delay hi jaate hai saale

// print 1 after 1 sec and 2 after 2 second

function printDigit() {
  // same refrence ko todna pdega
  for (var i = 1; i <= 10; i++) {
    let refrenceBrake = (i) => {
      setTimeout(() => {
        console.log(i);
      }, i * 1000);
    };
    refrenceBrake(i);
  }
}

printDigit();
