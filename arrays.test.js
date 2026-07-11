const {
  getFirstElement,
  addGreeting,
  removeLastItem,
  doubleNumbers,
  filterLongWords,
} = require("./arrays");

describe("Function 1: getFirstElement", () => {
  test("returns the first element of a numbers array", () => {
    expect(getFirstElement([10, 20, 30])).toBe(10);
  });

  test("returns undefined when the array is empty", () => {
    expect(getFirstElement([])).toBeUndefined();
  });
});

describe("Function 2: addGreeting", () => {
  test("adds the greeting string to the end of the array", () => {
    expect(addGreeting(["hello"], "hi")).toEqual(["hello", "hi"]);
  });

  test("works when starting from an empty array", () => {
    expect(addGreeting([], "hi")).toEqual(["hi"]);
  });
});

describe("Function 3: removeLastItem", () => {
  test("returns the last item that was removed from the array", () => {
    expect(removeLastItem([1, 2, 3])).toBe(3);
  });

  test("shortens the original array by one item", () => {
    const arr = [1, 2, 3];
    removeLastItem(arr);
    expect(arr).toEqual([1, 2]);
  });

  test("returns undefined when removing from an empty array", () => {
    expect(removeLastItem([])).toBeUndefined();
  });
});

describe("Function 4: doubleNumbers", () => {
  test("returns a new array where every number is doubled", () => {
    expect(doubleNumbers([1, 2, 3])).toEqual([2, 4, 6]);
  });

  test("returns an empty array when given an empty array", () => {
    expect(doubleNumbers([])).toEqual([]);
  });

  test("does not change the original array", () => {
    const numbers = [1, 2, 3];
    doubleNumbers(numbers);
    expect(numbers).toEqual([1, 2, 3]);
  });
});

describe("Function 5: filterLongWords", () => {
  test("keeps only the words that have more than 3 characters", () => {
    expect(filterLongWords(["cat", "house", "sun", "table"])).toEqual([
      "house",
      "table",
    ]);
  });

  test("returns an empty array when no word is longer than 3 characters", () => {
    expect(filterLongWords(["cat", "sun", "no"])).toEqual([]);
  });

  test("returns an empty array when given an empty array", () => {
    expect(filterLongWords([])).toEqual([]);
  });
});
