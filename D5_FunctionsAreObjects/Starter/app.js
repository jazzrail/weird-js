greet();

function greet() {
  console.log("Hello there!");
} // Statement - no value. Stored in memory as function

// anonymousGreet();
// Can't do the above = undefined

anonymousGreet = function () {
  console.log("Hello there. buddy!");
}; // Expression - has a value, and the vaue is a function
// The value is a varibale and it is stored im memory

anonymousGreet();
// Now it will work.

function log(a) {
  a();
}

log(function () {
  console.log("Hi");
});
