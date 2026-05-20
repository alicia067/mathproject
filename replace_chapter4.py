import re
import json

with open("src/data.js", "r") as f:
    content = f.read()

new_chapter4 = """  {
    "id": "4.1_1",
    "chapter": "4.1",
    "sub_chapter": "Focus",
    "exercise_number": 1,
    "instruction": "Решите уравнение: 3x + 4 = 19",
    "sub_tasks": [
      {
        "id": "4.1_1a",
        "label": "1a",
        "text": "Первый шаг: вычтите 4 из обеих сторон. Что получится?",
        "options": ["3x = 15", "3x = 23", "3x = 12", "x = 5"],
        "correct_answer": "3x = 15",
        "explanation": "Вычитаем 4: 19 - 4 = 15, уравнение становится 3x = 15."
      },
      {
        "id": "4.1_1b",
        "label": "1b",
        "text": "Из уравнения 3x = 15 найдите x.",
        "options": ["x = 3", "x = 4", "x = 5", "x = 6"],
        "correct_answer": "x = 5",
        "explanation": "Делим обе стороны на 3: 15 / 3 = 5."
      }
    ]
  },
  {
    "id": "4.1_2",
    "chapter": "4.1",
    "sub_chapter": "Focus",
    "exercise_number": 2,
    "instruction": "Решите уравнение: 4x - 5 = 11",
    "sub_tasks": [
      {
        "id": "4.1_2a",
        "label": "2a",
        "text": "Первый шаг: прибавьте 5 к обеим сторонам. Что получится?",
        "options": ["4x = 6", "4x = 15", "4x = 16", "4x = 17"],
        "correct_answer": "4x = 16",
        "explanation": "Прибавляем 5: 11 + 5 = 16, уравнение становится 4x = 16."
      },
      {
        "id": "4.1_2b",
        "label": "2b",
        "text": "Из уравнения 4x = 16 найдите x.",
        "options": ["x = 2", "x = 4", "x = 8", "x = 12"],
        "correct_answer": "x = 4",
        "explanation": "Делим обе стороны на 4: 16 / 4 = 4."
      }
    ]
  },
  {
    "id": "4.1_3",
    "chapter": "4.1",
    "sub_chapter": "Practice",
    "exercise_number": 3,
    "instruction": "Решите уравнение: 5y + 3 = 23",
    "sub_tasks": [
      {
        "id": "4.1_3a",
        "label": "3a",
        "text": "Вычтите 3. Что получится?",
        "options": ["5y = 20", "5y = 26", "5y = 19", "5y = 2"],
        "correct_answer": "5y = 20",
        "explanation": "23 - 3 = 20."
      },
      {
        "id": "4.1_3b",
        "label": "3b",
        "text": "Найдите y из 5y = 20.",
        "options": ["y = 2", "y = 3", "y = 4", "y = 5"],
        "correct_answer": "y = 4",
        "explanation": "20 / 5 = 4."
      }
    ]
  },
  {
    "id": "4.2_1",
    "chapter": "4.2",
    "sub_chapter": "Focus",
    "exercise_number": 1,
    "instruction": "Решите систему: x + y = 10, x - y = 4",
    "sub_tasks": [
      {
        "id": "4.2_1a",
        "label": "1a",
        "text": "Сложите эти уравнения. Чему равен 2x?",
        "options": ["12", "14", "6", "16"],
        "correct_answer": "14",
        "explanation": "Складываем уравнения: (x+x) + (y-y) = 10+4, получаем 2x = 14."
      },
      {
        "id": "4.2_1b",
        "label": "1b",
        "text": "Из 2x = 14 найдите x.",
        "options": ["5", "6", "7", "8"],
        "correct_answer": "7",
        "explanation": "x = 14 / 2 = 7."
      },
      {
        "id": "4.2_1c",
        "label": "1c",
        "text": "Теперь подставьте x = 7 в уравнение x + y = 10. Найдите y.",
        "options": ["2", "3", "4", "5"],
        "correct_answer": "3",
        "explanation": "7 + y = 10, следовательно y = 10 - 7 = 3."
      }
    ]
  },
  {
    "id": "4.2_2",
    "chapter": "4.2",
    "sub_chapter": "Practice",
    "exercise_number": 2,
    "instruction": "Решите систему: 3x + 2y = 16, x + 2y = 8",
    "sub_tasks": [
      {
        "id": "4.2_2a",
        "label": "2a",
        "text": "Вычтите второе уравнение из первого. Чему равно 2x?",
        "options": ["4", "6", "8", "10"],
        "correct_answer": "8",
        "explanation": "(3x - x) + (2y - 2y) = 16 - 8, получаем 2x = 8."
      },
      {
        "id": "4.2_2b",
        "label": "2b",
        "text": "Найдите x из 2x = 8.",
        "options": ["2", "3", "4", "5"],
        "correct_answer": "4",
        "explanation": "x = 8 / 2 = 4."
      },
      {
        "id": "4.2_2c",
        "label": "2c",
        "text": "Подставьте x = 4 в уравнение x + 2y = 8. Найдите y.",
        "options": ["1", "2", "3", "4"],
        "correct_answer": "2",
        "explanation": "4 + 2y = 8 => 2y = 4 => y = 2."
      }
    ]
  },
  {
    "id": "4.3_1",
    "chapter": "4.3",
    "sub_chapter": "Focus",
    "exercise_number": 1,
    "instruction": "Решите неравенство: 2x + 5 < 15",
    "sub_tasks": [
      {
        "id": "4.3_1a",
        "label": "1a",
        "text": "Вычтите 5 из обеих сторон. Что получится?",
        "options": ["2x < 5", "2x < 10", "2x < 15", "x < 5"],
        "correct_answer": "2x < 10",
        "explanation": "15 - 5 = 10, неравенство принимает вид 2x < 10."
      },
      {
        "id": "4.3_1b",
        "label": "1b",
        "text": "Найдите x из неравенства 2x < 10.",
        "options": ["x < 2", "x < 5", "x < 8", "x < 10"],
        "correct_answer": "x < 5",
        "explanation": "Делим обе стороны на 2: x < 5."
      }
    ]
  },
  {
    "id": "4.3_2",
    "chapter": "4.3",
    "sub_chapter": "Practice",
    "exercise_number": 2,
    "instruction": "Решите 4(x - 3) >= 8",
    "sub_tasks": [
      {
        "id": "4.3_2a",
        "label": "2a",
        "text": "Раскройте скобки.",
        "options": ["4x - 3 >= 8", "4x - 12 >= 8", "4x - 7 >= 8"],
        "correct_answer": "4x - 12 >= 8",
        "explanation": "Умножаем 4 на x и 4 на -3: 4x - 12 >= 8."
      },
      {
        "id": "4.3_2b",
        "label": "2b",
        "text": "Прибавьте 12 к обеим сторонам уравнения. Что получится?",
        "options": ["4x >= 4", "4x >= 16", "4x >= 20"],
        "correct_answer": "4x >= 20",
        "explanation": "8 + 12 = 20, получаем 4x >= 20."
      },
      {
        "id": "4.3_2c",
        "label": "2c",
        "text": "Найдите x из 4x >= 20.",
        "options": ["x >= 2", "x >= 4", "x >= 5", "x >= 10"],
        "correct_answer": "x >= 5",
        "explanation": "20 / 4 = 5, итого x >= 5."
      }
    ]
  }"""

start_pattern = r'  \{\s*"id": "4\.1_ex1"'
end_pattern = r'  \{\s*"id": "5\.1_ex1"'

start_match = re.search(start_pattern, content)
end_match = re.search(end_pattern, content)

if start_match and end_match:
    start_idx = start_match.start()
    end_idx = end_match.start()
    
    new_content = content[:start_idx] + new_chapter4 + ",\n" + content[end_idx:]
    with open("src/data.js", "w") as f:
        f.write(new_content)
    print("Successfully replaced chapter 4 data.")
else:
    print("Could not find start or end pattern.")
