// TODO: Create a function that validates user input
function validateInput(firstName, lastName){
  if(typeof firstName !== "string" || !firstName.trim()) {
    return {isValid: false, error: 'Invalid input'}
  }
  if(typeof lastName !== "string" || !lastName.trim() ){
    return {isValid: false, error: 'Invalid input'}
  }
  return {isValid: true, error: null}
}

// TODO: Create a function that demonstrates multiple error types
function takeOrder(item, amount) {
  if (typeof item !== "string") {
    throw new TypeError("Item name must be a string.");
  }
  if (typeof amount !== "number" || amount <= 0 || amount > 50) {
    throw new RangeError("Amount must be between 1 and 50.");
  }
  if (item.trim() === "") {
    throw new Error("Item name cannot be blank.");
  }
  return `Order confirmed: ${amount}x ${item}`;
}
console.log(takeOrder("Pizza", 2));

// TODO: Create a collection of helper functions for string manipulation
const stringManipulators = {
  capitalize: (str) => {
    if (typeof str !== "string" || !str) return "";
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase()
  },

  truncate: (str, maxLength) => {
    if (typeof str !== "string") return "";
    return str.length > maxLength ? str.slice(0, maxLength) + "..." : str;
  },

  toSlug: (str) => {
    if (typeof str !== "string") return "";
    return str.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-")
  }
};

// TODO: Create helper functions for array operations
const arrayManipulators = {
  removeDuplicates(arr) {
    if (!Array.isArray(arr)) return [];
    return [...new Set(arr)];
  },

  sum(arr) {
    if (!Array.isArray(arr)) return 0;
    return arr.reduce((total, num) => (typeof num === "number" ? total + num : total), 0);
  },

  average(arr) {
    if (!Array.isArray(arr) || arr.length === 0) return 0;
    return this.sum(arr) / arr.length;
  },

  shuffle(arr) {
    if (!Array.isArray(arr)) return [];
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }
}

