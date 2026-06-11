# Mixed Data Type Categorizer (Data Grouping via .reduce)

A JavaScript utility that processes a single array containing multiple data types (Strings and Numbers) and organizes them into a clean, categorized object structure using a single reduction pass.

## 🚀 Purpose

When dealing with unorganized or raw data streams (such as logs, CSV parsers, or legacy API payloads), information often arrives in mixed formats. This script demonstrates how to analyze data types dynamically at runtime and group them into structured buckets without writing separate loops or filtering passes.

## 💻 Code Example

```javascript
const users = [10, "Apple", 80, "Orange", 99, 50, "Kiwi", 69];

const result = users.reduce(
  (acc, curr) => {
    if (typeof curr === "string") {
      acc.String.push(curr);
    }

    if (typeof curr === "number") {
      acc.Number.push(curr);
    }

    return acc;
  },
  {
    String: [],
    Number: [],
  },
);

console.log(result);
/* Expected Output:
{
  String: ["Apple", "Orange", "Kiwi"],
  Number: [10, 80, 99, 50, 69]
}
*/