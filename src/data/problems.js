export const problems = [
  {
    id: 1,
    title: "Array Sum Function",
    description: `Write a function that calculates the sum of all elements in an integer array.

Example:
Input: [1, 2, 3, 4, 5]
Output: 15

Input: []
Output: 0

Input: [-1, -2, -3]
Output: -6

The function should handle empty arrays and negative numbers correctly.`,
    buggyCode: `#include <vector>

int sumArray(std::vector<int> arr) {
    int sum = 0;
    for (int i = 1; i < arr.size(); i++) {  // Bug: starts from index 1 instead of 0
        sum += arr[i];
    }
    return sum;
}`,
    testCases: [
      {
        input: "[1, 2, 3, 4, 5]",
        expectedOutput: "15",
        explanation: "Sum of all elements should be 15"
      },
      {
        input: "[]",
        expectedOutput: "0",
        explanation: "Empty array should return 0"
      },
      {
        input: "[-1, -2, -3]",
        expectedOutput: "-6",
        explanation: "Sum of negative numbers should work correctly"
      },
      {
        input: "[10]",
        expectedOutput: "10",
        explanation: "Single element array should return that element"
      }
    ],
    difficulty: "Easy"
  },
  {
    id: 2,
    title: "String Length Counter",
    description: `Write a function that returns the length of a string.

Example:
Input: "hello"
Output: 5

Input: ""
Output: 0

Input: "DebugLab"
Output: 8

The function should count all characters in the string.`,
    buggyCode: `#include <string>

int getStringLength(std::string str) {
    int length = 0;
    while (str[length] != '\\0') {  // Bug: incorrect null terminator check in C++
        length++;
    }
    return length;
}`,
    testCases: [
      {
        input: "\"hello\"",
        expectedOutput: "5",
        explanation: "Should count all 5 characters"
      },
      {
        input: "\"\"",
        expectedOutput: "0",
        explanation: "Empty string should return 0"
      },
      {
        input: "\"DebugLab\"",
        expectedOutput: "8",
        explanation: "Should count all 8 characters"
      },
      {
        input: "\"a\"",
        expectedOutput: "1",
        explanation: "Single character should return 1"
      }
    ],
    difficulty: "Easy"
  },
  {
    id: 3,
    title: "Find Maximum Value",
    description: `Write a function that finds the maximum value in an integer array.

Example:
Input: [1, 5, 3, 9, 2]
Output: 9

Input: [-1, -5, -3]
Output: -1

Input: [42]
Output: 42

The function should return the largest element in the array.`,
    buggyCode: `#include <vector>

int findMaximum(std::vector<int> arr) {
    if (arr.empty()) return 0;

    int max = 0;  // Bug: initializes to 0, fails for negative numbers
    for (int i = 0; i < arr.size(); i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }
    return max;
}`,
    testCases: [
      {
        input: "[1, 5, 3, 9, 2]",
        expectedOutput: "9",
        explanation: "9 is the largest number in the array"
      },
      {
        input: "[-1, -5, -3]",
        expectedOutput: "-1",
        explanation: "-1 is the largest (least negative) number"
      },
      {
        input: "[42]",
        expectedOutput: "42",
        explanation: "Single element should return itself"
      },
      {
        input: "[3, 3, 3, 3]",
        expectedOutput: "3",
        explanation: "All elements equal should return that value"
      }
    ],
    difficulty: "Easy"
  }
];
