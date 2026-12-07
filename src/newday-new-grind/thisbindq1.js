const user = {
  name: "Asha",
  greet() { return this.name; },
  greetArrow: () => this?.name,
  later() { setTimeout(function () { console.log(this?.name); }, 0); },
  laterArrow() { setTimeout(() => console.log(this.name), 0); },
};

const g = user.greet;
console.log(user.greet());
console.log(g());
console.log(user.greetArrow());
user.later();
user.laterArrow();