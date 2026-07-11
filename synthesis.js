/**
 * ფუნქცია 1: getFirstUser
 *
 * დაწერე ფუნქცია, რომელიც იღებს ობიექტების მასივს `users` და
 * აბრუნებს მასივის პირველ ობიექტს.
 *
 * მაგალითი:
 *   getFirstUser([{ name: "ანა" }, { name: "გიო" }]) // უნდა დააბრუნოს { name: "ანა" }
 *
 * @param {object[]} users - მომხმარებლების (ობიექტების) მასივი.
 * @returns {object} მასივის პირველი ობიექტი.
 */
const getFirstUser = (users) => {
  return undefined;
};

/**
 * ფუნქცია 2: getSecondUserName
 *
 * დაწერე ფუნქცია, რომელიც იღებს ობიექტების მასივს `users` და
 * აბრუნებს მეორე ობიექტის `name` თვისების მნიშვნელობას.
 *
 * მინიშნება: მეორე ელემენტის ინდექსია 1.
 *
 * მაგალითი:
 *   getSecondUserName([{ name: "ანა" }, { name: "გიო" }]) // უნდა დააბრუნოს "გიო"
 *
 * @param {object[]} users - მომხმარებლების მასივი, სადაც თითოეულს აქვს `name`.
 * @returns {string} მეორე მომხმარებლის სახელი.
 */
const getSecondUserName = (users) => {
  return undefined;
};

/**
 * ფუნქცია 3: getAllNames
 *
 * დაწერე ფუნქცია, რომელიც იღებს ობიექტების მასივს `users` და
 * აბრუნებს ახალ მასივს, სადაც მხოლოდ მომხმარებლების სახელებია.
 *
 * მინიშნება: შექმენი ცარიელი მასივი, გაიარე ციკლით და დაამატე
 * თითოეული მომხმარებლის `name`.
 *
 * მაგალითი:
 *   getAllNames([{ name: "ანა" }, { name: "გიო" }]) // უნდა დააბრუნოს ["ანა", "გიო"]
 *
 * @param {object[]} users - მომხმარებლების მასივი.
 * @returns {string[]} მხოლოდ სახელების მასივი.
 */
const getAllNames = (users) => {
  return [];
};

/**
 * ფუნქცია 4: getOnlineUsers
 *
 * დაწერე ფუნქცია, რომელიც იღებს ობიექტების მასივს `users` და
 * აბრუნებს ახალ მასივს, სადაც მხოლოდ ის მომხმარებლები არიან,
 * ვისაც `isOnline` თვისება უდრის `true`-ს.
 *
 * მინიშნება: გამოიყენე ციკლი და `if (user.isOnline === true)`.
 *
 * მაგალითი:
 *   getOnlineUsers([
 *     { name: "ანა", isOnline: true },
 *     { name: "გიო", isOnline: false }
 *   ]) // უნდა დააბრუნოს [{ name: "ანა", isOnline: true }]
 *
 * @param {object[]} users - მომხმარებლების მასივი `isOnline` თვისებით.
 * @returns {object[]} მხოლოდ ონლაინ მომხმარებლების მასივი.
 */
const getOnlineUsers = (users) => {
  return [];
};

/**
 * ფუნქცია 5: findUserById
 *
 * დაწერე ფუნქცია, რომელიც იღებს ობიექტების მასივს `users` და ტექსტს `id`.
 * იპოვე და დააბრუნე ის ობიექტი, რომლის `id` თვისება ზუსტად ემთხვევა
 * გადმოცემულ `id`-ს. თუ ასეთი ობიექტი ვერ მოიძებნა, დააბრუნე `null`.
 *
 * მინიშნება: გამოიყენე ციკლი და `if (user.id === id)`.
 *
 * მაგალითი:
 *   findUserById([{ id: "a1", name: "ანა" }], "a1") // უნდა დააბრუნოს { id: "a1", name: "ანა" }
 *   findUserById([{ id: "a1", name: "ანა" }], "b2") // უნდა დააბრუნოს null
 *
 * @param {object[]} users - მომხმარებლების მასივი, თითოეულს აქვს უნიკალური `id`.
 * @param {string} id - საძიებო იდენტიფიკატორი.
 * @returns {object|null} ნაპოვნი ობიექტი ან null.
 */
const findUserById = (users, id) => {
  return null;
};

module.exports = {
  getFirstUser,
  getSecondUserName,
  getAllNames,
  getOnlineUsers,
  findUserById,
};
