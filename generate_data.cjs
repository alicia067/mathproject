const fs = require('fs');

const makeOptions = (correct) => {
  // Simple heuristic to generate some plausible fake options
  let opts = [correct];
  if (!isNaN(correct)) {
    let num = parseFloat(correct);
    if (num === 0) {
      opts.push("1", "0.1", "10");
    } else {
      opts.push((num * 10).toString());
      opts.push((num / 10).toString());
      opts.push((num * 100).toString());
    }
  } else if (correct.includes("10^")) {
    const p = parseInt(correct.split("^")[1]);
    opts.push(`10^${p+1}`);
    opts.push(`10^${p-1}`);
    opts.push(`10^${p+2}`);
  } else if (correct === "Yes" || correct === "No") {
    opts = ["Yes", "No", "Maybe", "Not Sure"];
  } else if (correct === "True" || correct === "False") {
    opts = ["True", "False", "None", "Both"];
  } else {
    opts.push(correct + "0");
    opts.push("0." + correct);
    opts.push(correct + "1");
  }
  
  // Dedup and take 4
  opts = [...new Set(opts)];
  while(opts.length < 4) opts.push(opts[0] + Math.floor(Math.random()*10));
  return opts.slice(0, 4).sort(() => Math.random() - 0.5);
};

const ex = (id, ch, sub_ch, ex_num, inst, tasks) => {
  return {
    id,
    chapter: ch,
    sub_chapter: sub_ch,
    exercise_number: ex_num,
    instruction: inst,
    sub_tasks: tasks.map(t => {
      let options = t.options || makeOptions(t.correct_answer);
      return { id: `${id}_${t.label}`, label: t.label, text: t.text, options, correct_answer: t.correct_answer };
    })
  };
};

const exercisesData = [
  // 3.1 Focus
  ex("3.1_1", "3.1", "Focus", 1, "Match each rectangular power of 10 card with its correct oval value card.", [
    {label: "10^0", text: "10^0 =", correct_answer: "1"},
    {label: "10^1", text: "10^1 =", correct_answer: "10"},
    {label: "10^2", text: "10^2 =", correct_answer: "100"},
    {label: "10^3", text: "10^3 =", correct_answer: "1000"},
    {label: "10^4", text: "10^4 =", correct_answer: "10000"},
    {label: "10^5", text: "10^5 =", correct_answer: "100000"}
  ]),
  ex("3.1_2", "3.1", "Focus", 2, "Copy and complete the workings for each of these multiplications.", [
    {label: "a", text: "3.4 x 10^2 =", correct_answer: "340"},
    {label: "b", text: "4.8 x 10^3 =", correct_answer: "4800"},
    {label: "c", text: "12.5 x 10^1 =", correct_answer: "125"},
    {label: "d", text: "5 x 10^5 =", correct_answer: "500000"},
    {label: "e", text: "14 x 10^3 =", correct_answer: "14000"}
  ]),
  ex("3.1_3", "3.1", "Focus", 3, "Match each negative power of 10 card with its correct division card.", [
    {label: "10^-1", text: "10^-1 =", correct_answer: "÷ 10"},
    {label: "10^-2", text: "10^-2 =", correct_answer: "÷ 100"},
    {label: "10^-3", text: "10^-3 =", correct_answer: "÷ 1000"},
    {label: "10^-4", text: "10^-4 =", correct_answer: "÷ 10000"},
    {label: "10^-5", text: "10^-5 =", correct_answer: "÷ 100000"}
  ]),
  ex("3.1_4", "3.1", "Focus", 4, "Copy and complete the workings for each of these divisions.", [
    {label: "a", text: "3.4 x 10^-2 =", correct_answer: "0.034"},
    {label: "b", text: "8 x 10^-3 =", correct_answer: "0.008"},
    {label: "c", text: "15 x 10^-4 =", correct_answer: "0.0015"},
    {label: "d", text: "12 x 10^-1 =", correct_answer: "1.2"}
  ]),
  // 3.1 Practice
  ex("3.1_5", "3.1", "Practice", 5, "Work out the answers for these multiplications.", [
    {label: "a", text: "28 x 10^2 =", correct_answer: "2800"},
    {label: "b", text: "2.8 x 10^4 =", correct_answer: "28000"},
    {label: "c", text: "28 x 10 =", correct_answer: "280"},
    {label: "d", text: "2.88 x 10^3 =", correct_answer: "2880"},
    {label: "e", text: "2.8 x 10^5 =", correct_answer: "280000"},
    {label: "f", text: "0.02 x 10^1 =", correct_answer: "0.2"},
    {label: "g", text: "28 x 10^0 =", correct_answer: "28"},
    {label: "h", text: "2 x 10^-1 =", correct_answer: "0.2"},
    {label: "i", text: "2.8 x 10^-2 =", correct_answer: "0.028"},
    {label: "j", text: "2800 x 10^-4 =", correct_answer: "0.28"},
    {label: "k", text: "28 x 10^-3 =", correct_answer: "0.028"},
    {label: "l", text: "288 x 10^-1 =", correct_answer: "28.8"}
  ]),
  ex("3.1_6", "3.1", "Practice", 6, "Work out the answers for these divisions.", [
    {label: "a", text: "34 ÷ 10 =", correct_answer: "3.4"},
    {label: "b", text: "340 ÷ 10^2 =", correct_answer: "3.4"},
    {label: "c", text: "34 ÷ 10^3 =", correct_answer: "0.034"},
    {label: "d", text: "340 ÷ 10^4 =", correct_answer: "0.034"},
    {label: "e", text: "0.34 ÷ 10^1 =", correct_answer: "0.034"},
    {label: "f", text: "3400 ÷ 10^5 =", correct_answer: "0.034"},
    {label: "g", text: "34 ÷ 10^0 =", correct_answer: "34"},
    {label: "h", text: "0.34 ÷ 10^-1 =", correct_answer: "3.4"},
    {label: "i", text: "34 ÷ 10^-2 =", correct_answer: "3400"},
    {label: "j", text: "3.04 ÷ 10^-4 =", correct_answer: "30400"},
    {label: "k", text: "0.03 ÷ 10^-3 =", correct_answer: "30"},
    {label: "l", text: "0.034 ÷ 10^-4 =", correct_answer: "340"}
  ]),
  ex("3.1_7", "3.1", "Practice", 7, "Crack the secret coded message: POWER OF TEN EASY. Work out the letter values.", [
    {label: "A", text: "500 ÷ 10^0 =", correct_answer: "500"},
    {label: "F", text: "0.05 ÷ 10^-1 =", correct_answer: "0.5"},
    {label: "O", text: "50 x 10^-1 =", correct_answer: "5"},
    {label: "R", text: "0.2 ÷ 10^-4 =", correct_answer: "2000"},
    {label: "T", text: "1200 x 10^-2 =", correct_answer: "12"},
    {label: "Y", text: "200 ÷ 10^4 =", correct_answer: "0.02"},
    {label: "E", text: "50 x 10^-3 =", correct_answer: "0.05"},
    {label: "N", text: "0.5 x 10^2 =", correct_answer: "50"},
    {label: "P", text: "12 ÷ 10^1 =", correct_answer: "1.2"},
    {label: "S", text: "200 x 10^-3 =", correct_answer: "0.2"},
    {label: "W", text: "0.12 x 10^0 =", correct_answer: "0.12"}
  ]),
  ex("3.1_8", "3.1", "Practice", 8, "Work out the values.", [
    {label: "a.i", text: "5 x 10^3 =", correct_answer: "5000"},
    {label: "a.ii", text: "5 x 10^2 =", correct_answer: "500"},
    {label: "a.iii", text: "5 x 10^1 =", correct_answer: "50"},
    {label: "a.iv", text: "5 x 10^0 =", correct_answer: "5"},
    {label: "a.v", text: "5 x 10^-1 =", correct_answer: "0.5"},
    {label: "a.vi", text: "5 x 10^-2 =", correct_answer: "0.05"}
  ]),
  ex("3.1_9", "3.1", "Practice", 9, "Work out the values.", [
    {label: "a.i", text: "99 ÷ 10^3 =", correct_answer: "0.099"},
    {label: "a.ii", text: "99 ÷ 10^2 =", correct_answer: "0.99"},
    {label: "a.iii", text: "99 ÷ 10^1 =", correct_answer: "9.9"},
    {label: "a.iv", text: "99 ÷ 10^0 =", correct_answer: "99"},
    {label: "a.v", text: "99 ÷ 10^-1 =", correct_answer: "990"},
    {label: "a.vi", text: "99 ÷ 10^-2 =", correct_answer: "9900"}
  ]),
  // 3.1 Challenge
  ex("3.1_10a", "3.1", "Challenge", 10, "Spider Diagram A: Work out the missing power of 10 to get 4.", [
    {label: "i", text: "0.004 x 10^? = 4", correct_answer: "10^3"},
    {label: "ii", text: "400 ÷ 10^? = 4", correct_answer: "10^2"},
    {label: "iii", text: "0.04 ÷ 10^? = 4", correct_answer: "10^-2"},
    {label: "iv", text: "40 ÷ 10^? = 4", correct_answer: "10^1"},
    {label: "v", text: "0.4 x 10^? = 4", correct_answer: "10^1"},
    {label: "vi", text: "4 x 10^? = 4", correct_answer: "10^0"}
  ]),
  ex("3.1_10b", "3.1", "Challenge", 10, "Spider Diagram B: Work out the missing power of 10 to get 0.67.", [
    {label: "i", text: "67 ÷ 10^? = 0.67", correct_answer: "10^2"},
    {label: "ii", text: "670 x 10^? = 0.67", correct_answer: "10^-3"},
    {label: "iii", text: "6.7 ÷ 10^? = 0.67", correct_answer: "10^1"},
    {label: "iv", text: "67 x 10^? = 0.67", correct_answer: "10^-2"},
    {label: "v", text: "6.7 x 10^? = 0.67", correct_answer: "10^-1"},
    {label: "vi", text: "670 ÷ 10^? = 0.67", correct_answer: "10^3"}
  ]),
  ex("3.1_11", "3.1", "Challenge", 11, "Calculate the value for each card.", [
    {label: "A", text: "450 x 10^-1 =", correct_answer: "45"},
    {label: "B", text: "0.00045 x 10^4 =", correct_answer: "4.5"},
    {label: "C", text: "0.45 x 10^0 =", correct_answer: "0.45"},
    {label: "D", text: "0.45 x 10^2 =", correct_answer: "45"},
    {label: "E", text: "4500 x 10^-3 =", correct_answer: "4.5"},
    {label: "F", text: "4.5 x 10^-2 =", correct_answer: "0.045"},
    {label: "G", text: "0.0000045 x 10^5 =", correct_answer: "0.45"},
    {label: "H", text: "45 x 10^0 =", correct_answer: "45"},
    {label: "I", text: "45 x 10^-2 =", correct_answer: "0.45"},
    {label: "J", text: "0.45 x 10^1 =", correct_answer: "4.5"}
  ]),
  ex("3.1_12", "3.1", "Challenge", 12, "Are these numbers written in standard form?", [
    {label: "a", text: "4.5 x 10^3", correct_answer: "Yes"},
    {label: "b", text: "1.7 x 10^9", correct_answer: "Yes"},
    {label: "c", text: "32 x 10^5", correct_answer: "No"},
    {label: "d", text: "125 x 10^-2", correct_answer: "No"},
    {label: "e", text: "2.99 x 10^-8", correct_answer: "Yes"},
    {label: "f", text: "0.3 x 10^-7", correct_answer: "No"}
  ]),
  ex("3.1_13", "3.1", "Challenge", 13, "Write each number as a normal number.", [
    {label: "a", text: "2.7 x 10^2 =", correct_answer: "270"},
    {label: "b", text: "4.8 x 10^-3 =", correct_answer: "0.0048"},
    {label: "c", text: "1.25 x 10^5 =", correct_answer: "125000"}
  ]),
  ex("3.1_14", "3.1", "Challenge", 14, "Convert the measurements to the correct standard form.", [
    {label: "a", text: "11000 kg", correct_answer: "1.1 x 10^4 kg"},
    {label: "b", text: "384000 km", correct_answer: "3.84 x 10^5 km"},
    {label: "c", text: "150000000 km", correct_answer: "1.5 x 10^8 km"},
    {label: "d", text: "0.00005 m", correct_answer: "5 x 10^-5 m"}
  ]),

  // 3.2 Focus
  ex("3.2_1", "3.2", "Focus", 1, "Copy and complete these multiplications.", [
    {label: "a", text: "4 x 0.3 =", correct_answer: "1.2"},
    {label: "b", text: "7 x 0.4 =", correct_answer: "2.8"},
    {label: "c", text: "9 x -0.1 =", correct_answer: "-0.9"},
    {label: "d", text: "-15 x 0.2 =", correct_answer: "-3"},
    {label: "e", text: "8 x 0.02 =", correct_answer: "0.16"},
    {label: "f", text: "-5 x -0.04 =", correct_answer: "0.2"},
    {label: "g", text: "11 x 0.07 =", correct_answer: "0.77"}
  ]),
  ex("3.2_2", "3.2", "Focus", 2, "Copy and complete these divisions.", [
    {label: "a", text: "6 ÷ 0.3 =", correct_answer: "20"},
    {label: "b", text: "8 ÷ 0.2 =", correct_answer: "40"},
    {label: "c", text: "-9 ÷ 0.1 =", correct_answer: "-90"},
    {label: "d", text: "12 ÷ 0.4 =", correct_answer: "30"},
    {label: "e", text: "6 ÷ -0.02 =", correct_answer: "-300"},
    {label: "f", text: "8 ÷ 0.04 =", correct_answer: "200"},
    {label: "g", text: "-16 ÷ -0.08 =", correct_answer: "200"}
  ]),
  // 3.2 Practice
  ex("3.2_3", "3.2", "Practice", 3, "Work out mentally.", [
    {label: "a", text: "4 x 0.3 =", correct_answer: "1.2"},
    {label: "b", text: "13 x 0.2 =", correct_answer: "2.6"},
    {label: "c", text: "4 x 0.9 =", correct_answer: "3.6"},
    {label: "d", text: "0.9 x -9 =", correct_answer: "-8.1"},
    {label: "e", text: "0.3 x 11 =", correct_answer: "3.3"},
    {label: "f", text: "8 x -0.03 =", correct_answer: "-0.24"},
    {label: "g", text: "14 x 0.02 =", correct_answer: "0.28"},
    {label: "h", text: "-15 x -0.03 =", correct_answer: "0.45"},
    {label: "i", text: "0.02 x 70 =", correct_answer: "1.4"},
    {label: "j", text: "0.05 x -111 =", correct_answer: "-5.55"}
  ]),
  ex("3.2_4", "3.2", "Practice", 4, "Calculate the value for each card.", [
    {label: "A", text: "0.006 x 4 =", correct_answer: "0.024"},
    {label: "B", text: "40 x 0.06 =", correct_answer: "2.4"},
    {label: "C", text: "0.004 x 6 =", correct_answer: "0.024"},
    {label: "D", text: "4 x 0.06 =", correct_answer: "0.24"},
    {label: "E", text: "0.04 x 0.6 =", correct_answer: "0.024"},
    {label: "F", text: "0.6 x 4 =", correct_answer: "2.4"},
    {label: "G", text: "0.4 x 0.6 =", correct_answer: "0.24"},
    {label: "H", text: "0.4 x 6 =", correct_answer: "2.4"},
    {label: "I", text: "0.4 x 0.06 =", correct_answer: "0.024"},
    {label: "J", text: "0.006 x 40 =", correct_answer: "0.24"},
    {label: "K", text: "600 x 0.004 =", correct_answer: "2.4"},
    {label: "L", text: "6 x 0.04 =", correct_answer: "0.24"}
  ]),
  ex("3.2_5", "3.2", "Practice", 5, "Work out mentally.", [
    {label: "a", text: "6 ÷ 0.3 =", correct_answer: "20"},
    {label: "b", text: "8 ÷ 0.2 =", correct_answer: "40"},
    {label: "c", text: "18 ÷ 0.6 =", correct_answer: "30"},
    {label: "d", text: "-28 ÷ 0.7 =", correct_answer: "-40"},
    {label: "e", text: "20 ÷ 0.1 =", correct_answer: "200"},
    {label: "f", text: "5 ÷ -0.02 =", correct_answer: "-250"},
    {label: "g", text: "9 ÷ 0.03 =", correct_answer: "300"},
    {label: "h", text: "-30 ÷ -0.01 =", correct_answer: "3000"},
    {label: "i", text: "36 ÷ 0.18 =", correct_answer: "200"},
    {label: "j", text: "48 ÷ -0.12 =", correct_answer: "-400"}
  ]),
  ex("3.2_6", "3.2", "Practice", 6, "Write the correct answer.", [
    {label: "a", text: "0.9 ÷ 0.03 =", correct_answer: "30"},
    {label: "b", text: "3.5 ÷ 0.5 =", correct_answer: "7"},
    {label: "c", text: "0.08 ÷ 0.004 =", correct_answer: "20"},
    {label: "d", text: "0.25 ÷ 0.05 =", correct_answer: "5"}
  ]),
  ex("3.2_7", "3.2", "Practice", 7, "Work out mentally.", [
    {label: "a", text: "0.6 x 0.2 =", correct_answer: "0.12"},
    {label: "b", text: "4.5 x 0.3 =", correct_answer: "1.35"},
    {label: "c", text: "0.18 x 0.4 =", correct_answer: "0.072"},
    {label: "d", text: "0.06 x 2.5 =", correct_answer: "0.15"},
    {label: "e", text: "0.11 x 0.5 =", correct_answer: "0.055"},
    {label: "f", text: "0.6 ÷ 0.02 =", correct_answer: "30"},
    {label: "g", text: "2.7 ÷ 0.3 =", correct_answer: "9"},
    {label: "h", text: "0.45 ÷ 0.09 =", correct_answer: "5"},
    {label: "i", text: "0.28 ÷ 0.04 =", correct_answer: "7"},
    {label: "j", text: "3.6 ÷ 0.09 =", correct_answer: "40"}
  ]),
  ex("3.2_8", "3.2", "Practice", 8, "Write True or False for each of these statements.", [
    {label: "a", text: "11.23 x 1.5 > 11.23", correct_answer: "True"},
    {label: "b", text: "5.92 ÷ 0.75 > 5.92", correct_answer: "True"},
    {label: "c", text: "8.6 x 0.99 > 8.6", correct_answer: "False"},
    {label: "d", text: "0.49 ÷ 1.25 < 0.49", correct_answer: "True"}
  ]),
  ex("3.2_9", "3.2", "Practice", 9, "Is Hassan correct? (5 ÷ 50 = 0.1)", [
    {label: "a", text: "Is Hassan correct?", correct_answer: "Yes"}
  ]),
  ex("3.2_10", "3.2", "Practice", 10, "Work out the answer to each question.", [
    {label: "a", text: "(16 x 0.2) / (0.02 x 8) =", correct_answer: "20"},
    {label: "b", text: "(1500 x 0.03) / (7.5 x 0.2) =", correct_answer: "30"},
    {label: "c", text: "(0.25 x 100) / (0.002 x 25) =", correct_answer: "500"},
    {label: "d", text: "(80 x 0.2 x 0.2) / (40 x 0.4) =", correct_answer: "0.2"}
  ]),
  ex("3.2_11", "3.2", "Practice", 11, "Work out mentally.", [
    {label: "a.i", text: "11 x 0.1 =", correct_answer: "1.1"},
    {label: "a.ii", text: "11 x 0.2 =", correct_answer: "2.2"},
    {label: "a.iii", text: "11 x 0.3 =", correct_answer: "3.3"},
    {label: "a.iv", text: "11 x 0.4 =", correct_answer: "4.4"},
    {label: "a.v", text: "11 x 0.5 =", correct_answer: "5.5"},
    {label: "a.vi", text: "11 x 0.6 =", correct_answer: "6.6"},
    {label: "c.i", text: "8 ÷ 0.1 =", correct_answer: "80"},
    {label: "c.ii", text: "8 ÷ 0.2 =", correct_answer: "40"},
    {label: "c.iii", text: "8 ÷ 0.4 =", correct_answer: "20"},
    {label: "c.iv", text: "8 ÷ 0.5 =", correct_answer: "16"},
    {label: "c.v", text: "8 ÷ 0.8 =", correct_answer: "10"}
  ]),
  // 3.2 Challenge
  ex("3.2_12", "3.2", "Challenge", 12, "Use the fact that 45 x 352 = 15840 to write the answers to these calculations.", [
    {label: "a", text: "45 x 3.52 =", correct_answer: "158.4"},
    {label: "b", text: "4.5 x 35.2 =", correct_answer: "158.4"},
    {label: "c", text: "0.45 x 0.0352 =", correct_answer: "0.01584"},
    {label: "d", text: "15840 ÷ 45 =", correct_answer: "352"},
    {label: "e", text: "15.840 ÷ 45 =", correct_answer: "0.352"},
    {label: "f", text: "1.5840 ÷ 0.45 =", correct_answer: "3.52"}
  ]),
  ex("3.2_13", "3.2", "Challenge", 13, "Estimate and work out the answers to these calculations.", [
    {label: "a", text: "6.21 x 43.7 =", correct_answer: "271.377"},
    {label: "b", text: "207.9 ÷ 0.42 =", correct_answer: "495"},
    {label: "c", text: "75 x 4.8 =", correct_answer: "360"}
  ]),
  ex("3.2_14", "3.2", "Challenge", 14, "Work out the area of each shape mentally.", [
    {label: "a", text: "Rectangle (6m x 0.9m) =", correct_answer: "5.4 m2"},
    {label: "b", text: "Triangle (18m x 0.8m) =", correct_answer: "7.2 m2"},
    {label: "c", text: "L-shape =", correct_answer: "0.48 m2"},
    {label: "d", text: "Circle (d=0.2m, pi=3.1) =", correct_answer: "0.031 m2"}
  ]),
  ex("3.2_15", "3.2", "Challenge", 15, "A rectangle has an area of 0.32m2. The height is 0.08m. Length?", [
    {label: "15", text: "Length =", correct_answer: "4 m"}
  ]),
  ex("3.2_16", "3.2", "Challenge", 16, "A circle has circumference 2.17m. Radius? (pi=3.1)", [
    {label: "16", text: "Radius =", correct_answer: "0.35 m"}
  ]),
  ex("3.2_17", "3.2", "Challenge", 17, "Write True or False for each statement.", [
    {label: "a", text: "0.4^2 = 0.16", correct_answer: "True"},
    {label: "b", text: "1.2^2 = 1.44", correct_answer: "True"},
    {label: "c", text: "0.05^2 = 0.025", correct_answer: "False"},
    {label: "d", text: "sqrt(0.09) = 0.03", correct_answer: "False"},
    {label: "e", text: "sqrt(1.69) = 1.3", correct_answer: "True"},
    {label: "f", text: "(sqrt(0.4))^2 = 0.4", correct_answer: "True"}
  ]),
  // 3.3 Focus
  ex("3.3_1", "3.3", "Focus", 1, "Copy and complete the workings for these percentage increases.", [
    {label: "a", text: "$300 increased by 15%", correct_answer: "345"},
    {label: "b", text: "$200 increased by 20%", correct_answer: "240"},
    {label: "c", text: "$400 increased by 32%", correct_answer: "528"}
  ]),
  ex("3.3_2", "3.3", "Focus", 2, "Copy and complete the workings for these percentage decreases.", [
    {label: "a", text: "$300 decreased by 15%", correct_answer: "255"},
    {label: "b", text: "$200 decreased by 20%", correct_answer: "160"},
    {label: "c", text: "$400 decreased by 32%", correct_answer: "272"}
  ]),
  ex("3.3_3", "3.3", "Focus", 3, "Match each rectangular card showing percentage change with the correct oval multiplier card.", [
    {label: "A", text: "increase by 10%", correct_answer: "vi (1.1)"},
    {label: "B", text: "increase by 40%", correct_answer: "iii (1.4)"},
    {label: "C", text: "decrease by 25%", correct_answer: "i (0.75)"},
    {label: "D", text: "decrease by 5%", correct_answer: "iv (0.95)"},
    {label: "E", text: "increase by 4%", correct_answer: "ii (1.04)"},
    {label: "F", text: "decrease by 62%", correct_answer: "v (0.38)"}
  ]),
  ex("3.3_4", "3.3", "Focus", 4, "Copy and complete the workings for these compound percentage changes.", [
    {label: "a", text: "$800 increased by 10%, then increased by 20%", correct_answer: "1056"},
    {label: "b", text: "$800 decreased by 10%, then decreased by 20%", correct_answer: "576"},
    {label: "c", text: "$800 increased by 25%, then decreased by 40%", correct_answer: "600"},
    {label: "d", text: "$800 increased by 5%, then decreased by 15%", correct_answer: "714"}
  ]),
  ex("3.3_5", "3.3", "Focus", 5, "Compound calculations and comparison.", [
    {label: "a_i", text: "200 increased by 10%, then decreased by 10%", correct_answer: "198"},
    {label: "a_ii", text: "200 decreased by 10%, then increased by 10%", correct_answer: "198"},
    {label: "b", text: "Which sign (<, > or =) is missing: 200 inc 10% then dec 10% [ ] 200 dec 10% then inc 10%", correct_answer: "="},
    {label: "c_i", text: "40 dec 30%, then inc 30% [ ] 40 inc 30%, then dec 30%", correct_answer: "="},
    {label: "c_ii", text: "156 inc 2%, then dec 2% [ ] 156 dec 2%, then inc 2%", correct_answer: "="}
  ]),
  // 3.3 Practice
  ex("3.3_6", "3.3", "Practice", 6, "Use Raj's method (continuous multiplication) to work out the final values.", [
    {label: "a_i", text: "60 increased by 30%, then increased by 10%", correct_answer: "85.8"},
    {label: "a_ii", text: "200 increased by 25%, then increased by 45%", correct_answer: "362.5"}
  ]),
  ex("3.3_6b", "3.3", "Practice", 6, "Use Mari's method (find the combined multiplier first) to work out the final values.", [
    {label: "b_i", text: "300 increased by 80%, then increased by 65%", correct_answer: "891"},
    {label: "b_ii", text: "400 increased by 16%, then increased by 5%", correct_answer: "48.72"}
  ]),
  ex("3.3_7", "3.3", "Practice", 7, "Petrol price changes over two weeks. In week 1 it increases by 5%. In week 2 it increases by 2%.", [
    {label: "a", text: "Work out the total combined multiplier:", correct_answer: "1.071"},
    {label: "b", text: "Start price was $1.20, what is the price at the end? (Round to nearest cent)", correct_answer: "1.29"}
  ]),
  ex("3.3_8", "3.3", "Practice", 8, "Work out the final value after compound percentage decreases.", [
    {label: "a_i", text: "Raj's method: 80 decreased by 40%, then decreased by 30%", correct_answer: "33.6"},
    {label: "a_ii", text: "Raj's method: 600 decreased by 75%, then decreased by 20%", correct_answer: "120"},
    {label: "b_i", text: "Mari's method: 200 decreased by 15%, then decreased by 25%", correct_answer: "127.5"},
    {label: "b_ii", text: "Mari's method: 90 decreased by 10%, then decreased by 5%", correct_answer: "76.95"}
  ]),
  ex("3.3_9", "3.3", "Practice", 9, "Marcus buys a computer. In Year 1, value decreases by 25%. In Year 2, value decreases by 16%.", [
    {label: "a", text: "Work out the total combined multiplier:", correct_answer: "0.63"},
    {label: "b", text: "Marcus pays $840. What will be the value after two years?", correct_answer: "529.20"}
  ]),
  // 3.3 Challenge
  ex("3.3_10", "3.3", "Challenge", 10, "Harper invests $4000 in a bank account. 5% compound interest is added at the end of each year for 5 years. Complete the bank statement.", [
    {label: "Year 1", text: "4000 × 1.05", correct_answer: "4200.00"},
    {label: "Year 2", text: "4000 × (1.05)^2", correct_answer: "4410.00"},
    {label: "Year 3", text: "4000 × (1.05)^3", correct_answer: "4630.50"},
    {label: "Year 4", text: "4000 × (1.05)^4", correct_answer: "4862.03"},
    {label: "Year 5", text: "4000 × (1.05)^5", correct_answer: "5105.13"}
  ]),
  ex("3.3_11", "3.3", "Challenge", 11, "A scooter has a value of $1800 and decreases at a steady rate of 12% per year.", [
    {label: "a_i", text: "Value after 1 year?", correct_answer: "1584"},
    {label: "a_ii", text: "Value after 2 years?", correct_answer: "1393.92"},
    {label: "a_iii", text: "Value after 3 years?", correct_answer: "1226.65"},
    {label: "b", text: "What does 1800 × (0.88)^7 represent?", correct_answer: "value after 7 years"},
    {label: "c", text: "What does 1800 × (0.88)^12 represent?", correct_answer: "value after 12 years"},
    {label: "d", text: "In which year does the value first fall below $1000?", correct_answer: "5"}
  ]),
  ex("3.3_12", "3.3", "Challenge", 12, "Match each compound rectangular change card with its correct oval combined multiplier card.", [
    {label: "A", text: "30% increase then 25% decrease", correct_answer: "ii (0.975)"},
    {label: "B", text: "23% increase then 10% decrease", correct_answer: "v (1.107)"},
    {label: "C", text: "85% decrease then 120% increase", correct_answer: "i (0.33)"},
    {label: "D", text: "15% decrease then 132% increase", correct_answer: "iv (1.972)"},
    {label: "E", text: "Work out the multiplier for: 125% increase then 76% decrease", correct_answer: "0.54"}
  ]),
  ex("3.3_13", "3.3", "Challenge", 13, "Find the missing percentages or numbers in these multi-step chain calculations.", [
    {label: "a", text: "60% increase then [blank]% decrease → multiplier = 0.88. Find the missing decrease %:", correct_answer: "45"},
    {label: "b", text: "15% decrease then [blank]% increase → multiplier = 0.952. Find the missing increase %:", correct_answer: "12"},
    {label: "c", text: "[blank]% increase then 24% increase → multiplier = 1.302. Find the missing start increase %:", correct_answer: "5"}
  ]),
  ex("3.3_14", "3.3", "Challenge", 14, "Money is increased by 8%, then decreased by 15%, then increased by 20%.", [
    {label: "a", text: "Write the net single multiplier for this entire chain:", correct_answer: "1.1016"},
    {label: "b", text: "If the final amount is $2643.84, find the original starting amount:", correct_answer: "2400"}
  ]),
  ex("3.3_15", "3.3", "Challenge", 15, "Find two compound percentage change options that give the target multiplier.", [
    {label: "a", text: "Find the missing multiplier to break down 0.6 if one option is 0.8 (0.8 × [blank] = 0.6):", correct_answer: "0.75"},
    {label: "b", text: "Find the missing multiplier to break down 1.5 if one option is 1.25 (1.25 × [blank] = 1.5):", correct_answer: "1.2"}
  ]),
  ex("3.3_16", "3.3", "Challenge", 16, "The number of fish in a lake decreases at a steady rate of 20% each year. After 6 years, the population is 131,072. How many fish were there at the very start?", [
    {label: "16", text: "Find the initial population of fish", correct_answer: "500000"}
  ])
];

const jsContent = `export const exercisesData = ${JSON.stringify(exercisesData, null, 2)};\n`;
fs.writeFileSync('/Users/personificationofkindness/Documents/mathproject/src/data.js', jsContent);
