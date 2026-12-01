import { describe, it, expect } from "vitest";
import { add } from "./math.js";

describe("add", function () {
  it("add 1 + 2 to equal 3", function () {
    expect(add(1, 2)).toEqual(3);
  });
  it("add 2 + 102 to equal 104", function () {
    expect(add(2, 102)).toEqual(104);
  });
  it("handle 0: 0+1 = 1", function () {
    expect(add(0, 1)).toEqual(1);
  });
  it("handle negative numbers: -1 + -1 = -2", function () {
    expect(add(-1, -1)).toEqual(-2);
  });
  it("handle decimals: 1 + .5 = 1.5", function () {
    expect(add(1, 0.5)).toBeCloseTo(1.5);
  });
});

describe.only("type testing for add", function () {
  it("return NaN if num1 is not a number", function () {
    expect(add("happy thanksgiving", 2)).toBeNaN();
  });
  it("return NaN if num2 is not a number", function () {
    expect(add(1, "happy holidays")).toBeNaN();
  });
  it("return a number", function () {
    expect(add(1, 2)).toBeTypeOf("number");
  });
});
