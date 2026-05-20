import re

with open("src/data.js", "r") as f:
    content = f.read()

new_4_1 = """  {
    "id": "4.1_1",
    "chapter": "4.1",
    "sub_chapter": "Focus",
    "exercise_number": 1,
    "instruction": "Copy and complete the workings to solve these equations.",
    "sub_tasks": [
      {
        "id": "4.1_1a",
        "label": "1a",
        "text": "Solve: 2x - 6 = 10. Step 1: 2x = 10 + 6. Step 2: 2x = 16. What is x?",
        "options": ["8", "16", "4", "12"],
        "correct_answer": "8",
        "explanation": "2x = 16, so x = 16 / 2 = 8."
      },
      {
        "id": "4.1_1b",
        "label": "1b",
        "text": "Solve: 4(3x + 2) = 32. Step 1: 12x + 8 = 32. Step 2: 12x = 24. What is x?",
        "options": ["2", "4", "3", "8"],
        "correct_answer": "2",
        "explanation": "12x = 24, so x = 24 / 12 = 2."
      },
      {
        "id": "4.1_1c",
        "label": "1c",
        "text": "Solve: y/2 - 3 = 1. Step 1: y/2 = 1 + 3. Step 2: y/2 = 4. What is y?",
        "options": ["8", "2", "6", "4"],
        "correct_answer": "8",
        "explanation": "y/2 = 4, so y = 4 * 2 = 8."
      },
      {
        "id": "4.1_1d",
        "label": "1d",
        "text": "Solve: 5y + 3 = 9 + 2y. Step 1: 5y - 2y = 9 - 3. Step 2: 3y = 6. What is y?",
        "options": ["2", "3", "6", "9"],
        "correct_answer": "2",
        "explanation": "3y = 6, so y = 6 / 3 = 2."
      }
    ]
  },
  {
    "id": "4.1_2",
    "chapter": "4.1",
    "sub_chapter": "Focus",
    "exercise_number": 2,
    "instruction": "Copy and complete the workings to solve these equations.",
    "sub_tasks": [
      {
        "id": "4.1_2a",
        "label": "2a",
        "text": "Solve: 5 - 2x = 9. Step 1: -2x = 9 - 5. Step 2: -2x = 4. What is x?",
        "options": ["-2", "2", "-4", "4"],
        "correct_answer": "-2",
        "explanation": "-2x = 4, so x = 4 / -2 = -2."
      },
      {
        "id": "4.1_2b",
        "label": "2b",
        "text": "Solve: 6(3 - x) = 3x. Step 1: 18 - 6x = 3x. Step 2: 18 = 9x. What is x?",
        "options": ["2", "3", "6", "9"],
        "correct_answer": "2",
        "explanation": "18 = 9x, so x = 18 / 9 = 2."
      },
      {
        "id": "4.1_2c",
        "label": "2c",
        "text": "Solve: 3y/4 + 1 = 7. Step 1: 3y/4 = 6. Step 2: 3y = 24. What is y?",
        "options": ["8", "6", "12", "4"],
        "correct_answer": "8",
        "explanation": "3y = 24, so y = 24 / 3 = 8."
      },
      {
        "id": "4.1_2d",
        "label": "2d",
        "text": "Solve: 3(y + 5) = 2(20 - y). Step 1: 3y + 15 = 40 - 2y. Step 2: 5y = 25. What is y?",
        "options": ["5", "10", "15", "25"],
        "correct_answer": "5",
        "explanation": "5y = 25, so y = 25 / 5 = 5."
      }
    ]
  },
  {
    "id": "4.1_3",
    "chapter": "4.1",
    "sub_chapter": "Focus",
    "exercise_number": 3,
    "instruction": "Copy and complete the workings to solve these equations.",
    "sub_tasks": [
      {
        "id": "4.1_3a",
        "label": "3a",
        "text": "Solve: 30/x = 5. Step 1: 30 = 5x. What is x?",
        "options": ["6", "5", "10", "150"],
        "correct_answer": "6",
        "explanation": "30 = 5x, so x = 30 / 5 = 6."
      },
      {
        "id": "4.1_3b",
        "label": "3b",
        "text": "Solve: 63/(y + 1) = 9. Step 1: 63 = 9(y + 1). Step 2: 7 = y + 1. What is y?",
        "options": ["6", "7", "8", "9"],
        "correct_answer": "6",
        "explanation": "7 = y + 1, so y = 7 - 1 = 6."
      }
    ]
  },
  {
    "id": "4.1_4",
    "chapter": "4.1",
    "sub_chapter": "Practice",
    "exercise_number": 4,
    "instruction": "Solve these equations.",
    "sub_tasks": [
      {
        "id": "4.1_4a",
        "label": "4a",
        "text": "Solve: 3g - 5 = 31",
        "options": ["12", "11", "9", "13"],
        "correct_answer": "12",
        "explanation": "3g = 36, so g = 12."
      },
      {
        "id": "4.1_4b",
        "label": "4b",
        "text": "Solve: -3g - 5 = 25",
        "options": ["-10", "10", "-6", "6"],
        "correct_answer": "-10",
        "explanation": "-3g = 30, so g = -10."
      },
      {
        "id": "4.1_4c",
        "label": "4c",
        "text": "Solve: 7 + 4p = 28 + p",
        "options": ["7", "6", "8", "9"],
        "correct_answer": "7",
        "explanation": "3p = 21, so p = 7."
      },
      {
        "id": "4.1_4d",
        "label": "4d",
        "text": "Solve: -5 + 3g = 16",
        "options": ["7", "6", "8", "9"],
        "correct_answer": "7",
        "explanation": "3g = 21, so g = 7."
      },
      {
        "id": "4.1_4e",
        "label": "4e",
        "text": "Solve: 15 = 40 - 5y",
        "options": ["5", "6", "4", "3"],
        "correct_answer": "5",
        "explanation": "5y = 25, so y = 5."
      },
      {
        "id": "4.1_4f",
        "label": "4f",
        "text": "Solve: 6(y - 7) = 30",
        "options": ["12", "11", "13", "10"],
        "correct_answer": "12",
        "explanation": "y - 7 = 5, so y = 12."
      },
      {
        "id": "4.1_4g",
        "label": "4g",
        "text": "Solve: 0 = 17(15 + 5x)",
        "options": ["-3", "3", "5", "-5"],
        "correct_answer": "-3",
        "explanation": "15 + 5x = 0, so 5x = -15, which means x = -3."
      },
      {
        "id": "4.1_4h",
        "label": "4h",
        "text": "Solve: 5(x + 5) + 3(x - 2) = 3",
        "options": ["-2", "2", "-3", "3"],
        "correct_answer": "-2",
        "explanation": "5x + 25 + 3x - 6 = 3 -> 8x + 19 = 3 -> 8x = -16 -> x = -2."
      }
    ]
  },
  {
    "id": "4.1_5",
    "chapter": "4.1",
    "sub_chapter": "Practice",
    "exercise_number": 5,
    "instruction": "Here is an equation: 5(x + 3) = 10x - 20",
    "sub_tasks": [
      {
        "id": "4.1_5a",
        "label": "5a",
        "text": "Solve the equation by first multiplying out the brackets.",
        "options": ["7", "6", "8", "9"],
        "correct_answer": "7",
        "explanation": "5x + 15 = 10x - 20 -> 35 = 5x -> x = 7."
      },
      {
        "id": "4.1_5b",
        "label": "5b",
        "text": "Solve the equation by first dividing by 5.",
        "options": ["7", "6", "8", "9"],
        "correct_answer": "7",
        "explanation": "x + 3 = 2x - 4 -> 7 = x."
      }
    ]
  },
  {
    "id": "4.1_6",
    "chapter": "4.1",
    "sub_chapter": "Practice",
    "exercise_number": 6,
    "instruction": "Here is an equation: 8(x - 4) + 4(5 - x) = 0",
    "sub_tasks": [
      {
        "id": "4.1_6a",
        "label": "6a",
        "text": "Solve the equation by first multiplying out the two brackets.",
        "options": ["3", "2", "4", "5"],
        "correct_answer": "3",
        "explanation": "8x - 32 + 20 - 4x = 0 -> 4x - 12 = 0 -> 4x = 12 -> x = 3."
      },
      {
        "id": "4.1_6b",
        "label": "6b",
        "text": "Solve the equation by first dividing by 4.",
        "options": ["3", "2", "4", "5"],
        "correct_answer": "3",
        "explanation": "2(x - 4) + (5 - x) = 0 -> 2x - 8 + 5 - x = 0 -> x - 3 = 0 -> x = 3."
      }
    ]
  },
  {
    "id": "4.1_7",
    "chapter": "4.1",
    "sub_chapter": "Practice",
    "exercise_number": 7,
    "instruction": "This is part of Cain's homework. Question: Solve 5(x + 4) = 2(30 - x). Cain's Answer: 5x + 9 = 60 - 2x -> 5x - 2x = 60 + 9 -> 3x = 69 -> x = 23.",
    "sub_tasks": [
      {
        "id": "4.1_7a",
        "label": "7a",
        "text": "Use the answer, x = 23, to show that Cain's working is incorrect by evaluating both sides.",
        "options": ["135 != 14", "125 != 15", "135 != 135", "14 != 14"],
        "correct_answer": "135 != 14",
        "explanation": "LHS: 5(23+4) = 5(27) = 135. RHS: 2(30-23) = 2(7) = 14. 135 is not equal to 14."
      },
      {
        "id": "4.1_7b",
        "label": "7b",
        "text": "What is the FIRST mistake Cain made when multiplying out the brackets?",
        "options": ["5 * 4 = 9 instead of 20", "2 * 30 = 60 instead of 30", "5x - 2x = 3x instead of 7x", "x = 69 / 3 = 23 instead of 21"],
        "correct_answer": "5 * 4 = 9 instead of 20",
        "explanation": "Cain wrote 5x + 9 instead of 5x + 20."
      },
      {
        "id": "4.1_7c",
        "label": "7c",
        "text": "Work out the correct answer for x.",
        "options": ["40/7", "20/7", "10", "5"],
        "correct_answer": "40/7",
        "explanation": "5x + 20 = 60 - 2x -> 7x = 40 -> x = 40/7."
      }
    ]
  },
  {
    "id": "4.1_8",
    "chapter": "4.1",
    "sub_chapter": "Practice",
    "exercise_number": 8,
    "instruction": "Solve these equations. Check each answer by substituting the answer back into the equation.",
    "sub_tasks": [
      {
        "id": "4.1_8a",
        "label": "8a",
        "text": "Solve: 105 / a = 5",
        "options": ["21", "20", "25", "15"],
        "correct_answer": "21",
        "explanation": "a = 105 / 5 = 21."
      },
      {
        "id": "4.1_8b",
        "label": "8b",
        "text": "Solve: 3 / b = 12",
        "options": ["0.25", "4", "0.5", "2"],
        "correct_answer": "0.25",
        "explanation": "b = 3 / 12 = 1/4 = 0.25."
      },
      {
        "id": "4.1_8c",
        "label": "8c",
        "text": "Solve: 36 / (c + 2) = 9",
        "options": ["2", "4", "6", "8"],
        "correct_answer": "2",
        "explanation": "c + 2 = 36 / 9 -> c + 2 = 4 -> c = 2."
      },
      {
        "id": "4.1_8d",
        "label": "8d",
        "text": "Solve: 15 / (d - 4) = 25",
        "options": ["4.6", "0.6", "5", "5.6"],
        "correct_answer": "4.6",
        "explanation": "d - 4 = 15 / 25 -> d - 4 = 0.6 -> d = 4.6."
      }
    ]
  },
  {
    "id": "4.1_9",
    "chapter": "4.1",
    "sub_chapter": "Practice",
    "exercise_number": 9,
    "instruction": "Two numbers are n and 2(n + 3). The sum of the numbers is 90.",
    "sub_tasks": [
      {
        "id": "4.1_9a",
        "label": "9a",
        "text": "Construct an equation to show this.",
        "options": ["n + 2(n + 3) = 90", "n + 2n + 3 = 90", "2n(n + 3) = 90", "n + 2n - 3 = 90"],
        "correct_answer": "n + 2(n + 3) = 90",
        "explanation": "The sum means adding the two numbers: n + 2(n + 3) = 90."
      },
      {
        "id": "4.1_9b",
        "label": "9b",
        "text": "Solve your equation to find n.",
        "options": ["28", "26", "30", "32"],
        "correct_answer": "28",
        "explanation": "n + 2n + 6 = 90 -> 3n = 84 -> n = 28."
      },
      {
        "id": "4.1_9c",
        "label": "9c",
        "text": "Work out the two numbers.",
        "options": ["28 and 62", "28 and 56", "30 and 60", "26 and 64"],
        "correct_answer": "28 and 62",
        "explanation": "First number is 28. Second number is 2(28 + 3) = 2(31) = 62. Check: 28 + 62 = 90."
      }
    ]
  },
  {
    "id": "4.1_10",
    "chapter": "4.1",
    "sub_chapter": "Challenge",
    "exercise_number": 10,
    "instruction": "Marcus is thinking of a number. 'If you subtract 8 from my number and then multiply by 5, you get the same answer as if you add 10 to my number and then multiply by 2.'",
    "sub_tasks": [
      {
        "id": "4.1_10a",
        "label": "10a",
        "text": "Write an equation to show this situation.",
        "options": ["5(x - 8) = 2(x + 10)", "5x - 8 = 2x + 10", "x - 40 = x + 20", "5(x + 8) = 2(x - 10)"],
        "correct_answer": "5(x - 8) = 2(x + 10)",
        "explanation": "Subtract 8 then multiply by 5: 5(x - 8). Add 10 then multiply by 2: 2(x + 10)."
      },
      {
        "id": "4.1_10b",
        "label": "10b",
        "text": "Find the original number.",
        "options": ["20", "15", "25", "30"],
        "correct_answer": "20",
        "explanation": "5x - 40 = 2x + 20 -> 3x = 60 -> x = 20."
      }
    ]
  },
  {
    "id": "4.1_11",
    "chapter": "4.1",
    "sub_chapter": "Challenge",
    "exercise_number": 11,
    "instruction": "Elin shares $180 between her grandchildren. They each get $36.",
    "sub_tasks": [
      {
        "id": "4.1_11a",
        "label": "11a",
        "text": "Which two of these equations represent the situation? A: x/180 = 36, B: 180/x = 36, C: 180x = 36, D: 36/x = 180, E: 36x = 180",
        "options": ["B and E", "A and C", "B and D", "C and E"],
        "correct_answer": "B and E",
        "explanation": "180 divided by number of grandchildren (x) equals 36 (180/x = 36). Or, 36 times number of grandchildren equals 180 (36x = 180)."
      },
      {
        "id": "4.1_11b",
        "label": "11b",
        "text": "Solve the correct equations to find how many grandchildren Elin has.",
        "options": ["5", "6", "4", "3"],
        "correct_answer": "5",
        "explanation": "180/x = 36 -> x = 180/36 = 5. Or 36x = 180 -> x = 180/36 = 5."
      }
    ]
  },
  {
    "id": "4.1_12",
    "chapter": "4.1",
    "sub_chapter": "Challenge",
    "exercise_number": 12,
    "instruction": "In this algebra wall, each number or expression is the sum of the two numbers or expressions below it. The bottom row from left to right is: 30, x, 50.",
    "sub_tasks": [
      {
        "id": "4.1_12a",
        "label": "12a",
        "text": "Write expressions for the numbers in the two empty cells in the middle row.",
        "options": ["30 + x and x + 50", "30x and 50x", "30 - x and 50 - x", "x + 30 and x - 50"],
        "correct_answer": "30 + x and x + 50",
        "explanation": "Left middle cell = 30 + x. Right middle cell = x + 50."
      },
      {
        "id": "4.1_12b",
        "label": "12b",
        "text": "The number in the top cell is 144. Write an equation to show this.",
        "options": ["2x + 80 = 144", "x + 80 = 144", "2x + 1500 = 144", "30 + x + 50 = 144"],
        "correct_answer": "2x + 80 = 144",
        "explanation": "Top cell = (30 + x) + (x + 50) = 2x + 80. So, 2x + 80 = 144."
      },
      {
        "id": "4.1_12c",
        "label": "12c",
        "text": "Solve your equation in part b.",
        "options": ["32", "30", "34", "36"],
        "correct_answer": "32",
        "explanation": "2x = 144 - 80 -> 2x = 64 -> x = 32."
      }
    ]
  },
  {
    "id": "4.1_13",
    "chapter": "4.1",
    "sub_chapter": "Challenge",
    "exercise_number": 13,
    "instruction": "The length of the first side of a triangle is s cm. The length of the second side is twice the length of the first side. The length of the third side is 5 cm more than the length of the second side. The perimeter of the triangle is 1 metre (100 cm).",
    "sub_tasks": [
      {
        "id": "4.1_13a",
        "label": "13a",
        "text": "Write an equation to show this situation.",
        "options": ["s + 2s + (2s + 5) = 100", "s + 2s + (s + 5) = 100", "s + 2s + 5s = 100", "s + 2s + 2s + 5 = 1"],
        "correct_answer": "s + 2s + (2s + 5) = 100",
        "explanation": "Side 1: s. Side 2: 2s. Side 3: 2s + 5. Sum = 100 cm."
      },
      {
        "id": "4.1_13b",
        "label": "13b",
        "text": "Solve your equation to find s.",
        "options": ["19", "18", "20", "21"],
        "correct_answer": "19",
        "explanation": "5s + 5 = 100 -> 5s = 95 -> s = 19."
      },
      {
        "id": "4.1_13c",
        "label": "13c",
        "text": "Find the length of the longest side of the triangle.",
        "options": ["43 cm", "38 cm", "19 cm", "48 cm"],
        "correct_answer": "43 cm",
        "explanation": "Longest side is 2s + 5 = 2(19) + 5 = 38 + 5 = 43 cm."
      }
    ]
  },
  {
    "id": "4.1_14",
    "chapter": "4.1",
    "sub_chapter": "Challenge",
    "exercise_number": 14,
    "instruction": "Read what Sofia says: 'I am y years old. My mother's age is 3 times my age. My brother is 2 years younger than me. My father's age is 4 times my brother's age. The total of our four ages is 116 years.'",
    "sub_tasks": [
      {
        "id": "4.1_14a",
        "label": "14a",
        "text": "Write an equation to show this situation.",
        "options": ["y + 3y + (y - 2) + 4(y - 2) = 116", "y + 3y + y - 2 + 4y - 2 = 116", "y + 3y + 2y + 4y = 116", "y + 3y + (y + 2) + 4(y + 2) = 116"],
        "correct_answer": "y + 3y + (y - 2) + 4(y - 2) = 116",
        "explanation": "Sofia: y. Mother: 3y. Brother: y - 2. Father: 4(y - 2). Sum is 116."
      },
      {
        "id": "4.1_14b",
        "label": "14b",
        "text": "Solve your equation to find y (Sofia's age).",
        "options": ["14", "12", "16", "18"],
        "correct_answer": "14",
        "explanation": "4y + y - 2 + 4y - 8 = 116 -> 9y - 10 = 116 -> 9y = 126 -> y = 14."
      },
      {
        "id": "4.1_14c",
        "label": "14c",
        "text": "How old is Sofia's father?",
        "options": ["48", "46", "50", "52"],
        "correct_answer": "48",
        "explanation": "Father = 4(y - 2) = 4(14 - 2) = 4(12) = 48."
      }
    ]
  },
  {
    "id": "4.1_15",
    "chapter": "4.1",
    "sub_chapter": "Challenge",
    "exercise_number": 15,
    "instruction": "Solve problems involving shapes.",
    "sub_tasks": [
      {
        "id": "4.1_15a_i",
        "label": "15a.i",
        "text": "The length of one side of a square is a cm. Another side is 3(a - 2) cm long. Write an equation.",
        "options": ["a = 3(a - 2)", "a + 3(a - 2) = 4", "4a = 3(a - 2)", "a^2 = 3(a - 2)"],
        "correct_answer": "a = 3(a - 2)",
        "explanation": "All sides of a square are equal in length, so a = 3(a - 2)."
      },
      {
        "id": "4.1_15a_ii",
        "label": "15a.ii",
        "text": "What are the lengths of the sides of the square?",
        "options": ["3 cm", "4 cm", "5 cm", "6 cm"],
        "correct_answer": "3 cm",
        "explanation": "a = 3a - 6 -> 2a = 6 -> a = 3."
      },
      {
        "id": "4.1_15b_i",
        "label": "15b.i",
        "text": "The length of the shorter side of a rectangle is a cm. The longer side is 3(a - 2) cm. The perimeter is 44 cm. Write an equation.",
        "options": ["2a + 6(a - 2) = 44", "a + 3(a - 2) = 44", "2a + 3(a - 2) = 44", "a * 3(a - 2) = 44"],
        "correct_answer": "2a + 6(a - 2) = 44",
        "explanation": "Perimeter = 2 * (shorter + longer) = 2a + 2 * 3(a - 2) = 2a + 6(a - 2) = 44."
      },
      {
        "id": "4.1_15b_ii",
        "label": "15b.ii",
        "text": "What are the lengths of the sides of the rectangle?",
        "options": ["7 cm and 15 cm", "6 cm and 14 cm", "5 cm and 13 cm", "8 cm and 16 cm"],
        "correct_answer": "7 cm and 15 cm",
        "explanation": "2a + 6a - 12 = 44 -> 8a = 56 -> a = 7. Longer side = 3(7 - 2) = 15. Sides are 7 cm and 15 cm."
      }
    ]
  },
  {
    "id": "4.1_16",
    "chapter": "4.1",
    "sub_chapter": "Challenge",
    "exercise_number": 16,
    "instruction": "The diagram shows the size of one of the angles in an equilateral triangle. The angle is 420 / (9 - x) degrees.",
    "sub_tasks": [
      {
        "id": "4.1_16a",
        "label": "16a",
        "text": "Write an equation to represent the problem.",
        "options": ["420 / (9 - x) = 60", "420 / (9 - x) = 180", "420 / (9 - x) = 90", "420 / (9 - x) = x"],
        "correct_answer": "420 / (9 - x) = 60",
        "explanation": "Each angle in an equilateral triangle is 60 degrees."
      },
      {
        "id": "4.1_16b",
        "label": "16b",
        "text": "Solve your equation to find the value of x.",
        "options": ["2", "3", "4", "5"],
        "correct_answer": "2",
        "explanation": "420 = 60(9 - x) -> 7 = 9 - x -> x = 2."
      }
    ]
  }"""

start_pattern = r'  \{\s*"id": "4\.1_1"'
end_pattern = r'  \{\s*"id": "4\.2_1"'

start_match = re.search(start_pattern, content)
end_match = re.search(end_pattern, content)

if start_match and end_match:
    start_idx = start_match.start()
    end_idx = end_match.start()
    
    new_content = content[:start_idx] + new_4_1 + ",\n" + content[end_idx:]
    with open("src/data.js", "w") as f:
        f.write(new_content)
    print("Successfully replaced chapter 4.1 data.")
else:
    print("Could not find start or end pattern.")
