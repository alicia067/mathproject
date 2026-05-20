import fs from 'fs';
import { exercisesData } from './src/data.js';

export const chapter_5_3_Data = [
  // --- FOCUS LEVEL ---
  {
    "id": "5.3_ex1",
    "chapter": "5.3",
    "sub_chapter": "Focus",
    "type": "text_problems",
    "question": "Exercise 5.3 - Question 1: The diagram shows an irregular quadrilateral with three known interior angles: 110°, 75°, and 95°. Find the missing angle x.",
    "sub_tasks": [
      {"label": "Calculate the size of angle x (degrees):", "correct_answer": "80"}
    ],
    "drawings": [
      {"type": "polygon", "points": "40,60 180,40 220,150 60,160", "stroke": "#333", "fill": "none"},
      {"type": "text", "x": "55", "y": "75", "text": "110°"},
      {"type": "text", "x": "155", "y": "60", "text": "75°"},
      {"type": "text", "x": "185", "y": "135", "text": "95°"},
      {"type": "text", "x": "75", "y": "145", "text": "x"}
    ],
    "explanation": "The sum of the interior angles of any quadrilateral is always 360°. Formula: x = 360° - 110° - 75° - 95° = 80°."
  },
  {
    "id": "5.3_ex2",
    "chapter": "5.3",
    "sub_chapter": "Focus",
    "type": "text_problems",
    "question": "Exercise 5.3 - Question 2: In a quadrilateral, three of the angles are 120°, 85°, and 65°. Work out the size of the fourth angle y.",
    "sub_tasks": [
      {"label": "Calculate the size of angle y (degrees):", "correct_answer": "90"}
    ],
    "drawings": [
      {"type": "polygon", "points": "50,50 190,50 190,140 50,140", "stroke": "#333", "fill": "none", "comment": "Representation structure"},
      {"type": "text", "x": "65", "y": "70", "text": "120°"},
      {"type": "text", "x": "160", "y": "70", "text": "85°"},
      {"type": "text", "x": "160", "y": "125", "text": "65°"},
      {"type": "text", "x": "65", "y": "125", "text": "y"}
    ],
    "explanation": "To find the missing angle, subtract the sum of the three given angles from 360°. Formula: y = 360° - (120° + 85° + 65°) = 360° - 270° = 90°."
  },

  // --- PRACTICE LEVEL ---
  {
    "id": "5.3_ex3",
    "chapter": "5.3",
    "sub_chapter": "Practice",
    "type": "text_problems",
    "question": "Exercise 5.3 - Question 3: The diagram shows a trapezoid where parallel line rules can also apply. Find the missing angles a and b.",
    "sub_tasks": [
      {"label": "a) Find the size of angle a (degrees):", "correct_answer": "115"},
      {"label": "b) Find the size of angle b (degrees):", "correct_answer": "65"}
    ],
    "drawings": [
      {"type": "polygon", "points": "60,60 160,60 220,150 40,150", "stroke": "#333", "fill": "none"},
      {"type": "text", "x": "75", "y": "80", "text": "a"},
      {"type": "text", "x": "135", "y": "80", "text": "115°"},
      {"type": "text", "x": "180", "y": "140", "text": "b"},
      {"type": "text", "text": "65°", "x": "60", "y": "140"}
    ],
    "explanation": "Since the top and bottom lines are parallel, co-interior angles add up to 180°. Formula for a: 180° - 65° = 115°. Formula for b: 180° - 115° = 65°. Total check: 115° + 115° + 65° + 65° = 360°."
  },
  {
    "id": "5.3_ex4",
    "chapter": "5.3",
    "sub_chapter": "Practice",
    "type": "text_problems",
    "question": "Exercise 5.3 - Question 4: A kite (дельтоид) has a line of symmetry. Two opposite angles are equal. Given angles are 110°, 110°, and 80°. Find the remaining sharp vertex angle c.",
    "sub_tasks": [
      {"label": "Calculate the size of angle c (degrees):", "correct_answer": "60"}
    ],
    "drawings": [
      {"type": "polygon", "points": "130,40 200,90 130,160 60,90", "stroke": "#333", "fill": "none"},
      {"type": "text", "x": "125", "y": "60", "text": "80°"},
      {"type": "text", "x": "80", "y": "95", "text": "110°"},
      {"type": "text", "x": "160", "y": "95", "text": "110°"},
      {"type": "text", "x": "125", "y": "145", "text": "c"}
    ],
    "explanation": "A kite has pairs of adjacent equal sides, and its opposite lateral angles are equal (110° and 110°). The sum of all interior angles is 360°. Formula: c = 360° - 110° - 110° - 80° = 60°."
  },

  // --- CHALLENGE LEVEL ---
  {
    "id": "5.3_ex5",
    "chapter": "5.3",
    "sub_chapter": "Challenge",
    "type": "text_problems",
    "question": "Exercise 5.3 - Question 5: In this complex quadrilateral drawing, use algebra to find the value of x and then calculate the size of the smallest angle.",
    "sub_tasks": [
      {"label": "a) Solve the equation to find x:", "correct_answer": "30"},
      {"label": "b) Find the size of the smallest interior angle (degrees):", "correct_answer": "60"}
    ],
    "drawings": [
      {"type": "polygon", "points": "50,50 180,40 210,150 60,140", "stroke": "#333", "fill": "none"},
      {"type": "text", "x": "65", "y": "70", "text": "2x°"},
      {"type": "text", "x": "150", "y": "65", "text": "3x°"},
      {"type": "text", "x": "170", "y": "135", "text": "4x°"},
      {"type": "text", "x": "75", "y": "125", "text": "3x°"}
    ],
    "explanation": "Set up the algebraic equation for the sum of angles: 2x + 3x + 4x + 3x = 360° -> 12x = 360° -> x = 30. The interior angles are therefore 60°, 90°, 120°, and 90°. The smallest angle is 2x = 2 × 30 = 60°."
  },
  {
    "id": "5.3_ex6",
    "chapter": "5.3",
    "sub_chapter": "Challenge",
    "type": "text_problems",
    "question": "Exercise 5.3 - Question 6: A parallelogram has two adjacent angles represented as z° and (2z - 30)°. Find the value of z.",
    "sub_tasks": [
      {"label": "Calculate the value of z:", "correct_answer": "70"}
    ],
    "drawings": [
      {"type": "polygon", "points": "70,50 200,50 170,130 40,130", "stroke": "#333", "fill": "none"},
      {"type": "text", "x": "55", "y": "115", "text": "z°"},
      {"type": "text", "x": "145", "y": "115", "text": "2z-30"}
    ],
    "explanation": "In a parallelogram, consecutive adjacent interior angles are supplementary (add up to 180°) because they are co-interior along parallel lines. Equation: z + (2z - 30) = 180 -> 3z - 30 = 180 -> 3z = 210 -> z = 70."
  }
];

export const chapter_5_4_Data = [
  // --- FOCUS LEVEL ---
  {
    "id": "5.4_ex1",
    "chapter": "5.4",
    "sub_chapter": "Focus",
    "type": "text_problems",
    "question": "Exercise 5.4 - Question 1: A regular polygon has 9 sides (nonagon). Calculate its exterior and interior angles step-by-step.",
    "sub_tasks": [
      {"label": "a) Calculate the size of one exterior angle (degrees):", "correct_answer": "40"},
      {"label": "b) Calculate the size of one interior angle (degrees):", "correct_answer": "140"}
    ],
    "drawings": [
      {"type": "polygon", "points": "150,30 215,50 250,105 235,170 175,205 125,205 65,170 50,105 85,50", "stroke": "#333", "fill": "none", "comment": "Regular Nonagon"},
      {"type": "line", "x1": "235", "y1": "170", "x2": "290", "y2": "190", "stroke": "#777", "strokeDasharray": "4", "comment": "Exterior line projection"},
      {"type": "text", "x": "195", "y": "160", "text": "int"},
      {"type": "text", "x": "250", "y": "175", "text": "ext"}
    ],
    "explanation": "Formula for exterior angle: 360° / n. For 9 sides: 360° / 9 = 40°. Interior and exterior angles lie on a straight line, so Interior angle = 180° - 40° = 140°."
  },
  {
    "id": "5.4_ex2",
    "chapter": "5.4",
    "sub_chapter": "Focus",
    "type": "text_problems",
    "question": "Exercise 5.4 - Question 2: Copy and complete the table for the properties of regular polygons.",
    "sub_tasks": [
      {"label": "If a regular polygon has an exterior angle of 30°, find the number of sides (n):", "correct_answer": "12"},
      {"label": "If a regular polygon has an interior angle of 150°, find its exterior angle (degrees):", "correct_answer": "30"}
    ],
    "drawings": [
      {"type": "text", "x": "40", "y": "50", "text": "Sides (n) -> Exterior Angle -> Interior Angle", "stroke": "#555"}
    ],
    "explanation": "Formula to find sides from exterior angle: n = 360° / Exterior angle. Thus, n = 360° / 30° = 12 sides. If interior is 150°, Exterior = 180° - 150° = 30°."
  },

  // --- PRACTICE LEVEL ---
  {
    "id": "5.4_ex3",
    "chapter": "5.4",
    "sub_chapter": "Practice",
    "type": "text_problems",
    "question": "Exercise 5.4 - Question 3: The diagram shows part of a regular polygon. The interior angle is marked as 162°. How many sides does this polygon have?",
    "sub_tasks": [
      {"label": "Step 1: Find the size of the exterior angle (degrees):", "correct_answer": "18"},
      {"label": "Step 2: Find the number of sides (n):", "correct_answer": "20"}
    ],
    "drawings": [
      {"type": "path", "d": "M 40,160 L 140,160 L 220,100 L 260,30", "stroke": "#333", "fill": "none", "strokeWidth": "2"},
      {"type": "line", "x1": "140", "y1": "160", "x2": "240", "y2": "160", "stroke": "#777", "strokeDasharray": "4"},
      {"type": "text", "x": "125", "y": "145", "text": "162°"},
      {"type": "text", "x": "170", "y": "155", "text": "ext"}
    ],
    "explanation": "Step 1: Exterior angle = 180° - 162° = 18°. Step 2: Number of sides n = 360° / 18° = 20 sides."
  },
  {
    "id": "5.4_ex4",
    "chapter": "5.4",
    "sub_chapter": "Practice",
    "type": "text_problems",
    "question": "Exercise 5.4 - Question 4: Explain why a regular polygon cannot have an interior angle of 155°.",
    "sub_tasks": [
      {"label": "What would be the exterior angle if the interior is 155°? (degrees):", "correct_answer": "25"},
      {"label": "Is 360 divisible by this exterior angle to give a whole number? (Yes / No):", "correct_answer": "No"}
    ],
    "drawings": [],
    "explanation": "If the interior angle is 155°, the exterior angle is 180° - 155° = 25°. The number of sides would be 360° / 25° = 14.4. Since a polygon cannot have a decimal number of sides, it is impossible."
  },

  // --- CHALLENGE LEVEL ---
  {
    "id": "5.4_ex5",
    "chapter": "5.4",
    "sub_chapter": "Challenge",
    "type": "text_problems",
    "question": "Exercise 5.4 - Question 5: The diagram shows a regular pentagon and a regular hexagon sharing a common vertex line. Find the size of the interior angle 'a' between their free edges.",
    "sub_tasks": [
      {"label": "Step 1: One interior angle of a regular pentagon (degrees):", "correct_answer": "108"},
      {"label": "Step 2: One interior angle of a regular hexagon (degrees):", "correct_answer": "120"},
      {"label": "Step 3: Calculate the surrounding reflex angle 'a' at the junction (degrees):", "correct_answer": "132"}
    ],
    "drawings": [
      {"type": "polygon", "points": "140,120 90,80 110,30 170,30 190,80", "stroke": "#333", "fill": "none", "comment": "Pentagon side"},
      {"type": "polygon", "points": "140,120 190,80 240,110 240,160 190,190 140,160", "stroke": "#333", "fill": "none", "comment": "Hexagon side"},
      {"type": "text", "x": "135", "y": "140", "text": "a"}
    ],
    "explanation": "Interior angle of regular pentagon = (5-2)*180/5 = 108°. Regular hexagon = (6-2)*180/6 = 120°. Angles around a single full point sum up to 360°. Formula: a = 360° - 108° - 120° = 132°."
  },
  {
    "id": "5.4_ex6",
    "chapter": "5.4",
    "sub_chapter": "Challenge",
    "type": "text_problems",
    "question": "Exercise 5.4 - Question 6: A regular polygon has n sides. Its interior angle is 7 times larger than its exterior angle. Find the number of sides n.",
    "sub_tasks": [
      {"label": "Step 1: Calculate the size of the exterior angle (degrees):", "correct_answer": "22.5"},
      {"label": "Step 2: Find the value of n:", "correct_answer": "16"}
    ],
    "drawings": [],
    "explanation": "Let the exterior angle be e. Then the interior angle is 7e. Since they form a linear pair: e + 7e = 180° -> 8e = 180° -> e = 22.5°. Number of sides n = 360° / 22.5° = 16 sides."
  }
];

export const chapter_5_5_Data = [
  // --- FOCUS LEVEL ---
  {
    "id": "5.5_ex1",
    "chapter": "5.5",
    "sub_chapter": "Focus",
    "type": "text_problems",
    "question": "Exercise 5.5 - Question 1: A student claims that an irregular pentagon has interior angles of 90°, 100°, 110°, 120°, and 130°. Verify if this is mathematically possible.",
    "sub_tasks": [
      {"label": "Step 1: Calculate the sum of these five given angles (degrees):", "correct_answer": "550"},
      {"label": "Step 2: What must the sum of interior angles for ANY pentagon be? (degrees):", "correct_answer": "540"},
      {"label": "Conclusion: Is the student's claim possible? (Yes / No):", "correct_answer": "No"}
    ],
    "drawings": [
      {"type": "polygon", "points": "40,100 120,40 220,70 200,160 60,150", "stroke": "#333", "fill": "none", "comment": "Irregular pentagon representation"}
    ],
    "explanation": "The sum of the given angles is 90° + 100° + 110° + 120° + 130° = 550°. However, using the polygon formula (5 - 2) × 180°, the interior sum of any pentagon must be exactly 540°. Since 550° ≠ 540°, this pentagon cannot exist."
  },

  // --- PRACTICE LEVEL ---
  {
    "id": "5.5_ex2",
    "chapter": "5.5",
    "sub_chapter": "Practice",
    "type": "text_problems",
    "question": "Exercise 5.5 - Question 2: In the given quadrilateral, two opposite angles are 85° and 95°. Can this shape be a parallelogram? Explain using angle constraints.",
    "sub_tasks": [
      {"label": "If one angle is 85°, its consecutive adjacent angle in a parallelogram must be (degrees):", "correct_answer": "95"},
      {"label": "Do opposite angles in a parallelogram have to be equal? (Yes / No):", "correct_answer": "Yes"}
    ],
    "drawings": [
      {"type": "polygon", "points": "60,50 190,50 160,130 30,130", "stroke": "#333", "fill": "none"},
      {"type": "text", "x": "45", "y": "115", "text": "85°"},
      {"type": "text", "x": "165", "y": "65", "text": "95°"}
    ],
    "explanation": "In a parallelogram, opposite angles must be perfectly equal. If one angle is 85°, the angle directly opposite to it must also be 85°. If the opposite angle is 95°, the shape is an irregular quadrilateral or a trapezoid, but not a parallelogram."
  },
  {
    "id": "5.5_ex3",
    "chapter": "5.5",
    "sub_chapter": "Practice",
    "type": "text_problems",
    "question": "Exercise 5.5 - Question 3: Show that it is impossible for a regular polygon to have an interior angle sum of 1000°.",
    "sub_tasks": [
      {"label": "Using (n - 2) × 180 = 1000, solve for (n - 2) as a fraction or decimal:", "correct_answer": "5.56"},
      {"label": "Can the number of sides 'n' be a decimal fraction? (Yes / No):", "correct_answer": "No"}
    ],
    "drawings": [],
    "explanation": "Setting up the formula: (n - 2) × 180° = 1000° -> n - 2 = 1000 / 180 = 5.56 -> n = 7.56. Since a polygon must have a whole integer number of sides, an interior sum of 1000° is geometrically impossible."
  },

  // --- CHALLENGE LEVEL ---
  {
    "id": "5.5_ex4",
    "chapter": "5.5",
    "sub_chapter": "Challenge",
    "type": "text_problems",
    "question": "Exercise 5.5 - Question 4: The diagram shows an irregular hexagon where all exterior angles except one are known: 50°, 65°, 70°, 55°, and 60°. Find the missing exterior angle y and determine if the hexagon is convex.",
    "sub_tasks": [
      {"label": "Step 1: Calculate the missing exterior angle y (degrees):", "correct_answer": "60"},
      {"label": "Step 2: Are all exterior angles less than 180°, making it a standard convex structure? (Yes / No):", "correct_answer": "Yes"}
    ],
    "drawings": [
      {"type": "polygon", "points": "80,60 160,40 220,90 190,160 110,170 50,110", "stroke": "#333", "fill": "none", "comment": "Hexagon base tracking lines"},
      {"type": "text", "x": "230", "y": "95", "text": "y"}
    ],
    "explanation": "The sum of exterior angles of any convex polygon is 360°. Sum of known exterior angles = 50° + 65° + 70° + 55° + 60° = 300°. Therefore, y = 360° - 300° = 60°. Since all values are valid and positive, the shape functions as a regular convex setup."
  }
];

const makeOptions = (correct) => {
  let opts = [correct];
  if (!isNaN(correct) && correct !== "") {
    let num = parseFloat(correct);
    if (num === 0) {
      opts.push("1", "0.1", "10");
    } else {
      opts.push((num + 10).toString());
      opts.push((num - 10).toString());
      opts.push((180 - num).toString());
    }
  } else if (correct.includes("<=") || correct.includes("<")) {
    opts.push(correct.replace("<=", "<"));
    opts.push(correct.replace(/</g, "<="));
    opts.push(correct + "0");
  } else if (correct === "alternate" || correct === "corresponding" || correct === "vertically opposite") {
    opts = ["alternate", "corresponding", "vertically opposite", "adjacent"];
  } else if (correct === "Yes" || correct === "No") {
    opts = ["Yes", "No", "Maybe", "Impossible"];
  } else {
    opts.push(correct + "a");
    opts.push("b" + correct);
    opts.push("c");
  }
  opts = [...new Set(opts)];
  while(opts.length < 4) opts.push(opts[0] + Math.floor(Math.random()*10));
  return opts.slice(0, 4).sort(() => Math.random() - 0.5);
};

const mapData = (dataArr) => {
  return dataArr.map(data => {
    let subTasks = data.tasks || data.sub_tasks || data.pairs;
    let exNumMatch = data.question.match(/Question (\d+)/);
    let exNum = exNumMatch ? parseInt(exNumMatch[1]) : 1;
    return {
      id: data.id,
      chapter: data.chapter,
      sub_chapter: data.sub_chapter,
      exercise_number: exNum,
      instruction: data.question,
      drawings: data.drawings || null,
      sub_tasks: subTasks.map((st, i) => {
        let label = st.label || st.rect || `Task ${i+1}`;
        let correct_answer = st.correct_answer || st.oval || "";
        let explanation = st.explanation || data.explanation || "";
        let options = makeOptions(correct_answer);
        return {
          id: `${data.id}_${i}`, 
          label,
          text: st.expr || st.desc || label,
          correct_answer,
          explanation,
          options
        };
      })
    };
  });
};

const newEx53 = mapData(chapter_5_3_Data);
const newEx54 = mapData(chapter_5_4_Data);
const newEx55 = mapData(chapter_5_5_Data);

exercisesData.push(...newEx53, ...newEx54, ...newEx55);

const jsContent = `export const exercisesData = ${JSON.stringify(exercisesData, null, 2)};\n`;
fs.writeFileSync('./src/data.js', jsContent);
console.log("Appended 5.3, 5.4 and 5.5 data!");
