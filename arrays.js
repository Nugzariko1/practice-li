/**
 * ფუნქცია 1: getFirstElement
 *
 * დაწერე ფუნქცია, რომელიც იღებს მასივს `arr` და აბრუნებს
 * მის პირველ ელემენტს.
 *
 * მაგალითი:
 *   getFirstElement([10, 20, 30]) // უნდა დააბრუნოს 10
 *
 * @param {Array} arr - ნებისმიერი მასივი.
 * @returns {*} მასივის პირველი ელემენტი.
 */
const getFirstElement = (arr) => {
  return undefined;
};

/**
 * ფუნქცია 2: addGreeting
 *
 * დაწერე ფუნქცია, რომელიც იღებს მასივს `arr` და ტექსტს `greeting`.
 * დაამატე `greeting` მასივის ბოლოში `push` მეთოდით და
 * დააბრუნე იგივე მასივი.
 *
 * მაგალითი:
 *   addGreeting(["გამარჯობა"], "სალამი") // უნდა დააბრუნოს ["გამარჯობა", "სალამი"]
 *
 * @param {Array} arr - ტექსტების მასივი.
 * @param {string} greeting - ტექსტი, რომელიც ბოლოში უნდა დაემატოს.
 * @returns {Array} იგივე მასივი, დამატებული ელემენტით.
 */
const addGreeting = (arr, greeting) => {
  return undefined;
};

/**
 * ფუნქცია 3: removeLastItem
 *
 * დაწერე ფუნქცია, რომელიც იღებს მასივს `arr`, შლის მის ბოლო
 * ელემენტს `pop` მეთოდით და აბრუნებს სწორედ ამ წაშლილ ელემენტს.
 *
 * მაგალითი:
 *   removeLastItem([1, 2, 3]) // უნდა დააბრუნოს 3, მასივი დარჩება [1, 2]
 *
 * @param {Array} arr - ნებისმიერი მასივი.
 * @returns {*} მასივიდან წაშლილი ბოლო ელემენტი.
 */
const removeLastItem = (arr) => {
  return undefined;
};

/**
 * ფუნქცია 4: doubleNumbers
 *
 * დაწერე ფუნქცია, რომელიც იღებს რიცხვების მასივს `numbers` და
 * აბრუნებს ახალ მასივს, სადაც ყველა რიცხვი გამრავლებულია 2-ზე.
 * თავდაპირველი მასივი არ უნდა შეიცვალოს.
 *
 * მინიშნება: შექმენი ცარიელი მასივი, გაიარე ციკლით და დაამატე
 * გაორმაგებული რიცხვები.
 *
 * მაგალითი:
 *   doubleNumbers([1, 2, 3]) // უნდა დააბრუნოს [2, 4, 6]
 *
 * @param {number[]} numbers - რიცხვების მასივი.
 * @returns {number[]} ახალი მასივი გაორმაგებული რიცხვებით.
 */
const doubleNumbers = (numbers) => {
  return [];
};

/**
 * ფუნქცია 5: filterLongWords
 *
 * დაწერე ფუნქცია, რომელიც იღებს ტექსტების მასივს `words` და
 * აბრუნებს ახალ მასივს, რომელშიც მხოლოდ ის სიტყვებია, რომელთა
 * სიგრძე 3 ასოზე მეტია.
 *
 * მინიშნება: გამოიყენე ციკლი და `if` პირობა `word.length > 3`.
 *
 * მაგალითი:
 *   filterLongWords(["cat", "house", "sun", "table"]) // უნდა დააბრუნოს ["house", "table"]
 *
 * @param {string[]} words - ტექსტების მასივი.
 * @returns {string[]} ახალი მასივი მხოლოდ გრძელი (3-ზე მეტი ასოიანი) სიტყვებით.
 */
const filterLongWords = (words) => {
  return [];
};

module.exports = {
  getFirstElement,
  addGreeting,
  removeLastItem,
  doubleNumbers,
  filterLongWords,
};
