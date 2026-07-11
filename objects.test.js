const {
  getProperty,
  addProperty,
  removeProperty,
  hasProperty,
  updateStatusIfMinor,
} = require("./objects");

describe("Function 1: getProperty", () => {
  test("returns the name property of the given person object", () => {
    expect(getProperty({ name: "Giorgi", age: 25 })).toBe("Giorgi");
  });

  test("returns undefined when the object has no name property", () => {
    expect(getProperty({ age: 25 })).toBeUndefined();
  });
});

describe("Function 2: addProperty", () => {
  test("adds a city property with the value 'თბილისი' to the object", () => {
    const result = addProperty({ name: "Nino" });
    expect(result.city).toBe("თბილისი");
  });

  test("keeps the original properties after adding the new one", () => {
    const result = addProperty({ name: "Nino" });
    expect(result.name).toBe("Nino");
  });
});

describe("Function 3: removeProperty", () => {
  test("removes the age property from the object", () => {
    const result = removeProperty({ name: "Luka", age: 30 });
    expect(result.age).toBeUndefined();
  });

  test("keeps the other properties untouched after deleting age", () => {
    const result = removeProperty({ name: "Luka", age: 30 });
    expect(result.name).toBe("Luka");
  });

  test("still returns the object even if it never had an age property", () => {
    const result = removeProperty({ name: "Luka" });
    expect(result).toEqual({ name: "Luka" });
  });
});

describe("Function 4: hasProperty", () => {
  test("returns true when the object has the requested property", () => {
    expect(hasProperty({ name: "Ana" }, "name")).toBe(true);
  });

  test("returns false when the object does not have the requested property", () => {
    expect(hasProperty({ name: "Ana" }, "age")).toBe(false);
  });

  test("returns false when checking any property on an empty object", () => {
    expect(hasProperty({}, "name")).toBe(false);
  });
});

describe("Function 5: updateStatusIfMinor", () => {
  test("sets status to 'minor' when age is below 18", () => {
    const result = updateStatusIfMinor({ name: "Dato", age: 15 });
    expect(result.status).toBe("minor");
  });

  test("sets status to 'adult' when age is 18 or older", () => {
    const result = updateStatusIfMinor({ name: "Maia", age: 30 });
    expect(result.status).toBe("adult");
  });

  test("sets status to 'adult' when age is exactly 18", () => {
    const result = updateStatusIfMinor({ name: "Saba", age: 18 });
    expect(result.status).toBe("adult");
  });
});
