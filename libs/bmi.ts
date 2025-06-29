export function convertWeight(
  weight: number,
  fromUnit: string,
  toUnit: string
) {
  const conversionFactors: Record<string, any> = {
    kg: { lbs: 2.20462, kg: 1 },
    lbs: { kg: 0.453592, lbs: 1 },
  };
  return (
    weight *
    (conversionFactors[fromUnit.toLowerCase()][toUnit.toLowerCase()] || 1)
  );
}

export function convertHeight(
  height: number,
  fromUnit: string,
  toUnit: string
) {
  const conversionFactors: Record<string, any> = {
    cm: { m: 0.01, in: 0.393701, cm: 1 },
    in: { cm: 2.54, m: 0.0254, in: 1 },
    m: { cm: 100, in: 39.3701, m: 1 },
    ft: { cm: 30.48, m: 0.3048, in: 12, ft: 1 },
  };
  return (
    height *
    (conversionFactors[fromUnit.toLowerCase()][toUnit.toLowerCase()] || 1)
  );
}

export function calculateBMI(
  weight: number,
  height: number,
  weightUnit: string = "kg",
  heightUnit: string = "m"
) {
  weight = convertWeight(weight, weightUnit, "kg");
  height = convertHeight(height, heightUnit, "m");

  let bmi = weight / (height * height);
  bmi = parseFloat(bmi.toFixed(2)); // Round to 2 decimal places

  let category, color;
  if (bmi < 16) {
    category = "Severe Thinness";
    color = "red";
  } else if (bmi >= 16 && bmi < 17) {
    category = "Moderate Thinness";
    color = "orange";
  } else if (bmi >= 17 && bmi < 18.5) {
    category = "Mild Thinness";
    color = "yellow";
  } else if (bmi >= 18.5 && bmi < 25) {
    category = "Normal";
    color = "green";
  } else if (bmi >= 25 && bmi < 30) {
    category = "Overweight";
    color = "yellow";
  } else if (bmi >= 30 && bmi < 35) {
    category = "Obese Class I";
    color = "orange";
  } else if (bmi >= 35 && bmi < 40) {
    category = "Obese Class II";
    color = "red";
  } else {
    category = "Obese Class III";
    color = "darkred";
  }

  return {
    bmi: bmi,
    category: category,
    color: color,
    weight: weight.toFixed(2) + " kg",
    height: height.toFixed(2) + " m",
    details: BMIDetails(weight, height, weightUnit, heightUnit),
  };
}

export function BMIDetails(
  weight: number,
  height: number,
  weightUnit: string = "kg",
  heightUnit: string = "m"
) {
  weight = convertWeight(weight, weightUnit, "kg");
  height = convertHeight(height, heightUnit, "m");

  let bmi = weight / (height * height);
  let bmiPrime = bmi / 25;
  let ponderalIndex = weight / Math.pow(height, 3);
  let minHealthyWeightKg = 18.5 * (height * height);
  let maxHealthyWeightKg = 25 * (height * height);
  let minHealthyWeightLbs = convertWeight(minHealthyWeightKg, "kg", "lbs");
  let maxHealthyWeightLbs = convertWeight(maxHealthyWeightKg, "kg", "lbs");
  let weightToLose = weight - maxHealthyWeightKg;

  return {
    "Healthy BMI range": "18.5 kg/m2 - 25 kg/m2",
    "Healthy weight for the height": `${minHealthyWeightLbs.toFixed(1)} lbs - ${maxHealthyWeightLbs.toFixed(1)} lbs`,
    "Weight to lose to reach BMI of 25":
      weightToLose > 0
        ? `${convertWeight(weightToLose, "kg", "lbs").toFixed(1)} lbs`
        : "None",
    "BMI Prime": bmiPrime.toFixed(2),
    "Ponderal Index": ponderalIndex.toFixed(2) + " kg/m3",
  };
}
