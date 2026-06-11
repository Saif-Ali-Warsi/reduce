const users = [10, "Apple", 80, "Orange", 99, 50, "Kiwi", 69];

const result = users.reduce(
  (acc, curr) => {
    if (typeof curr === "string") {
      acc.String.push(curr)
    }

    if (typeof curr === "number") {
      acc.Number.push(curr)
    }

    return acc;
  },
  {
    String: [],
    Number: [],
  },
);

console.log(result);
