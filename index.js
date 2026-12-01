const PI = 3.141526;

function sayHellow() {
  return "Hellow";
}

function someNumber() {
  return 392;
}

function theDefault() {
  return "some default function";
}

//named export
export { sayHellow, PI, someNumber };
//default export
export default theDefault;
