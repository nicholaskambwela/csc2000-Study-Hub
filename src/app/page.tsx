"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import { DiagramView } from "./diagrams";

// ─── Types ────────────────────────────────────────────────────────────
interface QuizQuestion {
  text: string;
  code?: string;
  options: string[];
  answer: number;
  explanation: string;
  source?: string;
}

interface Flashcard {
  term: string;
  definition: string;
}

interface Topic {
  id: string;
  icon: string;
  title: string;
  subtitle: string;
  color: string;
  concepts: ConceptSection[];
  quiz: QuizQuestion[];
  flashcards: Flashcard[];
  codeTrace?: CodeTrace;
}

interface ConceptSection {
  title: string;
  content: string;
  code?: string;
  visual?: React.ReactNode;
  tip?: string;
  tipType?: "info" | "warning" | "success" | "exam";
}

interface CodeTrace {
  code: string;
  steps: { line: number; vars: Record<string, string>; output: string; note: string }[];
}

// ─── Data ─────────────────────────────────────────────────────────────

const TOPICS: Topic[] = [
  {
    id: "primitive-java",
    icon: "🔢",
    title: "Primitive Java",
    subtitle: "Data types, operators & the integer division trap",
    color: "#06b6d4",
    concepts: [
      {
        title: "Primitive Data Types",
        content:
          "A primitive type is the most basic kind of data in Java. It holds a simple value, not an object. Java has 8 primitive types, but CSC 2000 focuses on these five: int (whole numbers), double (decimal numbers), boolean (true/false), char (single character), and String (text). Note that String is technically a class, not a primitive, but it behaves like one in everyday use and appears heavily in CSC 2000 exams.",
        code: `int x = 42;\ndouble pi = 3.14;\nboolean pass = true;\nchar grade = 'A';\nString name = "UNZA";`,
        tip: "String is NOT a primitive — it's a class. But it's used like one in everyday Java and appears heavily in exams.",
        tipType: "info",
      },
      {
        title: "Arithmetic Operators",
        content:
          "Java supports the standard arithmetic operators: + (addition), - (subtraction), * (multiplication), / (division), and % (modulus/remainder). The modulus operator (%) is particularly important for exams — it gives you the remainder after division. For example, 10 % 3 = 1 because 10 divided by 3 equals 3 with a remainder of 1.",
        code: `int a = 10 + 3;   // 13  — addition\nint b = 10 - 3;   // 7   — subtraction\nint c = 10 * 3;   // 30  — multiplication\nint d = 10 / 3;   // 3   — integer division\nint e = 10 % 3;   // 1   — modulus (remainder)`,
        tip: "The % (modulus) operator gives the REMAINDER after division. This is very commonly tested in exams!",
        tipType: "warning",
      },
      {
        title: "The Integer Division Trap",
        content:
          "This is one of the most tested concepts in CSC 2000. When BOTH operands are integers, Java performs integer division — it truncates (cuts off) the decimal part. If at least one operand is a double, Java promotes the other to double and returns a decimal result. The variable type does NOT affect how the division is calculated — the types of the operands do.",
        visual: <DiagramView diagramId="integer-division" color="#06b6d4" />,
        code: `// Both operands are int → integer division → truncates\nint    x = 3 / 5;       // 0   (not 0.6)\ndouble z = 7 / 2;       // 3.0 (division happens first as int!)\n\n// One operand is double → Java promotes → decimal result\ndouble y = 3.0 / 5;     // 0.6\ndouble w = 7 / 2.0;     // 3.5\n\n// Force decimal division using casting\ndouble v = (double) 7 / 2;  // 3.5`,
        tip: "For full marks on division questions: (1) state the operand types, (2) whether truncation or promotion occurs, (3) the final result with its type.",
        tipType: "exam",
      },
      {
        title: "Type Casting",
        content:
          "Sometimes you need to force a type conversion. Java lets you do this with a cast. Widening (small to big, like int to double) happens automatically with no data loss. Narrowing (big to small, like double to int) requires an explicit cast because data may be lost. Java won't let you narrow accidentally — it protects you from silent data loss.",
        code: `// Widening (automatic) — no data loss\nint    i = 42;\ndouble d = i;        // 42.0 — int fits inside double\n\n// Narrowing (manual cast) — possible data loss\ndouble pi   = 3.14159;\nint    trunc = (int) pi;  // 3 — decimal is truncated, not rounded`,
        tip: "Java widens automatically (small → big). You must cast manually when narrowing (big → small) because data may be lost.",
        tipType: "success",
      },
      {
        title: "Identifiers & Keywords",
        content:
          "A Java keyword is a reserved word that has a special meaning in the language (e.g., int, class, public, return). You cannot use keywords as variable names. A Java identifier is the name you give to a variable, class, or method. Rules: must start with a letter, underscore, or dollar sign; cannot start with a digit; cannot be a keyword; is case-sensitive.",
        code: `// Valid identifiers\nint myAge = 20;\nString _name = "John";\ndouble $price = 9.99;\n\n// INVALID identifiers\nint 2ndPlace = 5;    // starts with digit\nint my-var = 10;    // hyphen not allowed\nint class = 3;      // keyword not allowed`,
        tip: "CSC 2000 2013 Test asked: 'Which is NOT a Java keyword?' and 'Which is NOT a valid identifier?' — Know the rules!",
        tipType: "exam",
      },
    ],
    quiz: [
      { text: "What does `int result = 9 / 4;` evaluate to?", options: ["2.25", "2", "3", "2.0"], answer: 1, explanation: "Both 9 and 4 are integers, so Java performs integer division and truncates the decimal. 9 / 4 = 2.25 → truncated to 2.", source: "CSC 2000 Final Exam 2014" },
      { text: "What does `System.out.println(17 % 5);` output?", options: ["3", "2", "3.4", "0"], answer: 1, explanation: "17 / 5 = 3 remainder 2. The % operator returns the remainder, which is 2.", source: "CSC 2000 Final Exam 2014" },
      { text: "Which correctly stores the decimal result of dividing 7 by 2?", code: "// Choose the correct declaration", options: ["int x = 7 / 2;", "double x = 7 / 2;", "double x = 7.0 / 2;", "double x = (int) 7 / 2;"], answer: 2, explanation: "Making at least one operand a double (7.0) forces floating-point division. Option B gives 3.0 because 7/2 happens first as integer division.", source: "CSC 2000 Final Exam 2015" },
      { text: "What happens when you assign a double to an int without casting?", code: "int x = 3.99;", options: ["x becomes 4 (rounds up)", "x becomes 3 (truncates)", "Compilation error", "x becomes 3.99"], answer: 2, explanation: "Java will not automatically narrow a double to an int — this causes a compilation error. You must explicitly cast: int x = (int) 3.99;" },
      { text: "What is `double z = 7 / 2;` equal to?", options: ["3.5", "3", "3.0", "Compilation error"], answer: 2, explanation: "The division 7/2 happens FIRST as integer division (both ints) = 3. Then 3 is stored as 3.0 in the double. The variable type does NOT affect how division is calculated!", source: "CSC 2000 Final Exam 2014" },
      { text: "Which of the following is NOT a Java keyword?", options: ["default", "If", "for", "public"], answer: 1, explanation: "Java is case-sensitive! 'If' (capital I) is NOT a keyword — 'if' (lowercase) is. Keywords are always lowercase in Java.", source: "CSC 2000 2013 Test · Q1" },
      { text: "Which is NOT a valid Java identifier?", options: ["SHIP_", "Key$Board", "Name2", "last-Number"], answer: 3, explanation: "The hyphen (-) is not allowed in Java identifiers. It's interpreted as a subtraction operator. Use camelCase or underscores instead.", source: "CSC 2000 2013 Test · Q2" },
      { text: "What is the result of `(int) 3.99`?", options: ["4", "3", "3.99", "Compilation error"], answer: 1, explanation: "Explicit casting truncates (cuts off) the decimal part. It does NOT round. 3.99 becomes 3." },
      { text: "What does `int x = 10 % 3;` give?", options: ["3", "1", "0.33", "3.33"], answer: 1, explanation: "10 / 3 = 3 remainder 1. The % operator returns the remainder, so 10 % 3 = 1." },
      { text: "What is the default value of an int field in Java?", options: ["null", "0", "1", "undefined"], answer: 1, explanation: "Numeric primitive fields (int, double, etc.) default to 0. boolean defaults to false. Object references default to null." },
      { text: "What is widening conversion?", code: "int i = 5;\ndouble d = i;  // ???", options: ["Small to big type (automatic)", "Big to small type (manual)", "Converting String to int", "Casting double to int"], answer: 0, explanation: "Widening is converting from a smaller type to a larger type (e.g., int → double). Java does this automatically because no data is lost." },
      { text: "What does `double d = 5;` evaluate to?", options: ["5", "5.0", "Compilation error", "0"], answer: 1, explanation: "This is widening — Java automatically promotes int 5 to double 5.0. No explicit cast needed." },
    ],
    flashcards: [
      { term: "int", definition: "Stores whole numbers. Default value: 0. Example: int x = 42;" },
      { term: "double", definition: "Stores decimal numbers. Default value: 0.0. Example: double pi = 3.14;" },
      { term: "boolean", definition: "Stores true or false only. Default value: false." },
      { term: "Integer Division", definition: "When both operands are int, Java truncates the decimal. 7/2 = 3 (not 3.5)" },
      { term: "% (Modulus)", definition: "Returns the remainder after division. 17 % 5 = 2" },
      { term: "Widening", definition: "Small type → big type (automatic). int → double. No data loss." },
      { term: "Narrowing", definition: "Big type → small type (requires explicit cast). double → int. Data may be lost." },
      { term: "Identifier Rules", definition: "Start with letter/_/$, no digits first, no keywords, case-sensitive" },
    ],
    codeTrace: {
      code: `int a = 10;\nint b = 3;\ndouble c = a / b;\ndouble d = (double) a / b;\nint e = a % b;\nSystem.out.println(c);\nSystem.out.println(d);\nSystem.out.println(e);`,
      steps: [
        { line: 1, vars: { a: "10" }, output: "", note: "a is assigned 10" },
        { line: 2, vars: { a: "10", b: "3" }, output: "", note: "b is assigned 3" },
        { line: 3, vars: { a: "10", b: "3", c: "3.0" }, output: "", note: "a/b = 10/3 = 3 (integer division!), then stored as 3.0" },
        { line: 4, vars: { a: "10", b: "3", c: "3.0", d: "3.333..." }, output: "", note: "(double)a promotes 10 to 10.0, then 10.0/3 = 3.333..." },
        { line: 5, vars: { a: "10", b: "3", c: "3.0", d: "3.333...", e: "1" }, output: "", note: "10 % 3 = 1 (remainder)" },
        { line: 6, vars: { a: "10", b: "3", c: "3.0", d: "3.333...", e: "1" }, output: "3.0", note: "Prints c" },
        { line: 7, vars: { a: "10", b: "3", c: "3.0", d: "3.333...", e: "1" }, output: "3.3333333333333335", note: "Prints d" },
        { line: 8, vars: { a: "10", b: "3", c: "3.0", d: "3.333...", e: "1" }, output: "1", note: "Prints e" },
      ],
    },
  },
  {
    id: "conditionals-loops",
    icon: "🔄",
    title: "Conditionals & Loops",
    subtitle: "if/else, switch, for, while, do-while — controlling flow",
    color: "#8b5cf6",
    concepts: [
      {
        title: "Control Structures Overview",
        content:
          "By default Java runs line by line, top to bottom. Control structures let you change that — choosing paths (selection), repeating code (iteration), or jumping ahead. The four categories are: Sequential (default), Selection (if, else, switch), Iteration (for, while, do-while), and Jump (break, continue).",
      },
      {
        title: "if / else if / else",
        content:
          "Java checks conditions from top to bottom and stops at the FIRST true condition. Even if multiple conditions are true, only the first match executes. This is called 'short-circuit evaluation' for if-else chains. Understanding this is critical for predicting program output.",
        code: `int x = 10;\n\nif (x > 20) {\n    System.out.println("A");   // false — skipped\n} else if (x > 5) {\n    System.out.println("B");   // true — prints "B", stops here\n} else if (x > 1) {\n    System.out.println("C");   // true but never reached\n} else {\n    System.out.println("D");   // never reached\n}`,
        tip: "First match wins! Java stops evaluating as soon as it finds a true condition.",
        tipType: "success",
      },
      {
        title: "Switch Statement & Fall-Through",
        content:
          "Switch tests a single variable against multiple exact values. The critical keyword is break — without it, Java falls through to the next case automatically. This is called fall-through and is one of the most tested switch-related concepts. The default case runs when no case matches.",
        visual: <DiagramView diagramId="switch-fallthrough" color="#8b5cf6" />,
        code: `// WITHOUT break — fall-through happens!\nint day = 2;\nswitch (day) {\n    case 1: System.out.println("Monday");\n    case 2: System.out.println("Tuesday");   // matches here...\n    case 3: System.out.println("Wednesday"); // ...but falls through\n    default: System.out.println("Other");    // ...all the way here\n}\n// Prints: Tuesday, Wednesday, Other\n\n// WITH break — correct behaviour\nswitch (day) {\n    case 1: System.out.println("Monday");    break;\n    case 2: System.out.println("Tuesday");   break; // stops here\n    case 3: System.out.println("Wednesday"); break;\n    default: System.out.println("Other");\n}\n// Prints: Tuesday`,
        tip: "break prevents fall-through. default runs when no case matches. Both are heavily tested!",
        tipType: "exam",
      },
      {
        title: "Loops: for, while, do-while",
        content:
          "The for loop is used when the number of iterations is known. The while loop checks the condition BEFORE executing (may execute 0 times). The do-while loop executes FIRST, then checks the condition (always executes at least 1 time). This distinction is a very common exam question.",
        visual: <DiagramView diagramId="loop-comparison" color="#8b5cf6" />,
        code: `// for loop — known iterations\nint sum = 0;\nfor (int i = 1; i <= 100; i++) {\n    sum += i;\n}\n\n// while loop — checks BEFORE executing\nint i = 0;\nwhile (i < 5) {\n    System.out.println(i);\n    i++;\n}\n\n// do-while — executes FIRST, checks AFTER\nint j = 10;\ndo {\n    System.out.println("Runs at least once!");\n} while (j < 5);  // false, but already ran once`,
        tip: "Which loop executes at least once? do-while! This exact question appeared in the 2016 exam.",
        tipType: "exam",
      },
      {
        title: "break & continue",
        content:
          "break exits the loop entirely (or switches). continue skips the rest of the current iteration and moves to the next one. These are jump statements that alter normal loop execution flow. In nested loops, break only exits the innermost loop.",
        code: `// break — exits the loop entirely\nfor (int i = 0; i < 10; i++) {\n    if (i == 5) break;      // stops loop when i hits 5\n    System.out.println(i);   // prints 0,1,2,3,4\n}\n\n// continue — skips current iteration, moves to next\nfor (int i = 0; i < 10; i++) {\n    if (i == 5) continue;    // skips 5, keeps going\n    System.out.println(i);   // prints 0,1,2,3,4,6,7,8,9\n}`,
        tip: "break = exit loop completely. continue = skip this round, keep looping.",
        tipType: "info",
      },
      {
        title: "Nested Loops",
        content:
          "Loops can be placed inside other loops. The inner loop runs completely for each iteration of the outer loop. This is commonly used for patterns (like printing triangles of stars) and working with 2D data structures. The 2014 exam asked about nested for loops printing star patterns.",
        code: `for (int i = 0; i < 4; i++) {\n    for (int j = 0; j <= i; j++) {\n        System.out.print("*");\n    }\n    System.out.println();\n}\n// Output:\n// *\n// **\n// ***\n// ****`,
        tip: "The 2014 exam asked you to trace nested loop output, rewrite as while/do-while!",
        tipType: "exam",
      },
    ],
    quiz: [
      { text: "Which type of loop always executes at least once?", options: ["for", "while", "do-while", "foreach"], answer: 2, explanation: "The do-while loop executes its body FIRST, then checks the condition. So even if the condition is false from the start, it still runs once.", source: "CSC 2000 Final Exam 2016 · Q5" },
      { text: "Which keyword must be included to prevent fall-through in a switch?", options: ["stop", "break", "continue", "exit"], answer: 1, explanation: "Without break, Java falls through to the next case automatically — executing code even if it doesn't match.", source: "CSC 2000 Final Exam 2016 · Q3" },
      { text: "What does this code print?", code: 'int x = 10;\nif (x > 20) {\n    System.out.println("A");\n} else if (x > 5) {\n    System.out.println("B");\n} else if (x > 1) {\n    System.out.println("C");\n}', options: ["A", "B", "B and C", "C"], answer: 1, explanation: "x=10 fails x>20, but passes x>5 — so B is printed and Java stops. Even though x>1 is also true, it never gets checked." },
      { text: "Which keyword immediately skips to the next loop iteration?", options: ["break", "skip", "continue", "next"], answer: 2, explanation: "continue skips the rest of the current iteration and moves to the next. break would exit the loop entirely.", source: "CSC 2000 Final Exam 2016 · Q6" },
      { text: "What is the output of this code?", code: "int i = 3;\ndo {\n    System.out.println(i);\n    i++;\n} while (i < 3);", options: ["Nothing", "3", "3 4 5", "Infinite loop"], answer: 1, explanation: "i starts at 3. The body runs first (prints 3, i becomes 4). Then condition i<3 is checked — 4<3 is false, so loop stops. Only 3 is printed." },
      { text: "What does `continue` do in a loop?", options: ["Exits the loop entirely", "Skips current iteration and goes to next", "Restarts the loop from the beginning", "Pauses the loop"], answer: 1, explanation: "continue skips the remaining code in the current iteration and jumps to the next iteration of the loop." },
      { text: "What is the output of this nested loop?", code: 'for (int i = 0; i < 3; i++) {\n    for (int j = 0; j <= i; j++) {\n        System.out.print("*");\n    }\n    System.out.println();\n}', options: ["*\n**\n***", "***\n***\n***", "***\n**\n*", "*\n**\n****"], answer: 0, explanation: "When i=0: j goes 0→ prints *. When i=1: j goes 0,1→ prints **. When i=2: j goes 0,1,2→ prints ***.", source: "CSC 2000 Final Exam 2014" },
      { text: "What happens if a while condition is false from the start?", options: ["Body executes once", "Body never executes", "Compilation error", "Infinite loop"], answer: 1, explanation: "The while loop checks the condition BEFORE executing. If it's false initially, the body never runs at all. This differs from do-which which always runs at least once." },
      { text: "What does a switch without any `break` do?", options: ["Executes only the matching case", "Falls through all cases after the match", "Compilation error", "Executes the default only"], answer: 1, explanation: "Without break, Java 'falls through' — it executes the matching case and ALL subsequent cases (including default) until it hits a break or the end of the switch." },
      { text: "What is the correct order of a for loop header?", options: ["condition; initialise; update", "initialise; condition; update", "update; condition; initialise", "initialise; update; condition"], answer: 1, explanation: "The for loop structure is: for(initialise; condition; update). For example: for(int i=0; i<10; i++)" },
      { text: "What does `break` do in a loop?", options: ["Skips to next iteration", "Exits the loop entirely", "Restarts the loop", "Exits the program"], answer: 1, explanation: "break exits the loop completely. In nested loops, it only exits the innermost loop." },
      { text: "What is the output?", code: 'for (int i = 0; i < 5; i++) {\n    if (i == 2) continue;\n    System.out.print(i + " ");\n}', options: ["0 1 2 3 4", "0 1 3 4", "0 1 3 4 5", "1 3 4"], answer: 1, explanation: "When i=2, continue skips printing. All other values (0,1,3,4) are printed." },
    ],
    flashcards: [
      { term: "if/else if/else", definition: "Selection structure. First true condition wins — rest are ignored." },
      { term: "switch", definition: "Tests a variable against exact values. Without break, falls through to next case." },
      { term: "for loop", definition: "Used when iteration count is known. for(init; condition; update). Minimum: 0 executions." },
      { term: "while loop", definition: "Checks condition BEFORE executing. Minimum: 0 executions." },
      { term: "do-while loop", definition: "Executes FIRST, checks AFTER. Minimum: 1 execution (always runs at least once)." },
      { term: "break", definition: "Exits the loop or switch entirely." },
      { term: "continue", definition: "Skips the current iteration, moves to the next one." },
      { term: "Fall-through", definition: "When a switch case doesn't have break, execution continues to the next case(s)." },
    ],
  },
  {
    id: "arrays",
    icon: "📊",
    title: "Arrays",
    subtitle: "Declaration, iteration & common operations on arrays",
    color: "#10b981",
    concepts: [
      {
        title: "Array Basics",
        content:
          "An array is a fixed-size container that holds multiple values of the same type. Arrays are zero-indexed — the first element is at index 0. Once created, the size of an array cannot be changed. Arrays can store primitive types (int[], double[]) or reference types (String[]). The 2016 exam extensively tested array operations like computing sum, average, max, and min.",
        visual: <DiagramView diagramId="array-memory" color="#10b981" />,
        code: `// Declaration and initialization\nint[] grades = new int[10];     // all zeros initially\nint[] scores = {85, 92, 77, 95, 88};\nString[] names = {"Alice", "Bob", "Charlie"};\n\n// Accessing elements\nSystem.out.println(scores[0]);  // 85 (first element)\nSystem.out.println(scores[4]);  // 88 (last element)\n\n// Array length\nSystem.out.println(scores.length);  // 5`,
        tip: "Arrays are zero-indexed! The last element is at index length-1. Accessing beyond this throws ArrayIndexOutOfBoundsException.",
        tipType: "warning",
      },
      {
        title: "Iterating Through Arrays",
        content:
          "The most common way to iterate is with a for loop. You can also use enhanced for loops (for-each) when you don't need the index. The 2016 exam specifically asked about iterating to compute sum, average, find max/min, and print in reverse order.",
        code: `int[] scores = {85, 92, 77, 95, 88};\n\n// Standard for loop\nfor (int i = 0; i < scores.length; i++) {\n    System.out.println(scores[i]);\n}\n\n// Enhanced for loop (for-each)\nfor (int s : scores) {\n    System.out.println(s);\n}\n\n// Reverse iteration\nfor (int i = scores.length - 1; i >= 0; i--) {\n    System.out.println(scores[i]);\n}`,
        tip: "The 2016 exam asked to compute sum, average, max, min, and print in descending index order.",
        tipType: "exam",
      },
      {
        title: "Common Array Operations",
        content:
          "Sum: iterate and accumulate. Average: sum divided by length. Max: assume first is largest, compare each element. Min: assume first is smallest, compare each element. These are fundamental operations that appear repeatedly in past papers.",
        code: `int[] grades = {85, 92, 77, 95, 88};\n\n// Sum\nint sum = 0;\nfor (int g : grades) sum += g;  // 437\n\n// Average\ndouble avg = (double) sum / grades.length;  // 87.4\n\n// Max\nint max = grades[0];\nfor (int i = 1; i < grades.length; i++) {\n    if (grades[i] > max) max = grades[i];\n}  // max = 95\n\n// Min\nint min = grades[0];\nfor (int i = 1; i < grades.length; i++) {\n    if (grades[i] < min) min = grades[i];\n}  // min = 77`,
      },
    ],
    quiz: [
      { text: "What is the index of the last element in an array of size 10?", options: ["10", "9", "0", "1"], answer: 1, explanation: "Arrays are zero-indexed. An array of size 10 has indices 0-9. The last element is at index 9." },
      { text: "What happens when accessing index 10 in `int[] arr = new int[10];`?", options: ["Returns 0", "Returns null", "ArrayIndexOutOfBoundsException", "Compilation error"], answer: 2, explanation: "Valid indices are 0-9. Accessing index 10 throws an ArrayIndexOutOfBoundsException at runtime." },
      { text: "Which is the correct array declaration?", options: ["int arr[] = new int(5);", "int[] arr = new int[5];", "int arr = new int[5];", "int[5] arr = new int[];"], answer: 1, explanation: "The correct syntax is: type[] name = new type[size];" },
      { text: "What is the default value in `new int[5]`?", options: ["null", "undefined", "0", "1"], answer: 2, explanation: "Numeric arrays are initialized with 0. boolean arrays with false. Object arrays with null." },
      { text: "How do you find the number of elements in an array?", options: ["arr.size()", "arr.length()", "arr.length", "arr.count()"], answer: 2, explanation: "Arrays use the length property (not method!). Strings use length() method. Collections use size() method." },
      { text: "How to iterate an array backwards?", options: ["for(int i=0; i>0; i--)", "for(int i=arr.length; i>=0; i--)", "for(int i=arr.length-1; i>=0; i--)", "for(int i=arr.length; i>0; i--)"], answer: 2, explanation: "Start from arr.length-1 (last valid index), go down to 0 (first index), decrementing i each time." },
      { text: "Which correctly initializes an array with values?", options: ["int[] a = new int{1,2,3};", "int[] a = {1,2,3};", "int a = {1,2,3};", "int[] a = [1,2,3];"], answer: 1, explanation: "The array initializer syntax is: type[] name = {val1, val2, val3};" },
      { text: "What is the time complexity of linear search on an unsorted array?", options: ["O(1)", "O(log n)", "O(n)", "O(n^2)"], answer: 2, explanation: "In the worst case, you must check every element — O(n) time." },
      { text: "Can you change the size of an array after creation?", options: ["Yes, using resize()", "Yes, automatically", "No, arrays have fixed size", "Only if it's a String array"], answer: 2, explanation: "Arrays have a fixed size once created. Use ArrayList for dynamic sizing." },
      { text: "What is the output of `System.out.println(scores);` where scores is an int array?", options: ["[1, 2, 3]", "The array elements", "Memory address/hash code", "Compilation error"], answer: 2, explanation: "Printing an array directly shows its memory representation, not the contents. Use Arrays.toString() to see elements." },
      { text: "What does `Arrays.sort(arr)` do?", options: ["Reverses the array", "Sorts in ascending order", "Removes duplicates", "Shuffles the array"], answer: 1, explanation: "Arrays.sort() sorts the array in ascending order using dual-pivot quicksort." },
      { text: "What is a 2D array declaration?", options: ["int arr[][];", "int[][] arr;", "Both A and B", "Neither — Java doesn't support 2D arrays"], answer: 2, explanation: "Both int arr[][] and int[][] arr are valid syntax in Java for declaring 2D arrays." },
    ],
    flashcards: [
      { term: "Zero-indexed", definition: "Arrays start at index 0. Last index is length-1." },
      { term: "Fixed size", definition: "Array size cannot change after creation. Use ArrayList for dynamic sizing." },
      { term: "Default values", definition: "int→0, double→0.0, boolean→false, Object→null" },
      { term: "arr.length", definition: "Property (not method!) that gives the number of elements in the array." },
      { term: "ArrayIndexOutOfBoundsException", definition: "Thrown when accessing an index outside valid range (0 to length-1)." },
      { term: "Enhanced for loop", definition: "for(Type item : array) — simpler syntax, but no access to index." },
    ],
  },
  {
    id: "oop",
    icon: "🏗️",
    title: "Object-Oriented Programming",
    subtitle: "Classes, objects, constructors, access modifiers & methods",
    color: "#f59e0b",
    concepts: [
      {
        title: "Classes and Objects",
        content:
          "A class is a blueprint/template that defines the structure and behavior of objects. An object is a specific instance of a class. A class defines what data (attributes) and behavior (methods) its objects will have. The 2016 exam specifically asked 'What is the difference between a class and an object?' and 'Identify all classes and objects in the code.'",
        visual: <DiagramView diagramId="class-vs-object" color="#f59e0b" />,
        code: `// Class definition (blueprint)\npublic class Animal {\n    private double height;\n    public String name;\n    int number;\n\n    public Animal(String name, int number) {\n        this.name = name;\n        this.number = number;\n    }\n}\n\n// Creating objects (instances)\nAnimal a1 = new Animal("Snake", 1);\nAnimal a2 = new Animal("Monkey", 2);`,
        tip: "Class = blueprint. Object = specific instance built from that blueprint.",
        tipType: "info",
      },
      {
        title: "Instance Variables vs Local Variables",
        content:
          "Instance variables are declared inside a class but outside any method — they belong to the object and persist for the object's lifetime. Local variables are declared inside a method — they exist only while the method executes and are destroyed when it returns. The 2016 exam directly asked about this distinction.",
        code: `public class Animal {\n    private double height;  // instance variable\n    public String name;     // instance variable\n    int number;             // instance variable\n\n    public void doSomething() {\n        int a = 3;           // local variable\n        a = a * 3;           // local variable usage\n    }\n}`,
        tip: "Instance variables: declared in class, persist with object. Local variables: declared in method, exist only during method execution.",
        tipType: "exam",
      },
      {
        title: "Access Modifiers",
        content:
          "Access modifiers control visibility of classes, methods, and variables. private: accessible only within the same class. public: accessible from anywhere. protected: accessible within the same package and subclasses. Default (no modifier): accessible within the same package only. The 2016 exam asked to identify and explain all access modifiers used in code.",
        visual: <DiagramView diagramId="access-modifiers" color="#f59e0b" />,
        code: `public class Animal {\n    private double height;   // only within Animal class\n    public String name;      // anywhere\n    int number;              // same package (default)\n    static String species;   // shared across all instances\n}`,
        tip: "private → class only. public → everywhere. default → package. protected → package + subclasses.",
        tipType: "exam",
      },
      {
        title: "Constructors & this Keyword",
        content:
          "A constructor is a special method that initializes a new object. It has the same name as the class and no return type. The this keyword refers to the current object — used to distinguish between instance variables and parameters with the same name, and to call another constructor in the same class using this().",
        code: `public class Student {\n    private String name;\n    private int age;\n\n    // Constructor\n    public Student(String name, int age) {\n        this.name = name;  // 'this.name' = instance var, 'name' = parameter\n        this.age = age;\n    }\n\n    // Overloaded constructor\n    public Student(String name) {\n        this(name, 18);  // calls the other constructor\n    }\n}`,
        tip: "this = current object reference. this() = calls another constructor in same class. Must be first line!",
        tipType: "info",
      },
      {
        title: "Getters, Setters & toString()",
        content:
          "Getters (accessors) and setters (mutators) provide controlled access to private fields. toString() returns a string representation of an object — it's automatically called when you print an object. The 2015 exam asked you to override toString() in each class to display the person's name and address.",
        code: `public class Student {\n    private String name;\n\n    // Getter\n    public String getName() { return name; }\n\n    // Setter\n    public void setName(String name) { this.name = name; }\n\n    // toString override\n    @Override\n    public String toString() {\n        return "Student: " + name;\n    }\n}`,
      },
    ],
    quiz: [
      { text: "What is the difference between a class and an object?", options: ["They are the same thing", "A class is a blueprint; an object is an instance of that blueprint", "An object is a blueprint; a class is an instance", "A class runs code; an object stores data"], answer: 1, explanation: "A class defines the structure and behavior. An object is a specific instance created from the class.", source: "CSC 2000 Final Exam 2016 · Q1d" },
      { text: "What is the difference between a local variable and an instance variable?", options: ["No difference", "Local: inside method, temporary. Instance: in class, persists with object", "Local: in class. Instance: in method", "Local: always public. Instance: always private"], answer: 1, explanation: "Local variables exist only during method execution. Instance variables persist for the object's lifetime.", source: "CSC 2000 Final Exam 2016 · Q1a" },
      { text: "What does `private` mean for a variable?", options: ["Accessible from anywhere", "Accessible only within the same class", "Accessible from subclasses only", "Accessible from the same package"], answer: 1, explanation: "private is the most restrictive modifier — only code within the same class can access it.", source: "CSC 2000 Final Exam 2016 · Q1c" },
      { text: "What is a constructor?", options: ["A method that destroys objects", "A special method that initializes a new object", "A method that returns a value", "A static method"], answer: 1, explanation: "A constructor has the same name as the class, no return type, and is called when creating a new object with 'new'." },
      { text: "What does `this` refer to in Java?", options: ["The parent class", "The current object", "The method being called", "A static variable"], answer: 1, explanation: "this refers to the current object — the instance on which the method was called." },
      { text: "What is the purpose of toString()?", options: ["Convert any type to String", "Return a string representation of the object", "Print to console", "Create a new String object"], answer: 1, explanation: "toString() returns a string that represents the object's state. It's called automatically when printing an object." },
      { text: "What are getters and setters?", options: ["Constructors for getting/setting objects", "Methods to access and modify private fields", "Static methods", "Ways to create new objects"], answer: 1, explanation: "Getters (accessors) read private fields. Setters (mutators) modify private fields. They provide controlled access." },
      { text: "What is method overloading?", options: ["Redefining a parent method in a subclass", "Having multiple methods with the same name but different parameters", "Calling a method multiple times", "Making a method private"], answer: 1, explanation: "Overloading = same method name, different parameter lists. The compiler selects the correct version based on arguments." },
      { text: "What does the `new` keyword do?", options: ["Creates a new class", "Allocates memory and creates an object", "Declares a variable", "Imports a package"], answer: 1, explanation: "new allocates memory for a new object and calls the constructor to initialize it." },
      { text: "Can a class have multiple constructors?", options: ["No, only one", "Yes, this is called constructor overloading", "Only if they have the same parameters", "Only in abstract classes"], answer: 1, explanation: "A class can have multiple constructors with different parameter lists — this is constructor overloading." },
      { text: "What does `this()` do?", options: ["Refers to the current object", "Calls another constructor in the same class", "Creates a new object", "Calls the parent constructor"], answer: 1, explanation: "this() calls another constructor in the same class. It must be the first statement in the constructor.", source: "CSC 2000 Final Exam 2016 · Q4" },
      { text: "What is the default constructor?", options: ["A constructor with maximum parameters", "A no-argument constructor provided by Java if none is defined", "A private constructor", "A constructor that returns null"], answer: 1, explanation: "If you don't define any constructor, Java provides a default no-argument constructor that initializes fields to defaults." },
    ],
    flashcards: [
      { term: "Class", definition: "A blueprint that defines the structure (attributes) and behavior (methods) of objects." },
      { term: "Object", definition: "A specific instance of a class, created using the 'new' keyword." },
      { term: "Instance Variable", definition: "Declared in class (not in method). Persists for the object's lifetime." },
      { term: "Local Variable", definition: "Declared inside a method. Exists only during method execution." },
      { term: "private", definition: "Accessible only within the same class. Most restrictive access modifier." },
      { term: "Constructor", definition: "Special method with same name as class, no return type. Initializes new objects." },
      { term: "this", definition: "Refers to the current object. Used to distinguish instance vars from parameters." },
      { term: "Method Overloading", definition: "Same method name, different parameter lists. Compile-time polymorphism." },
    ],
  },
  {
    id: "inheritance-polymorphism",
    icon: "🧬",
    title: "Inheritance & Polymorphism",
    subtitle: "Extending classes, overriding methods & abstract classes",
    color: "#ec4899",
    concepts: [
      {
        title: "Inheritance",
        content:
          "Inheritance allows a class (subclass/child) to acquire the properties and methods of another class (superclass/parent). Java uses the 'extends' keyword for inheritance. Java supports single class inheritance only — a class can extend only one parent class. Inheritance promotes code reuse and establishes an 'is-a' relationship between classes.",
        visual: <DiagramView diagramId="inheritance-tree" color="#ec4899" />,
        code: `// Parent class\npublic class Person {\n    private String name;\n    private int age;\n\n    public Person(String name, int age) {\n        this.name = name;\n        this.age = age;\n    }\n\n    public void speak() {\n        System.out.println("Hello, I'm " + name);\n    }\n}\n\n// Child class inherits from Person\npublic class Student extends Person {\n    private String studentId;\n\n    public Student(String name, int age, String id) {\n        super(name, age);  // calls parent constructor\n        this.studentId = id;\n    }\n}`,
        tip: "Use 'extends' for inheritance. A class can only extend ONE class (single inheritance).",
        tipType: "info",
      },
      {
        title: "Polymorphism",
        content:
          "Polymorphism means 'many forms'. In Java, it allows a variable of a parent type to refer to objects of different subclass types. When a method is called, Java determines which version to execute based on the actual object type at runtime. This is called dynamic dispatch or runtime polymorphism. The 2015 exam asked you to demonstrate polymorphism using Jonathan and Person classes.",
        code: `Person p1 = new Person("Alice", 30);\nPerson p2 = new Student("Bob", 20, "S001");\n\np1.speak();  // calls Person.speak()\np2.speak();  // calls Student.speak() if overridden\n\n// Polymorphism: same type, different behavior\nPerson[] people = { p1, p2 };\nfor (Person p : people) {\n    p.speak();  // each object uses its own version\n}`,
        tip: "Polymorphism: parent reference, child object. Method called depends on the ACTUAL object type at runtime.",
        tipType: "exam",
      },
      {
        title: "Abstract Classes",
        content:
          "An abstract class cannot be instantiated — you cannot create objects of it directly. It can have both abstract methods (no body, must be overridden) and concrete methods (with body). Subclasses MUST implement all abstract methods unless they are also abstract. Abstract classes are useful when you want to provide common functionality while forcing subclasses to provide specific implementations.",
        code: `public abstract class Person {\n    private String name;\n\n    public Person(String name) {\n        this.name = name;\n    }\n\n    // Abstract method — no body, subclasses MUST implement\n    public abstract void printInfo();\n\n    // Concrete method — has body, subclasses inherit it\n    public void computeSalary() {\n        double salary = age / 0.5;\n        System.out.println(salary);\n    }\n}`,
        tip: "Abstract class: can't instantiate. Can have both abstract and concrete methods. Subclasses must implement abstract methods.",
        tipType: "warning",
      },
      {
        title: "Method Overriding vs Overloading",
        content:
          "Overriding: A subclass provides a new implementation of a method inherited from its parent. Same name, same parameters, same return type. Use @Override annotation. Overloading: Multiple methods with the same name but different parameter lists in the SAME class. Overriding is runtime polymorphism; overloading is compile-time polymorphism.",
        code: `// OVERRIDING — same signature, different class\npublic class Person {\n    public void speak() { System.out.println("Hello"); }\n}\npublic class Student extends Person {\n    @Override\n    public void speak() { System.out.println("I'm a student"); }\n}\n\n// OVERLOADING — same name, different parameters, same class\npublic class Calculator {\n    public int add(int a, int b) { return a + b; }\n    public double add(double a, double b) { return a + b; }\n    public int add(int a, int b, int c) { return a + b + c; }\n}`,
      },
    ],
    quiz: [
      { text: "Define Inheritance.", options: ["A class acquiring properties from another class", "A class implementing an interface", "A method calling another method", "Creating a new object"], answer: 0, explanation: "Inheritance is when a subclass acquires (inherits) the properties and methods of a superclass using the 'extends' keyword." },
      { text: "Define Polymorphism.", options: ["Having multiple constructors", "Same operation behaving differently based on object type", "Using static methods", "Encapsulating data"], answer: 1, explanation: "Polymorphism = 'many forms'. The same method call can produce different behavior depending on the actual object type.", source: "CSC 2000 Final Exam 2015 · Q1a" },
      { text: "What keyword is used for inheritance in Java?", options: ["implements", "inherits", "extends", "super"], answer: 2, explanation: "The 'extends' keyword is used for class inheritance. 'implements' is used for interfaces." },
      { text: "Can a Java class extend multiple classes?", options: ["Yes, always", "No, Java supports single inheritance only", "Only if they're abstract", "Only in interfaces"], answer: 1, explanation: "Java only allows a class to extend ONE parent class (single inheritance). Use interfaces for multiple inheritance of type." },
      { text: "What is method overriding?", options: ["Same name, different parameters in same class", "Subclass redefines a parent method with same signature", "Creating a new method", "Using static methods"], answer: 1, explanation: "Overriding: subclass provides a new implementation for an inherited method. Same name, same parameters." },
      { text: "What does `super` do in Java?", options: ["Calls a static method", "Refers to the parent class/superclass", "Creates a new object", "Refers to the current object"], answer: 1, explanation: "super refers to the parent class. super() calls the parent constructor. super.method() calls the parent's version of a method." },
      { text: "What makes a class abstract?", options: ["Having only static methods", "The abstract keyword; cannot be instantiated", "Having private fields only", "Not having a constructor"], answer: 1, explanation: "An abstract class is declared with the 'abstract' keyword and cannot be instantiated directly." },
      { text: "Can an abstract class have constructors?", options: ["No, never", "Yes, they're called by subclasses via super()", "Only default constructors", "Only if it has no abstract methods"], answer: 1, explanation: "Abstract classes CAN have constructors. They're called by subclass constructors using super()." },
      { text: "Can you create an object of an abstract class?", options: ["Yes, always", "No, abstract classes cannot be instantiated", "Only with a cast", "Only if all methods are implemented"], answer: 1, explanation: "Abstract classes cannot be instantiated directly. You must create a concrete subclass first." },
      { text: "What is the Object class in Java?", options: ["A class for creating objects", "The root superclass of all Java classes", "An abstract class", "An interface"], answer: 1, explanation: "java.lang.Object is the root of the class hierarchy. Every class implicitly extends Object." },
      { text: "What does @Override annotation indicate?", options: ["The method is static", "The method overrides a parent class method", "The method is deprecated", "The method is abstract"], answer: 1, explanation: "@Override tells the compiler you intend to override a parent method. It catches errors if the signature doesn't match." },
    ],
    flashcards: [
      { term: "Inheritance", definition: "A subclass acquires properties/methods from a superclass using 'extends'." },
      { term: "Polymorphism", definition: "Same method call, different behavior based on actual object type. Parent ref, child object." },
      { term: "extends", definition: "Keyword for class inheritance. A class extends ONE parent class." },
      { term: "super", definition: "Refers to the parent class. super() calls parent constructor." },
      { term: "Abstract class", definition: "Cannot be instantiated. Can have abstract and concrete methods." },
      { term: "Overriding", definition: "Subclass redefines parent method. Same name, same parameters. Runtime polymorphism." },
      { term: "Overloading", definition: "Same method name, different parameters in same class. Compile-time polymorphism." },
    ],
  },
  {
    id: "interfaces",
    icon: "📋",
    title: "Interfaces",
    subtitle: "Interface definition, implementation & vs abstract classes",
    color: "#6366f1",
    concepts: [
      {
        title: "What is an Interface?",
        content:
          "An interface is a contract that defines a set of methods a class must implement. It specifies WHAT a class must do, but not HOW. All methods in an interface are public and abstract by default (prior to Java 8). All variables are public, static, and final (constants). A class implements an interface using the 'implements' keyword.",
        code: `public interface Printable {\n    void print();           // abstract method\n    int PAGE_SIZE = 80;     // constant (public static final)\n}\n\npublic class Document implements Printable {\n    @Override\n    public void print() {\n        System.out.println("Printing document...");\n    }\n}`,
        tip: "Interface = contract. Defines what methods a class MUST have. Methods are public abstract by default.",
        tipType: "info",
      },
      {
        title: "Interface vs Abstract Class",
        content:
          "This is a frequently tested comparison. Key differences: A class can implement MULTIPLE interfaces but extend only ONE class. Interfaces have no instance variables (only constants). Abstract classes can have constructors, instance variables, and concrete methods. Interfaces are about defining a capability; abstract classes are about sharing common code. The 2016 exam directly asked about this distinction.",
        code: `// Interface — defines capability\ninterface Flyable {\n    void fly();  // abstract by default\n}\n\n// Abstract class — shares common code\nabstract class Animal {\n    String name;  // can have instance variables\n    void eat() { System.out.println("eating"); }  // concrete method\n    abstract void makeSound();\n}\n\n// A class can implement multiple interfaces\nclass Bat extends Animal implements Flyable {\n    void makeSound() { System.out.println("screech"); }\n    public void fly() { System.out.println("flying"); }\n}`,
        tip: "Interface: multiple inheritance, no instance vars, no constructors. Abstract class: single inheritance, can have both.",
        tipType: "exam",
      },
      {
        title: "Multiple Interface Implementation",
        content:
          "A class can implement multiple interfaces, which is Java's way of achieving multiple inheritance of type. The class must implement ALL methods from ALL interfaces it implements. If two interfaces define the same method signature, the class only needs one implementation.",
        code: `interface Printable {\n    void print();\n}\n\ninterface Saveable {\n    void save();\n}\n\n// Implementing multiple interfaces\nclass Report implements Printable, Saveable {\n    @Override\n    public void print() {\n        System.out.println("Printing report...");\n    }\n\n    @Override\n    public void save() {\n        System.out.println("Saving report...");\n    }\n}`,
      },
      {
        title: "Common Interface Errors",
        content:
          "The 2014 exam showed code with several interface-related errors. Common mistakes include: trying to instantiate an interface directly, having private methods or instance variables in an interface, forgetting to implement all abstract methods, and using wrong access modifiers when implementing interface methods (they must be public).",
        code: `// ERRORS in this code:\npublic interface A {\n    private int number = 3;    // ERROR: can't be private\n    System.out.println("Hi");  // ERROR: can't have statements\n    void printNumber();        // OK: abstract method\n}\n\npublic class B implements A {\n    // ERROR: must implement printNumber()\n}\n\n// Attempting to instantiate:\nA a1 = new A();  // ERROR: can't instantiate interface\nA a2 = new B();  // OK: polymorphic reference`,
        tip: "The 2014 exam asked to identify errors in interface code — know these common mistakes!",
        tipType: "exam",
      },
    ],
    quiz: [
      { text: "What is a Java interface?", options: ["A class with all static methods", "A contract defining methods a class must implement", "A type of abstract class", "A way to create objects"], answer: 1, explanation: "An interface is a contract that specifies what methods a class must implement, without defining how they work.", source: "CSC 2000 Final Exam 2014 · Q6a" },
      { text: "What is the difference between an interface and an abstract class?", options: ["No difference", "Interface: multiple inheritance, no constructors. Abstract: single, can have constructors", "Abstract classes can't have methods", "Interfaces can have instance variables"], answer: 1, explanation: "Interfaces support multiple implementation, have no instance vars or constructors. Abstract classes support single inheritance and can have both.", source: "CSC 2000 Final Exam 2016 · Q6" },
      { text: "What keyword implements an interface?", options: ["extends", "implements", "interface", "abstract"], answer: 1, explanation: "'implements' is used for interfaces. 'extends' is used for class inheritance." },
      { text: "Can an interface have instance variables?", options: ["Yes, any type", "No, only public static final constants", "Only private variables", "Only protected variables"], answer: 1, explanation: "Interfaces can only have constants (public static final). No instance variables allowed." },
      { text: "Can a class implement multiple interfaces?", options: ["No, only one", "Yes, Java supports multiple interface implementation", "Only if they share the same methods", "Only in abstract classes"], answer: 1, explanation: "A class can implement multiple interfaces separated by commas. This is Java's way of achieving multiple inheritance of type." },
      { text: "Are interface methods public by default?", options: ["No, they're private", "No, they're default access", "Yes, all interface methods are public by default", "Only if declared public"], answer: 2, explanation: "Interface methods are implicitly public and abstract. When implementing, you must declare them as public." },
      { text: "Can you instantiate an interface?", options: ["Yes, with new", "No, interfaces cannot be instantiated", "Only with a factory method", "Only if all methods are implemented"], answer: 1, explanation: "You cannot create an object of an interface type directly. You can create objects of classes that implement the interface." },
      { text: "What is a functional interface?", options: ["An interface with many methods", "An interface with exactly one abstract method", "An interface with no methods", "An interface that extends another interface"], answer: 1, explanation: "A functional interface has exactly one abstract method, enabling lambda expressions." },
      { text: "Which are default interface methods (Java 8+)?", options: ["Abstract methods with no body", "Methods with a default implementation in the interface", "Static methods only", "Private methods"], answer: 1, explanation: "Default methods provide a default implementation in the interface itself, so classes don't have to override them." },
      { text: "What does the Comparable interface define?", options: ["equals() method", "compareTo() method", "toString() method", "hashCode() method"], answer: 1, explanation: "Comparable defines compareTo(T o) for natural ordering of objects." },
      { text: "When implementing an interface method, what access modifier must it have?", options: ["private", "protected", "default (package)", "public"], answer: 3, explanation: "Interface methods are implicitly public. When implementing, the method must also be declared public." },
    ],
    flashcards: [
      { term: "Interface", definition: "A contract defining methods a class must implement. Methods are public abstract by default." },
      { term: "implements", definition: "Keyword to implement an interface. A class can implement MULTIPLE interfaces." },
      { term: "Interface vs Abstract", definition: "Interface: multiple, no constructors, no instance vars. Abstract: single, has constructors, has instance vars." },
      { term: "Interface constants", definition: "Variables in interfaces are public static final (constants) by default." },
      { term: "Functional interface", definition: "Exactly one abstract method. Enables lambda expressions." },
      { term: "Default methods", definition: "Java 8+ feature: methods with implementation in the interface." },
    ],
  },
  {
    id: "exceptions",
    icon: "⚠️",
    title: "Exception Handling",
    subtitle: "try/catch/finally, throw/throws & common exceptions",
    color: "#ef4444",
    concepts: [
      {
        title: "What is Exception Handling?",
        content:
          "An exception is an event that disrupts normal program execution. Java uses try/catch blocks to handle exceptions gracefully. The try block contains code that might throw an exception. The catch block handles the exception if it occurs. The finally block always executes regardless of whether an exception occurred. This prevents your program from crashing unexpectedly.",
        visual: <DiagramView diagramId="try-catch-finally" color="#ef4444" />,
        code: `try {\n    int result = 10 / 0;  // risky code\n} catch (ArithmeticException e) {\n    System.out.println("Cannot divide by zero!");\n} finally {\n    System.out.println("This always runs");\n}`,
        tip: "Exception handling lets you deal with errors gracefully instead of crashing. The 2015 exam asked you to explain and demonstrate it.",
        tipType: "exam",
      },
      {
        title: "Checked vs Unchecked Exceptions",
        content:
          "Checked exceptions must be caught or declared with throws at compile time (e.g., IOException, SQLException). Unchecked exceptions (RuntimeException and its subclasses) don't need to be explicitly caught or declared (e.g., ArithmeticException, NullPointerException, ArrayIndexOutOfBoundsException). The compiler enforces handling of checked exceptions.",
        code: `// Checked — compiler forces you to handle\ntry {\n    FileReader fr = new FileReader("file.txt");\n} catch (IOException e) {\n    e.printStackTrace();\n}\n\n// Unchecked — compiler doesn't force handling\nint[] arr = new int[3];\narr[5] = 10;  // ArrayIndexOutOfBoundsException at runtime`,
      },
      {
        title: "throw & throws",
        content:
          "The throw keyword manually throws an exception. The throws keyword declares that a method might throw a particular exception. throw is used inside a method to actually throw an exception. throws is used in the method signature to warn callers that an exception may occur.",
        code: `// throw — actually throw an exception\npublic void setAge(int age) {\n    if (age < 0) {\n        throw new IllegalArgumentException("Age cannot be negative");\n    }\n    this.age = age;\n}\n\n// throws — declare that method might throw exception\npublic void readFile() throws IOException {\n    FileReader fr = new FileReader("data.txt");\n}`,
      },
      {
        title: "Common Exceptions in CSC 2000",
        content:
          "ArithmeticException: illegal math operation (divide by zero). ArrayIndexOutOfBoundsException: accessing invalid array index. NullPointerException: using a null reference. NumberFormatException: invalid string to number conversion. ClassCastException: invalid type casting. The 2016 exam asked about exception handling with Scanner and division.",
        code: `// Common exceptions\nint x = 5 / 0;                    // ArithmeticException\nint[] arr = new int[3]; arr[10] = 5; // ArrayIndexOutOfBoundsException\nString s = null; s.length();       // NullPointerException\nInteger.parseInt("abc");          // NumberFormatException`,
      },
    ],
    quiz: [
      { text: "Explain the purpose of exception handling.", options: ["To prevent compilation errors", "To handle runtime errors gracefully without crashing", "To speed up code execution", "To create new data types"], answer: 1, explanation: "Exception handling allows programs to deal with unexpected errors gracefully, continuing execution or failing safely.", source: "CSC 2000 Final Exam 2015 · Q2a" },
      { text: "What is the finally block?", options: ["Runs only when exception occurs", "Runs only when no exception occurs", "Always executes regardless of exceptions", "Optional and rarely used"], answer: 2, explanation: "The finally block ALWAYS executes — whether an exception occurred, was caught, or wasn't caught. Useful for cleanup." },
      { text: "Difference between checked and unchecked exceptions?", options: ["No difference", "Checked: compile-time enforcement. Unchecked: runtime only", "Checked: runtime only. Unchecked: compile-time", "Checked are more serious than unchecked"], answer: 1, explanation: "Checked exceptions must be caught or declared (compiler enforces). Unchecked (RuntimeException) don't require explicit handling." },
      { text: "What exception does `5 / 0` cause?", options: ["NullPointerException", "ArithmeticException", "NumberFormatException", "No exception"], answer: 1, explanation: "Integer division by zero throws ArithmeticException. Note: 5.0/0 gives Infinity, not an exception (floating-point)." },
      { text: "What is the throws keyword used for?", options: ["To throw an exception manually", "To declare that a method might throw an exception", "To catch an exception", "To create a new exception type"], answer: 1, explanation: "throws in a method signature declares which checked exceptions the method might throw. Callers must handle or declare them." },
      { text: "Can you have multiple catch blocks?", options: ["No, only one", "Yes, for different exception types", "Only two catch blocks", "Only for checked exceptions"], answer: 1, explanation: "You can have multiple catch blocks to handle different exception types. Java matches the first compatible catch block." },
      { text: "What is `throw` used for?", options: ["Declaring exceptions in method signature", "Manually throwing an exception", "Catching an exception", "Ignoring an exception"], answer: 1, explanation: "throw creates and throws an exception object. Example: throw new IllegalArgumentException(\"Invalid input\");" },
      { text: "Is RuntimeException checked or unchecked?", options: ["Checked", "Unchecked", "Both", "Neither"], answer: 1, explanation: "RuntimeException and its subclasses are unchecked. The compiler doesn't require explicit handling." },
      { text: "What happens if an exception is not caught?", options: ["Program continues normally", "Program crashes with stack trace", "The exception is ignored", "A default value is returned"], answer: 1, explanation: "If an exception propagates up without being caught, the program terminates and prints a stack trace." },
      { text: "What common exception occurs with invalid array access?", options: ["NullPointerException", "ArithmeticException", "ArrayIndexOutOfBoundsException", "IllegalStateException"], answer: 2, explanation: "Accessing an array with an invalid index (negative or >= length) throws ArrayIndexOutOfBoundsException." },
      { text: "In try-catch-finally, when does finally NOT execute?", options: ["When an exception occurs", "When no exception occurs", "When System.exit() is called", "When catch returns a value"], answer: 2, explanation: "finally executes in almost all cases. The rare exception is System.exit() which terminates the JVM immediately." },
    ],
    flashcards: [
      { term: "try block", definition: "Contains code that might throw an exception." },
      { term: "catch block", definition: "Handles a specific exception type if it occurs in the try block." },
      { term: "finally block", definition: "Always executes regardless of exceptions. Used for cleanup." },
      { term: "Checked exception", definition: "Must be caught or declared. Compiler enforces handling. (IOException, SQLException)" },
      { term: "Unchecked exception", definition: "RuntimeException subclass. Compiler doesn't enforce handling. (ArithmeticException, NullPointerException)" },
      { term: "throw", definition: "Manually throws an exception object. Used inside methods." },
      { term: "throws", definition: "Declares that a method might throw an exception. Used in method signature." },
    ],
  },
  {
    id: "threads",
    icon: "🔀",
    title: "Threads & Multithreading",
    subtitle: "Thread lifecycle, synchronization & deadlock avoidance",
    color: "#14b8a6",
    concepts: [
      {
        title: "What is Multithreading?",
        content:
          "Multithreading allows a Java program to execute multiple threads concurrently, enabling better CPU utilization and responsiveness. A thread is the smallest unit of execution within a process. Java has built-in support for multithreading through the Thread class and Runnable interface. The 2016 exam asked for a brief description of multithreading.",
        code: `// Way 1: Extend Thread class\nclass MyThread extends Thread {\n    public void run() {\n        System.out.println("Running in: " + getName());\n    }\n}\nMyThread t = new MyThread();\nt.start();  // creates new thread\n\n// Way 2: Implement Runnable\nclass MyTask implements Runnable {\n    public void run() {\n        System.out.println("Running task");\n    }\n}\nThread t2 = new Thread(new MyTask());\nt2.start();`,
        tip: "Two ways to create threads: extends Thread or implements Runnable. Runnable is preferred — allows extending another class.",
        tipType: "info",
      },
      {
        title: "Thread States/Lifecycle",
        content:
          "A Java thread goes through several states: NEW (created but not started), RUNNABLE (ready to run, may be executing), BLOCKED (waiting for a lock), WAITING (waiting indefinitely for another thread), TIMED_WAITING (waiting with a timeout), and TERMINATED (finished execution). The 2018 and 2019 exams both asked about thread state transitioning.",
        visual: <DiagramView diagramId="thread-lifecycle" color="#14b8a6" />,
        code: `Thread t = new Thread(task); // NEW\nt.start();                   // → RUNNABLE\n\n// Inside run():\nThread.sleep(1000);          // → TIMED_WAITING\nobj.wait();                   // → WAITING\nsynchronized(lock) { ... }   // may → BLOCKED\n// run() completes             // → TERMINATED`,
        tip: "Thread lifecycle states: NEW → RUNNABLE → BLOCKED/WAITING/TIMED_WAITING → TERMINATED. This was asked in 2018 and 2019 exams!",
        tipType: "exam",
      },
      {
        title: "Synchronization",
        content:
          "When multiple threads access shared data, race conditions can occur. The synchronized keyword ensures only one thread can execute a synchronized method/block at a time for a given object. This prevents data corruption. The 2014 and 2016 exams asked about synchronized methods and the Buffer problem.",
        code: `public class Buffer {\n    private int[] data = new int[6];\n    private int index = 0;\n\n    // Only one thread can execute this at a time\n    public synchronized void add(int value) {\n        if (index < data.length) {\n            data[index] = value;\n            index++;\n        }\n    }\n\n    public synchronized void printArray() {\n        for (int v : data) System.out.println(v);\n    }\n}`,
        tip: "synchronized = only one thread at a time. Prevents race conditions on shared data.",
        tipType: "info",
      },
      {
        title: "Deadlock & Avoidance",
        content:
          "Deadlock occurs when two or more threads are blocked forever, each waiting for a resource held by the other. Ways to avoid deadlock: (1) Resource ordering — always acquire locks in the same order. (2) Timeouts — use tryLock() with timeout. (3) Minimize lock scope — hold locks for the shortest time possible. (4) Avoid nested locks.",
        code: `// DEADLOCK example (AVOID THIS!)\n// Thread 1: locks A, then tries to lock B\n// Thread 2: locks B, then tries to lock A\n// → Both wait forever!\n\n// AVOIDANCE: Always lock in same order\nsynchronized(lockA) {\n    synchronized(lockB) {\n        // do work\n    }\n}\n// All threads should lock A before B, never the reverse`,
        tip: "Deadlock = threads waiting forever for each other's resources. Avoid by consistent lock ordering.",
        tipType: "exam",
      },
      {
        title: "Immutable Classes & this vs this()",
        content:
          "An immutable class cannot be modified after creation. To make a class immutable: make fields private and final, don't provide setters, don't leak mutable references. String and Integer are examples from the JDK. Also, this refers to the current object, while this() calls another constructor in the same class.",
        code: `// Immutable class\npublic final class Student {\n    private final String name;  // final = can't be reassigned\n    private final int id;\n\n    public Student(String name, int id) {\n        this.name = name;\n        this.id = id;\n    }\n\n    // Only getters, no setters!\n    public String getName() { return name; }\n    public int getId() { return id; }\n}`,
        tip: "Immutable examples: String, Integer, BigDecimal. Make fields final, no setters, class final.",
        tipType: "exam",
      },
    ],
    quiz: [
      { text: "Give a brief description of multithreading.", options: ["Executing multiple programs at once", "Executing multiple threads concurrently within a program", "Running code in sequence", "A type of loop structure"], answer: 1, explanation: "Multithreading allows concurrent execution of multiple threads within a single program, enabling better CPU utilization.", source: "CSC 2000 Final Exam 2016 · Q7" },
      { text: "What are the two ways to create a thread in Java?", options: ["implements Thread / extends Runnable", "extends Thread / implements Runnable", "new Thread() / create Thread()", "implements Callable / extends Future"], answer: 1, explanation: "You can either extend the Thread class and override run(), or implement the Runnable interface and pass it to a Thread constructor." },
      { text: "What is deadlock?", options: ["A thread that runs forever", "Circular dependency where threads wait forever for each other's resources", "A synchronized method", "A thread that has terminated"], answer: 1, explanation: "Deadlock occurs when two or more threads are blocked forever, each waiting for a resource held by the other.", source: "CSC 2000 Final Exam 2016 · Q3" },
      { text: "What does `synchronized` do?", options: ["Makes a method static", "Ensures only one thread can execute the method/block at a time", "Creates a new thread", "Pauses all threads"], answer: 1, explanation: "synchronized ensures mutual exclusion — only one thread can execute a synchronized method/block for a given object at a time." },
      { text: "What is an immutable class?", options: ["A class that can be modified freely", "A class whose objects cannot be changed after creation", "An abstract class", "A final class"], answer: 1, explanation: "Immutable objects cannot be modified after creation. All fields are final and no setters are provided.", source: "CSC 2000 Final Exam 2016 · Q5" },
      { text: "Give TWO examples of immutable classes from the JDK.", options: ["ArrayList, HashMap", "String, Integer", "StringBuilder, Thread", "Scanner, Random"], answer: 1, explanation: "String and Integer are both immutable. Once created, their values cannot be changed.", source: "CSC 2000 Final Exam 2016 · Q5" },
      { text: "What are the thread states in Java?", options: ["START, RUN, STOP", "NEW, RUNNABLE, BLOCKED, WAITING, TIMED_WAITING, TERMINATED", "OPEN, ACTIVE, CLOSED", "CREATE, EXECUTE, DESTROY"], answer: 1, explanation: "Java threads have 6 states: NEW, RUNNABLE, BLOCKED, WAITING, TIMED_WAITING, TERMINATED.", source: "CSC 2000 Final Exam 2018/2019" },
      { text: "What does `start()` vs `run()` do?", options: ["Same thing", "start() creates new thread; run() executes in current thread", "run() creates new thread; start() executes in current", "Both create new threads"], answer: 1, explanation: "start() creates a NEW thread and calls run(). Calling run() directly executes in the current thread — no new thread is created." },
      { text: "What is `this` vs `this()`?", options: ["Same thing", "this = current object reference; this() = calls another constructor", "this = constructor call; this() = object reference", "this is for static; this() is for instance"], answer: 1, explanation: "this refers to the current object. this() calls another constructor in the same class (must be first statement).", source: "CSC 2000 Final Exam 2016 · Q4" },
      { text: "How can deadlock be avoided?", options: ["Using more threads", "Consistent lock ordering and minimizing lock scope", "Removing synchronized keywords", "Using only one thread"], answer: 1, explanation: "Avoid deadlock by: always acquiring locks in the same order, using timeouts, minimizing lock scope, and avoiding nested locks.", source: "CSC 2000 Final Exam 2016 · Q3" },
      { text: "What state is a thread in after `new Thread()` but before `start()`?", options: ["RUNNABLE", "BLOCKED", "NEW", "TERMINATED"], answer: 2, explanation: "After creating a Thread object but before calling start(), the thread is in the NEW state." },
    ],
    flashcards: [
      { term: "Thread", definition: "Smallest unit of execution. Created by extending Thread or implementing Runnable." },
      { term: "start() vs run()", definition: "start() creates new thread and calls run(). run() directly executes in current thread." },
      { term: "Thread States", definition: "NEW → RUNNABLE → BLOCKED/WAITING/TIMED_WAITING → TERMINATED" },
      { term: "synchronized", definition: "Only one thread can execute at a time for a given object. Prevents race conditions." },
      { term: "Deadlock", definition: "Threads waiting forever for each other's resources. Avoid by consistent lock ordering." },
      { term: "Immutable class", definition: "Cannot be modified after creation. Fields are final, no setters. Examples: String, Integer." },
      { term: "this vs this()", definition: "this = current object reference. this() = calls another constructor (must be first line)." },
      { term: "Runnable", definition: "Interface with run() method. Preferred over extending Thread — allows extending another class." },
    ],
  },
];

// ─── Helper Components ─────────────────────────────────────────────────

function CodeBlock({ code }: { code: string }) {
  const highlightCode = (raw: string) => {
    const lines = raw.split("\n");
    return lines.map((line, i) => {
      let highlighted = line
        .replace(/\/\/.*$/gm, '<span class="code-comment">$&</span>')
        .replace(/\b(public|private|protected|static|final|abstract|void|int|double|boolean|char|String|class|interface|extends|implements|new|return|if|else|for|while|do|switch|case|break|continue|default|try|catch|finally|throw|throws|synchronized|this|super|null|true|false|import|package|override)\b/g, '<span class="code-keyword">$1</span>')
        .replace(/\b(\d+\.?\d*)\b/g, '<span class="code-number">$1</span>')
        .replace(/"([^"]*)"/g, '<span class="code-string">"$1"</span>');
      return (
        <div key={i} className="flex">
          <span className="w-8 text-right pr-4 text-slate-600 select-none text-xs">
            {i + 1}
          </span>
          <span dangerouslySetInnerHTML={{ __html: highlighted }} />
        </div>
      );
    });
  };

  return (
    <div className="rounded-lg overflow-hidden my-4 border border-slate-700/50">
      <div className="bg-slate-800/80 px-4 py-2 flex items-center justify-between">
        <span className="text-xs text-slate-400 font-mono">Java</span>
        <button
          onClick={() => navigator.clipboard.writeText(code)}
          className="text-xs text-slate-400 hover:text-cyan-400 transition-colors"
        >
          Copy
        </button>
      </div>
      <pre className="bg-slate-900/80 p-4 overflow-x-auto text-sm font-mono leading-relaxed text-slate-200">
        {highlightCode(code)}
      </pre>
    </div>
  );
}

function TipBox({ tip, type }: { tip: string; type: string }) {
  const styles = {
    info: "border-l-cyan-500 bg-cyan-500/10 text-cyan-200",
    warning: "border-l-amber-500 bg-amber-500/10 text-amber-200",
    success: "border-l-emerald-500 bg-emerald-500/10 text-emerald-200",
    exam: "border-l-purple-500 bg-purple-500/10 text-purple-200",
  };
  const labels = {
    info: "Note",
    warning: "Watch Out",
    success: "Key Point",
    exam: "Exam Tip",
  };
  return (
    <div className={`border-l-4 p-4 rounded-r-lg my-4 ${styles[type as keyof typeof styles] || styles.info}`}>
      <span className="text-xs font-bold uppercase tracking-wider">{labels[type as keyof typeof labels] || "Note"}:</span>{" "}
      <span dangerouslySetInnerHTML={{ __html: tip.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>").replace(/`(.*?)`/g, "<code class='bg-black/30 px-1 rounded text-sm'>$1</code>") }} />
    </div>
  );
}

function Confetti() {
  const colors = ["#06b6d4", "#8b5cf6", "#10b981", "#f59e0b", "#ec4899", "#ef4444"];
  return (
    <div className="pointer-events-none fixed inset-0 z-50">
      {Array.from({ length: 50 }).map((_, i) => (
        <div
          key={i}
          className="confetti-piece"
          style={{
            left: `${Math.random() * 100}%`,
            backgroundColor: colors[i % colors.length],
            animationDelay: `${Math.random() * 2}s`,
            borderRadius: Math.random() > 0.5 ? "50%" : "0",
            width: `${6 + Math.random() * 8}px`,
            height: `${6 + Math.random() * 8}px`,
          }}
        />
      ))}
    </div>
  );
}

// ─── Landing Page ──────────────────────────────────────────────────────

function LandingPage({ onSelectTopic }: { onSelectTopic: (id: string) => void }) {
  const [visible, setVisible] = useState(true);

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden py-20 px-4">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-purple-500/5 to-transparent" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
        <div className="relative max-w-4xl mx-auto text-center">
          <div className={`transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <div className="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full px-4 py-1.5 mb-6">
              <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
              <span className="text-cyan-300 text-sm font-mono">CSC 2000 · University of Zambia</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-4" style={{ fontFamily: "var(--font-space)" }}>
              <span className="gradient-text">Study Hub</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-300 mb-2" style={{ fontFamily: "var(--font-space)" }}>
              Master Java Programming
            </p>
            <p className="text-slate-400 max-w-2xl mx-auto mb-8">
              Interactive lessons, past paper quizzes, flashcards & code tracing — built from actual CSC 2000 exams from 2013-2022.
            </p>
            <div className="flex flex-wrap gap-4 justify-center text-sm">
              <div className="glass rounded-lg px-4 py-2 flex items-center gap-2">
                <span className="text-cyan-400 font-bold">{TOPICS.length}</span>
                <span className="text-slate-300">Topics</span>
              </div>
              <div className="glass rounded-lg px-4 py-2 flex items-center gap-2">
                <span className="text-purple-400 font-bold">{TOPICS.reduce((a, t) => a + t.quiz.length, 0)}</span>
                <span className="text-slate-300">Quiz Questions</span>
              </div>
              <div className="glass rounded-lg px-4 py-2 flex items-center gap-2">
                <span className="text-emerald-400 font-bold">{TOPICS.reduce((a, t) => a + t.flashcards.length, 0)}</span>
                <span className="text-slate-300">Flashcards</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Topic Grid */}
      <section className="max-w-6xl mx-auto px-4 pb-20">
        <h2 className="text-2xl font-bold mb-8 text-center text-slate-200" style={{ fontFamily: "var(--font-space)" }}>
          Choose a Topic
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {TOPICS.map((topic, i) => (
            <button
              key={topic.id}
              onClick={() => onSelectTopic(topic.id)}
              className={`group glass rounded-xl p-6 text-left transition-all duration-300 hover:scale-[1.02] hover:border-opacity-50 animate-slide-up cursor-pointer`}
              style={{ animationDelay: `${i * 0.08}s`, borderColor: `${topic.color}30` }}
            >
              <div
                className="w-12 h-12 rounded-lg flex items-center justify-center text-2xl mb-4"
                style={{ background: `${topic.color}15` }}
              >
                {topic.icon}
              </div>
              <h3 className="font-bold text-slate-100 mb-1" style={{ fontFamily: "var(--font-space)" }}>
                {topic.title}
              </h3>
              <p className="text-sm text-slate-400 mb-3 line-clamp-2">{topic.subtitle}</p>
              <div className="flex items-center gap-3 text-xs text-slate-500">
                <span className="flex items-center gap-1">
                  <span style={{ color: topic.color }}>{topic.quiz.length}</span> Qs
                </span>
                <span className="flex items-center gap-1">
                  <span style={{ color: topic.color }}>{topic.flashcards.length}</span> Cards
                </span>
              </div>
              <div
                className="mt-4 text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ color: topic.color }}
              >
                Start Learning →
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}

// ─── Topic Page ────────────────────────────────────────────────────────

function TopicPage({ topic, onBack }: { topic: Topic; onBack: () => void }) {
  const [activeTab, setActiveTab] = useState<"concepts" | "quiz" | "flashcards" | "trace">("concepts");
  const tabs = [
    { id: "concepts" as const, label: "Concepts", icon: "📖" },
    { id: "quiz" as const, label: "Quiz", icon: "✅" },
    { id: "flashcards" as const, label: "Flashcards", icon: "🃏" },
    ...(topic.codeTrace ? [{ id: "trace" as const, label: "Code Trace", icon: "🔍" }] : []),
  ];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="relative overflow-hidden border-b border-slate-700/50">
        <div className="absolute inset-0 bg-gradient-to-r opacity-10" style={{ background: `linear-gradient(135deg, ${topic.color}20, transparent)` }} />
        <div className="relative max-w-4xl mx-auto px-4 py-8">
          <button
            onClick={onBack}
            className="text-slate-400 hover:text-white transition-colors mb-4 flex items-center gap-2 text-sm"
          >
            ← All Topics
          </button>
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl flex items-center justify-center text-3xl" style={{ background: `${topic.color}15` }}>
              {topic.icon}
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white" style={{ fontFamily: "var(--font-space)" }}>
                {topic.title}
              </h1>
              <p className="text-slate-400">{topic.subtitle}</p>
            </div>
          </div>
        </div>
      </header>

      {/* Tabs */}
      <div className="sticky top-0 z-30 glass-strong border-b border-slate-700/50">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex gap-1 overflow-x-auto py-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? "text-white"
                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-700/50"
                }`}
                style={activeTab === tab.id ? { background: `${topic.color}20`, color: topic.color } : {}}
              >
                <span className="mr-1.5">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        {activeTab === "concepts" && <ConceptsView topic={topic} />}
        {activeTab === "quiz" && <QuizView topic={topic} />}
        {activeTab === "flashcards" && <FlashcardsView topic={topic} />}
        {activeTab === "trace" && topic.codeTrace && <CodeTraceView trace={topic.codeTrace} color={topic.color} />}
      </div>
    </div>
  );
}

// ─── Concepts View ─────────────────────────────────────────────────────

function ConceptsView({ topic }: { topic: Topic }) {
  return (
    <div className="space-y-8">
      {topic.concepts.map((concept, i) => (
        <section key={i} className="animate-slide-up" style={{ animationDelay: `${i * 0.1}s` }}>
          <div className="glass rounded-xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <span
                className="text-xs font-mono font-bold px-2 py-1 rounded"
                style={{ background: `${topic.color}15`, color: topic.color }}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <h2 className="text-xl font-bold text-white" style={{ fontFamily: "var(--font-space)" }}>
                {concept.title}
              </h2>
            </div>
            <p className="text-slate-300 leading-relaxed mb-4">{concept.content}</p>
            {concept.visual && <div className="mb-4">{concept.visual}</div>}
            {concept.code && <CodeBlock code={concept.code} />}
            {concept.tip && <TipBox tip={concept.tip} type={concept.tipType || "info"} />}
          </div>
        </section>
      ))}
    </div>
  );
}

// ─── Quiz View ─────────────────────────────────────────────────────────

function QuizView({ topic }: { topic: Topic }) {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [quizKey, setQuizKey] = useState(0);
  const questions = topic.quiz;

  const handleNext = useCallback(() => {
    if (current + 1 >= questions.length) {
      const newScore = selectedIdx === questions[current].answer ? score + 1 : score;
      if (newScore === questions.length) {
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 3500);
      }
      setFinished(true);
      return;
    }
    setCurrent((c) => c + 1);
    setAnswered(false);
    setSelectedIdx(null);
  }, [current, questions, score, selectedIdx]);

  const handleSelect = useCallback(
    (idx: number) => {
      if (answered) return;
      setAnswered(true);
      setSelectedIdx(idx);
      if (idx === questions[current].answer) {
        setScore((s) => s + 1);
      }
    },
    [answered, current, questions]
  );

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (finished) return;
      if (!answered && e.key >= "1" && e.key <= "4") {
        handleSelect(parseInt(e.key) - 1);
      } else if (answered && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        handleNext();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [answered, finished, handleNext, handleSelect]);

  const restart = () => {
    setCurrent(0);
    setScore(0);
    setAnswered(false);
    setSelectedIdx(null);
    setFinished(false);
    setShowConfetti(false);
    setQuizKey((k) => k + 1);
  };

  if (finished) {
    const pct = Math.round((score / questions.length) * 100);
    const messages = pct === 100 ? "Perfect Score! You've mastered this topic! 🏆" : pct >= 80 ? "Great job! You know this well! 🌟" : pct >= 60 ? "Good effort! Review the concepts you missed." : pct >= 40 ? "Keep practicing! Re-read the concepts." : "Don't give up! Review the concepts and try again.";
    return (
      <div key={quizKey}>
        {showConfetti && <Confetti />}
        <div className="glass rounded-xl p-8 text-center animate-slide-up">
          <div className="text-6xl font-bold mb-2 gradient-text" style={{ fontFamily: "var(--font-space)" }}>
            {score}/{questions.length}
          </div>
          <div className="text-slate-400 mb-2">{pct}% Correct</div>
          <div className="w-full bg-slate-700 rounded-full h-3 mb-6 max-w-xs mx-auto">
            <div
              className="h-3 rounded-full transition-all duration-1000"
              style={{ width: `${pct}%`, background: pct >= 80 ? "#10b981" : pct >= 50 ? "#f59e0b" : "#ef4444" }}
            />
          </div>
          <p className="text-lg text-slate-200 mb-6">{messages}</p>
          <button
            onClick={restart}
            className="px-6 py-3 rounded-lg font-semibold text-sm transition-all hover:scale-105"
            style={{ background: topic.color, color: "#0f172a" }}
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  const q = questions[current];
  return (
    <div key={quizKey}>
      {/* Progress */}
      <div className="flex gap-1 mb-6">
        {questions.map((_, i) => (
          <div
            key={i}
            className="h-1.5 flex-1 rounded-full transition-all"
            style={{
              background: i < current ? topic.color : i === current ? `${topic.color}80` : "#334155",
            }}
          />
        ))}
      </div>

      <div className="glass rounded-xl p-6 animate-fade-in" key={current}>
        {/* Source tag */}
        {q.source && (
          <div className="inline-flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded-md mb-4" style={{ background: `${topic.color}15`, color: topic.color }}>
            <span>📄</span> {q.source}
          </div>
        )}

        {/* Question */}
        <h3 className="text-lg font-semibold text-white mb-3">
          Q{current + 1}. {q.text}
        </h3>

        {q.code && <CodeBlock code={q.code} />}

        {/* Options */}
        <div className="grid gap-3 mb-4">
          {q.options.map((opt, i) => {
            let optStyle = "border-slate-600 hover:border-slate-500";
            if (answered) {
              if (i === q.answer) optStyle = "border-emerald-500 bg-emerald-500/10";
              else if (i === selectedIdx) optStyle = "border-red-500 bg-red-500/10";
            }
            return (
              <button
                key={i}
                onClick={() => handleSelect(i)}
                disabled={answered}
                className={`text-left p-4 rounded-lg border-2 transition-all font-mono text-sm ${optStyle} ${
                  answered ? "cursor-default" : "cursor-pointer hover:bg-slate-700/30"
                }`}
              >
                <span className="text-slate-500 mr-2">{String.fromCharCode(65 + i)}.</span>
                {opt}
                {answered && i === q.answer && <span className="float-right text-emerald-400">✓</span>}
                {answered && i === selectedIdx && i !== q.answer && <span className="float-right text-red-400">✗</span>}
              </button>
            );
          })}
        </div>

        {/* Feedback */}
        {answered && (
          <div className={`p-4 rounded-lg mb-4 animate-slide-up ${selectedIdx === q.answer ? "bg-emerald-500/10 border-l-4 border-emerald-500 text-emerald-200" : "bg-red-500/10 border-l-4 border-red-500 text-red-200"}`}>
            <p className="text-sm">{selectedIdx === q.answer ? "✓ Correct! " : "✗ Not quite. "}{q.explanation}</p>
          </div>
        )}

        {/* Next button */}
        {answered && (
          <button
            onClick={handleNext}
            className="px-6 py-2.5 rounded-lg font-semibold text-sm transition-all hover:scale-105"
            style={{ background: topic.color, color: "#0f172a" }}
          >
            {current + 1 < questions.length ? "Next Question →" : "See My Score"}
          </button>
        )}

        <p className="text-xs text-slate-500 mt-3">Press 1-4 to answer, Enter for next</p>
      </div>
    </div>
  );
}

// ─── Flashcards View ───────────────────────────────────────────────────

function FlashcardsView({ topic }: { topic: Topic }) {
  const [flipped, setFlipped] = useState<Set<number>>(new Set());
  const [currentCard, setCurrentCard] = useState(0);
  const cards = topic.flashcards;

  const toggleFlip = (i: number) => {
    setFlipped((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  };

  const nextCard = () => {
    setCurrentCard((c) => (c + 1) % cards.length);
    setFlipped((prev) => {
      const next = new Set(prev);
      next.delete(currentCard);
      return next;
    });
  };

  const prevCard = () => {
    setCurrentCard((c) => (c - 1 + cards.length) % cards.length);
    setFlipped((prev) => {
      const next = new Set(prev);
      next.delete(currentCard);
      return next;
    });
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-4">
        <p className="text-slate-400 text-sm">Click a card to flip it. Learn the key terms!</p>
      </div>

      {/* Current Card - Large View */}
      <div className="flip-card mx-auto" style={{ height: "280px", maxWidth: "500px" }}>
        <div className={`flip-card-inner ${flipped.has(currentCard) ? "flipped" : ""}`} onClick={() => toggleFlip(currentCard)}>
          <div className="flip-card-front glass-strong cursor-pointer" style={{ borderColor: `${topic.color}30` }}>
            <span className="text-xs font-mono uppercase tracking-widest mb-4 block" style={{ color: topic.color }}>Term</span>
            <span className="text-2xl font-bold text-white" style={{ fontFamily: "var(--font-space)" }}>
              {cards[currentCard]?.term}
            </span>
            <span className="text-xs text-slate-500 mt-4 block">Click to flip</span>
          </div>
          <div className="flip-card-back glass-strong cursor-pointer" style={{ borderColor: `${topic.color}30`, background: `${topic.color}10` }}>
            <span className="text-xs font-mono uppercase tracking-widest mb-4 block" style={{ color: topic.color }}>Definition</span>
            <span className="text-base text-slate-200 text-center leading-relaxed">
              {cards[currentCard]?.definition}
            </span>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-center gap-4">
        <button onClick={prevCard} className="px-4 py-2 glass rounded-lg text-sm hover:bg-slate-700/50 transition-colors">
          ← Prev
        </button>
        <span className="text-sm text-slate-400">
          {currentCard + 1} / {cards.length}
        </span>
        <button onClick={nextCard} className="px-4 py-2 glass rounded-lg text-sm hover:bg-slate-700/50 transition-colors">
          Next →
        </button>
      </div>

      {/* Card Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 mt-6">
        {cards.map((card, i) => (
          <button
            key={i}
            onClick={() => { setCurrentCard(i); toggleFlip(i); }}
            className={`p-3 rounded-lg text-left text-xs transition-all hover:scale-105 ${
              i === currentCard ? "glass-strong" : "glass"
            } ${flipped.has(i) ? "glass-strong" : ""}`}
            style={i === currentCard ? { borderColor: `${topic.color}40`, border: `1px solid ${topic.color}40` } : {}}
          >
            <div className="font-semibold text-slate-200 mb-1 truncate">{card.term}</div>
            {flipped.has(i) && <div className="text-slate-400 line-clamp-2">{card.definition}</div>}
          </button>
        ))}
      </div>
    </div>
  );
}

// ─── Code Trace View ───────────────────────────────────────────────────

function CodeTraceView({ trace, color }: { trace: CodeTrace; color: string }) {
  const [step, setStep] = useState(0);
  const codeLines = trace.code.split("\n");

  return (
    <div className="space-y-6">
      <div className="text-center mb-2">
        <p className="text-slate-400 text-sm">Step through the code execution to understand how it runs line by line!</p>
      </div>

      {/* Code with line highlighting */}
      <div className="glass rounded-xl overflow-hidden">
        <div className="bg-slate-800/80 px-4 py-2 flex items-center gap-2">
          <span className="text-xs text-slate-400 font-mono">Code Trace</span>
        </div>
        <pre className="p-4 text-sm font-mono leading-loose">
          {codeLines.map((line, i) => (
            <div
              key={i}
              className={`px-3 -mx-1 rounded transition-all ${
                step < trace.steps.length && trace.steps[step].line === i + 1
                  ? "bg-cyan-500/10 border-l-2 border-cyan-400"
                  : ""
              }`}
            >
              <span className="inline-block w-8 text-right pr-3 text-slate-600 text-xs">{i + 1}</span>
              <span className="text-slate-200">{line}</span>
            </div>
          ))}
        </pre>
      </div>

      {/* Step info */}
      {step < trace.steps.length && (
        <div className="glass rounded-xl p-4 animate-fade-in" key={step}>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xs font-mono font-bold px-2 py-1 rounded" style={{ background: `${color}15`, color }}>
              Step {step + 1}/{trace.steps.length}
            </span>
            <span className="text-sm text-slate-300">Line {trace.steps[step].line}</span>
          </div>

          {/* Variables */}
          {Object.keys(trace.steps[step].vars).length > 0 && (
            <div className="mb-3">
              <span className="text-xs text-slate-500 uppercase tracking-wider">Variables:</span>
              <div className="flex flex-wrap gap-2 mt-1">
                {Object.entries(trace.steps[step].vars).map(([k, v]) => (
                  <span key={k} className="font-mono text-xs bg-slate-700/50 px-2 py-1 rounded">
                    <span className="text-purple-300">{k}</span> = <span className="text-amber-300">{v}</span>
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Output */}
          {trace.steps[step].output && (
            <div className="mb-3">
              <span className="text-xs text-slate-500 uppercase tracking-wider">Output:</span>
              <div className="font-mono text-sm text-emerald-300 mt-1">{trace.steps[step].output}</div>
            </div>
          )}

          {/* Note */}
          <p className="text-sm text-slate-300">{trace.steps[step].note}</p>
        </div>
      )}

      {step >= trace.steps.length && (
        <div className="glass rounded-xl p-6 text-center animate-fade-in">
          <p className="text-emerald-400 font-semibold text-lg mb-2">Trace Complete!</p>
          <p className="text-slate-400 text-sm">You've stepped through the entire code execution.</p>
        </div>
      )}

      {/* Navigation */}
      <div className="flex items-center justify-center gap-4">
        <button
          onClick={() => setStep((s) => Math.max(0, s - 1))}
          disabled={step === 0}
          className="px-4 py-2 glass rounded-lg text-sm hover:bg-slate-700/50 transition-colors disabled:opacity-30"
        >
          ← Prev Step
        </button>
        <span className="text-sm text-slate-400">
          {step + 1} / {trace.steps.length + 1}
        </span>
        <button
          onClick={() => setStep((s) => Math.min(trace.steps.length, s + 1))}
          disabled={step >= trace.steps.length}
          className="px-4 py-2 glass rounded-lg text-sm hover:bg-slate-700/50 transition-colors disabled:opacity-30"
        >
          Next Step →
        </button>
      </div>

      <div className="flex justify-center">
        <button
          onClick={() => setStep(0)}
          className="text-xs text-slate-500 hover:text-slate-300 transition-colors"
        >
          Reset Trace
        </button>
      </div>
    </div>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────

export default function Home() {
  const [currentView, setCurrentView] = useState<"landing" | "topic">("landing");
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);

  const selectedTopic = TOPICS.find((t) => t.id === selectedTopicId);

  const handleSelectTopic = (id: string) => {
    setSelectedTopicId(id);
    setCurrentView("topic");
    window.scrollTo(0, 0);
  };

  const handleBack = () => {
    setCurrentView("landing");
    setSelectedTopicId(null);
    window.scrollTo(0, 0);
  };

  return (
    <main className="min-h-screen bg-[#0f172a]">
      {currentView === "landing" ? (
        <LandingPage onSelectTopic={handleSelectTopic} />
      ) : selectedTopic ? (
        <TopicPage topic={selectedTopic} onBack={handleBack} />
      ) : null}

      {/* Footer */}
      <footer className="border-t border-slate-800 py-8 px-4 text-center">
        <p className="text-sm text-slate-500 font-mono">
          <span className="text-cyan-400">CSC 2000</span> · University of Zambia · Computer Programming · Study Hub
        </p>
        <p className="text-xs text-slate-600 mt-2">
          Based on past papers from 2013-2022 · Built for exam preparation
        </p>
      </footer>
    </main>
  );
}
