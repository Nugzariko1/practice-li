/**
 * ფუნქცია 1: getProperty
 *
 * დაწერე ფუნქცია, რომელიც იღებს ობიექტს `person` და აბრუნებს
 * მის `name` თვისებას წერტილის ნოტაციით (dot notation).
 *
 * მაგალითი:
 *   getProperty({ name: "გიორგი", age: 25 }) // უნდა დააბრუნოს "გიორგი"
 *
 * @param {object} person - ობიექტი, რომელსაც აქვს `name` თვისება.
 * @returns {string} ობიექტის `name` თვისების მნიშვნელობა.
 */
const getProperty = (person) => {
  return undefined;
};

/**
 * ფუნქცია 2: addProperty
 *
 * დაწერე ფუნქცია, რომელიც იღებს ობიექტს `person` და ამატებს მას
 * ახალ თვისებას სახელით `city`, მნიშვნელობით "თბილისი".
 * ბოლოს დააბრუნე იგივე ობიექტი.
 *
 * მაგალითი:
 *   addProperty({ name: "ნინო" }) // უნდა დააბრუნოს { name: "ნინო", city: "თბილისი" }
 *
 * @param {object} person - ნებისმიერი ობიექტი.
 * @returns {object} იგივე ობიექტი, დამატებული `city` თვისებით.
 */
const addProperty = (person) => {
  return undefined;
};

/**
 * ფუნქცია 3: removeProperty
 *
 * დაწერე ფუნქცია, რომელიც იღებს ობიექტს `person` და შლის მისგან
 * `age` თვისებას `delete` ოპერატორის გამოყენებით.
 * ბოლოს დააბრუნე იგივე ობიექტი.
 *
 * მაგალითი:
 *   removeProperty({ name: "ლუკა", age: 30 }) // უნდა დააბრუნოს { name: "ლუკა" }
 *
 * @param {object} person - ობიექტი, რომელსაც შეიძლება ჰქონდეს `age` თვისება.
 * @returns {object} იგივე ობიექტი, `age` თვისების გარეშე.
 */
const removeProperty = (person) => {
  return undefined;
};

/**
 * ფუნქცია 4: hasProperty
 *
 * დაწერე ფუნქცია, რომელიც იღებს ობიექტს `person` და ტექსტს `key`.
 * ფუნქციამ უნდა შეამოწმოს, აქვს თუ არა ობიექტს ეს თვისება და
 * დააბრუნოს `true` ან `false`.
 *
 * მინიშნება: გამოიყენე `key in person` ან `person.hasOwnProperty(key)`.
 *
 * მაგალითი:
 *   hasProperty({ name: "ანა" }, "name") // უნდა დააბრუნოს true
 *   hasProperty({ name: "ანა" }, "age")  // უნდა დააბრუნოს false
 *
 * @param {object} person - ნებისმიერი ობიექტი.
 * @param {string} key - თვისების სახელი, რომელსაც ვამოწმებთ.
 * @returns {boolean} true თუ თვისება არსებობს, false თუ არ არსებობს.
 */
const hasProperty = (person, key) => {
  return false;
};

/**
 * ფუნქცია 5: updateStatusIfMinor
 *
 * დაწერე ფუნქცია, რომელიც იღებს ობიექტს `person`, რომელსაც აქვს `age` თვისება.
 * თუ `age` არის 18-ზე ნაკლები, ობიექტს დაუმატე `status` თვისება
 * მნიშვნელობით "minor". თუ 18 ან მეტია — მნიშვნელობით "adult".
 * ბოლოს დააბრუნე იგივე ობიექტი.
 *
 * მაგალითი:
 *   updateStatusIfMinor({ name: "დათო", age: 15 }) // status უნდა იყოს "minor"
 *   updateStatusIfMinor({ name: "მაია", age: 30 }) // status უნდა იყოს "adult"
 *
 * @param {object} person - ობიექტი `age` თვისებით.
 * @returns {object} იგივე ობიექტი, დამატებული `status` თვისებით.
 */
const updateStatusIfMinor = (person) => {
  return undefined;
};

module.exports = {
  getProperty,
  addProperty,
  removeProperty,
  hasProperty,
  updateStatusIfMinor,
};
