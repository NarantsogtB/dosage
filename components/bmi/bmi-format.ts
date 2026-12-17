/** БЖИ-ийн харуулах формат. Тооцоолохгүй. */

export const bmiText = (bmi: number): string => bmi.toFixed(1);

const MINUS = "−";

/** z-оноо: тэмдэгтэй, 2 орон — «+1.24», «−0.50». */
export const zText = (z: number): string => (z < 0 ? `${MINUS}${Math.abs(z).toFixed(2)}` : `+${z.toFixed(2)}`);

const EDGE_LOW = 0.1;
const EDGE_HIGH = 99.9;

/** Перцентиль: 1 орон, хязгаарт «<0.1», «>99.9». */
export const percentileText = (p: number): string => {
  if (p < EDGE_LOW) return `<${EDGE_LOW}`;
  return p > EDGE_HIGH ? `>${EDGE_HIGH}` : p.toFixed(1);
};

/** «3 нас 4 сар» эсвэл «8 сар». */
export const ageText = (ageMonths: number): string => {
  const years = Math.floor(ageMonths / 12);
  const months = ageMonths % 12;
  return years === 0 ? `${months} сар` : `${years} нас ${months} сар`;
};
