const {
  getFirstUser,
  getSecondUserName,
  getAllNames,
  getOnlineUsers,
  findUserById,
} = require("./synthesis");

describe("Function 1: getFirstUser", () => {
  test("returns the first user object from the array", () => {
    const users = [{ name: "Ana" }, { name: "Gio" }];
    expect(getFirstUser(users)).toEqual({ name: "Ana" });
  });

  test("returns undefined when the users array is empty", () => {
    expect(getFirstUser([])).toBeUndefined();
  });
});

describe("Function 2: getSecondUserName", () => {
  test("returns the name of the second user in the array", () => {
    const users = [{ name: "Ana" }, { name: "Gio" }];
    expect(getSecondUserName(users)).toBe("Gio");
  });

  test("returns undefined when the second user has no name property", () => {
    const users = [{ name: "Ana" }, { age: 20 }];
    expect(getSecondUserName(users)).toBeUndefined();
  });
});

describe("Function 3: getAllNames", () => {
  test("returns a flat array containing only the user names", () => {
    const users = [{ name: "Ana" }, { name: "Gio" }, { name: "Luka" }];
    expect(getAllNames(users)).toEqual(["Ana", "Gio", "Luka"]);
  });

  test("returns an empty array when there are no users", () => {
    expect(getAllNames([])).toEqual([]);
  });
});

describe("Function 4: getOnlineUsers", () => {
  test("returns only the users whose isOnline property is true", () => {
    const users = [
      { name: "Ana", isOnline: true },
      { name: "Gio", isOnline: false },
      { name: "Luka", isOnline: true },
    ];
    expect(getOnlineUsers(users)).toEqual([
      { name: "Ana", isOnline: true },
      { name: "Luka", isOnline: true },
    ]);
  });

  test("returns an empty array when nobody is online", () => {
    const users = [{ name: "Gio", isOnline: false }];
    expect(getOnlineUsers(users)).toEqual([]);
  });

  test("returns an empty array when the users array is empty", () => {
    expect(getOnlineUsers([])).toEqual([]);
  });
});

describe("Function 5: findUserById", () => {
  test("returns the exact user object that matches the given id", () => {
    const users = [
      { id: "a1", name: "Ana" },
      { id: "b2", name: "Gio" },
    ];
    expect(findUserById(users, "b2")).toEqual({ id: "b2", name: "Gio" });
  });

  test("returns null when no user matches the given id", () => {
    const users = [{ id: "a1", name: "Ana" }];
    expect(findUserById(users, "z9")).toBeNull();
  });

  test("returns null when searching in an empty array", () => {
    expect(findUserById([], "a1")).toBeNull();
  });
});
