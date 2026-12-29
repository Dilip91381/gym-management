import { useState } from "react";
import {
  Apple,
  ArrowDownRight,
  ArrowUpRight,
  Beef,
  Flame,
  Leaf,
  Scale,
  Sparkles,
  Wheat,
} from "lucide-react";

interface DietGoal {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  calorie: string;
  calorieIcon: typeof ArrowDownRight;
  protein: string;
  carbs: string;
  fats: string;
  foods: string[];
  mealPlan: string[];
  tips: string[];
}

const DIET_GOALS: DietGoal[] = [
  {
    id: "weight-loss",
    title: "Weight Loss",
    shortTitle: "Weight loss",
    description: "Eat fewer calories than you burn while keeping protein high and meals filling.",
    calorie: "Calorie deficit",
    calorieIcon: ArrowDownRight,
    protein: "High protein",
    carbs: "Moderate carbs",
    fats: "Low to moderate fats",
    foods: ["Chicken breast", "Fish", "Eggs", "Greek yogurt", "Dal", "Paneer", "Oats", "Vegetables", "Fruit", "Whole grains"],
    mealPlan: ["Breakfast: Oats + eggs or Greek yogurt + fruit", "Lunch: Grilled chicken/fish or dal + brown rice + vegetables", "Snack: Fruit + roasted chana or yogurt", "Dinner: Paneer/tofu or chicken + salad + a small whole-grain portion"],
    tips: ["Use a small calorie deficit and track portions.", "Drink enough water and include 25-35 g fiber daily.", "Avoid liquid calories and frequent fried snacks."],
  },
  {
    id: "fat-loss",
    title: "Fat Loss",
    shortTitle: "Fat loss",
    description: "Preserve muscle while reducing body fat through protein, strength training, and a controlled deficit.",
    calorie: "Small calorie deficit",
    calorieIcon: Flame,
    protein: "Very high protein",
    carbs: "Around workouts",
    fats: "Healthy fats",
    foods: ["Lean chicken", "Egg whites", "Fish", "Cottage cheese", "Beans", "Sweet potato", "Brown rice", "Broccoli", "Berries", "Olive oil"],
    mealPlan: ["Breakfast: Egg whites + oats + berries", "Lunch: Chicken or tofu + brown rice + broccoli", "Pre-workout: Banana + yogurt or a small oat meal", "Dinner: Fish or paneer + vegetables + sweet potato"],
    tips: ["Keep protein steady across all meals.", "Strength train 3-5 days each week.", "Do not cut fats or carbs to zero; balance them."],
  },
  {
    id: "muscle-gain",
    title: "Muscle Gain",
    shortTitle: "Muscle gain",
    description: "Use a slight calorie surplus with enough protein and carbohydrate to support training and recovery.",
    calorie: "Small calorie surplus",
    calorieIcon: ArrowUpRight,
    protein: "High protein",
    carbs: "High carbs",
    fats: "Moderate healthy fats",
    foods: ["Chicken", "Eggs", "Fish", "Milk", "Paneer", "Soy", "Lentils", "Rice", "Potatoes", "Bananas", "Oats", "Nuts"],
    mealPlan: ["Breakfast: Oats + milk + eggs or paneer + banana", "Lunch: Rice + chicken/tofu + dal + vegetables", "Pre-workout: Banana + yogurt or toast + peanut butter", "Dinner: Fish/chicken + potatoes + salad", "Before bed: Milk or Greek yogurt + nuts"],
    tips: ["Aim for a 200-300 calorie daily surplus.", "Distribute protein over 4-5 meals.", "Progressively increase workout weights and volume."],
  },
  {
    id: "fat-gain",
    title: "Healthy Fat Gain",
    shortTitle: "Healthy gain",
    description: "For healthy weight gain, increase calories gradually with nutrient-dense foods and strength training.",
    calorie: "Moderate calorie surplus",
    calorieIcon: Scale,
    protein: "Adequate protein",
    carbs: "High carbs",
    fats: "Energy-dense healthy fats",
    foods: ["Milk", "Cheese", "Peanut butter", "Avocado", "Nuts", "Seeds", "Rice", "Pasta", "Potatoes", "Eggs", "Chicken", "Full-fat yogurt"],
    mealPlan: ["Breakfast: Full-fat yogurt + oats + nuts + banana", "Lunch: Pasta/rice + chicken or paneer + olive oil", "Snack: Milkshake with banana + peanut butter", "Dinner: Potato/rice + fish/chicken + vegetables", "Before bed: Cheese or yogurt + nuts"],
    tips: ["Increase calories slowly instead of eating only junk food.", "Add one extra calorie-dense snack each day.", "Use strength training to gain lean mass rather than only fat."],
  },
  {
    id: "maintenance",
    title: "Weight Maintenance",
    shortTitle: "Maintenance",
    description: "Match calories to your daily use while eating a balanced mix of protein, carbs, fats, and fiber.",
    calorie: "Calorie balance",
    calorieIcon: Sparkles,
    protein: "Balanced protein",
    carbs: "Balanced carbs",
    fats: "Healthy fats",
    foods: ["Lean meats", "Fish", "Eggs", "Dal", "Paneer", "Vegetables", "Fruit", "Rice", "Roti", "Oats", "Nuts", "Olive oil"],
    mealPlan: ["Breakfast: Eggs or paneer + whole-grain toast + fruit", "Lunch: Roti/rice + dal or lean meat + vegetables", "Snack: Fruit + nuts or yogurt", "Dinner: Balanced plate with protein, vegetables, and whole grains"],
    tips: ["Keep portion sizes consistent from week to week.", "Eat mostly minimally processed foods.", "Adjust calories if your weight changes for 2-3 weeks."],
  },
];

export default function DietChart() {
  const [activeGoal, setActiveGoal] = useState(DIET_GOALS[0]);
  const CalorieIcon = activeGoal.calorieIcon;

  return (
    <div className="diet-chart">
      <header className="diet-heading">
        <div>
          <p>Nutrition guide</p>
          <h1>Diet Chart</h1>
          <span>Choose a goal to see the foods, nutrition balance, and meal plan you need.</span>
        </div>
        <div className="diet-heading-icon"><Apple size={24} /></div>
      </header>

      <div className="diet-goal-tabs" aria-label="Diet goals">
        {DIET_GOALS.map((goal) => (
          <button
            key={goal.id}
            type="button"
            className={activeGoal.id === goal.id ? "selected" : ""}
            onClick={() => setActiveGoal(goal)}
          >
            {goal.shortTitle}
          </button>
        ))}
      </div>

      <section className="diet-summary">
        <div className="diet-summary-copy">
          <span>Selected goal</span>
          <h2>{activeGoal.title}</h2>
          <p>{activeGoal.description}</p>
        </div>
        <div className="diet-metrics">
          <article><CalorieIcon size={18} /><span>Calories</span><b>{activeGoal.calorie}</b></article>
          <article><Beef size={18} /><span>Protein</span><b>{activeGoal.protein}</b></article>
          <article><Wheat size={18} /><span>Carbohydrates</span><b>{activeGoal.carbs}</b></article>
          <article><Leaf size={18} /><span>Fats</span><b>{activeGoal.fats}</b></article>
        </div>
      </section>

      <div className="diet-layout">
        <section className="diet-panel">
          <div className="diet-panel-heading">
            <div><Apple size={18} /><h2>Foods to include</h2></div>
            <span>Choose from this list</span>
          </div>
          <div className="diet-food-grid">
            {activeGoal.foods.map((food) => <span key={food}>{food}</span>)}
          </div>
        </section>

        <section className="diet-panel">
          <div className="diet-panel-heading">
            <div><Flame size={18} /><h2>Daily meal plan</h2></div>
            <span>Sample schedule</span>
          </div>
          <div className="diet-meals">
            {activeGoal.mealPlan.map((meal) => (
              <div key={meal}><i /><span>{meal}</span></div>
            ))}
          </div>
        </section>

        <section className="diet-panel diet-tips">
          <div className="diet-panel-heading">
            <div><Sparkles size={18} /><h2>Important tips</h2></div>
          </div>
          <ul>
            {activeGoal.tips.map((tip) => <li key={tip}>{tip}</li>)}
          </ul>
          <p>Nutrition needs vary by age, height, activity, and medical history. For a personalized plan, consult a registered dietitian or doctor.</p>
        </section>
      </div>
    </div>
  );
}
