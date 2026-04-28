// Comprehensive exercise database for Prime Forge

export interface ExerciseData {
  name: string
  muscle: string
  equipment: string
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  instructions: string[]
  defaultSets: number
  defaultReps: string
  defaultRest: string
  caloriesPerSet: number
}

export const exerciseDatabase: ExerciseData[] = [
  // CHEST
  { name: 'Bench Press', muscle: 'chest', equipment: 'gym', difficulty: 'intermediate', instructions: ['Lie flat on bench', 'Grip bar slightly wider than shoulders', 'Lower bar to mid-chest', 'Press up explosively'], defaultSets: 4, defaultReps: '8-10', defaultRest: '90s', caloriesPerSet: 12 },
  { name: 'Incline Dumbbell Press', muscle: 'chest', equipment: 'gym', difficulty: 'intermediate', instructions: ['Set bench to 30-45 degree incline', 'Press dumbbells up from chest level', 'Squeeze at the top', 'Lower with control'], defaultSets: 3, defaultReps: '10-12', defaultRest: '75s', caloriesPerSet: 10 },
  { name: 'Push-ups', muscle: 'chest', equipment: 'home', difficulty: 'beginner', instructions: ['Hands shoulder-width apart', 'Body in straight line', 'Lower chest to floor', 'Push back up'], defaultSets: 3, defaultReps: '12-15', defaultRest: '60s', caloriesPerSet: 8 },
  { name: 'Cable Flyes', muscle: 'chest', equipment: 'gym', difficulty: 'intermediate', instructions: ['Set cables at chest height', 'Arms slightly bent', 'Bring hands together', 'Squeeze chest at peak contraction'], defaultSets: 3, defaultReps: '12-15', defaultRest: '60s', caloriesPerSet: 8 },
  { name: 'Diamond Push-ups', muscle: 'chest', equipment: 'home', difficulty: 'intermediate', instructions: ['Hands close together forming diamond', 'Elbows close to body', 'Lower chest to hands', 'Push back up'], defaultSets: 3, defaultReps: '10-12', defaultRest: '60s', caloriesPerSet: 9 },
  { name: 'Dumbbell Flyes', muscle: 'chest', equipment: 'gym', difficulty: 'beginner', instructions: ['Lie flat on bench', 'Arms extended above chest', 'Lower weights to sides with slight bend', 'Bring back together'], defaultSets: 3, defaultReps: '12-15', defaultRest: '60s', caloriesPerSet: 7 },
  { name: 'Decline Push-ups', muscle: 'chest', equipment: 'home', difficulty: 'intermediate', instructions: ['Feet elevated on surface', 'Hands on floor shoulder-width', 'Lower chest to floor', 'Push back up'], defaultSets: 3, defaultReps: '10-12', defaultRest: '60s', caloriesPerSet: 9 },

  // BACK
  { name: 'Deadlift', muscle: 'back', equipment: 'gym', difficulty: 'advanced', instructions: ['Feet hip-width apart', 'Grip bar just outside knees', 'Keep back straight', 'Drive through heels'], defaultSets: 4, defaultReps: '5-6', defaultRest: '120s', caloriesPerSet: 15 },
  { name: 'Pull-ups', muscle: 'back', equipment: 'gym', difficulty: 'intermediate', instructions: ['Grip bar overhand wide', 'Hang fully extended', 'Pull chin above bar', 'Lower with control'], defaultSets: 4, defaultReps: '6-8', defaultRest: '90s', caloriesPerSet: 11 },
  { name: 'Barbell Rows', muscle: 'back', equipment: 'gym', difficulty: 'intermediate', instructions: ['Hinge at hips 45 degrees', 'Pull bar to lower chest', 'Squeeze shoulder blades', 'Lower with control'], defaultSets: 4, defaultReps: '8-10', defaultRest: '90s', caloriesPerSet: 12 },
  { name: 'Lat Pulldown', muscle: 'back', equipment: 'gym', difficulty: 'beginner', instructions: ['Grip bar wide overhand', 'Pull bar to upper chest', 'Squeeze lats at bottom', 'Extend arms fully'], defaultSets: 3, defaultReps: '10-12', defaultRest: '75s', caloriesPerSet: 9 },
  { name: 'Seated Cable Row', muscle: 'back', equipment: 'gym', difficulty: 'beginner', instructions: ['Sit upright at cable machine', 'Pull handle to abdomen', 'Squeeze shoulder blades together', 'Return with control'], defaultSets: 3, defaultReps: '10-12', defaultRest: '75s', caloriesPerSet: 9 },
  { name: 'Superman Hold', muscle: 'back', equipment: 'home', difficulty: 'beginner', instructions: ['Lie face down', 'Lift arms and legs off ground', 'Hold at top position', 'Lower with control'], defaultSets: 3, defaultReps: '12-15', defaultRest: '45s', caloriesPerSet: 5 },
  { name: 'Inverted Rows', muscle: 'back', equipment: 'home', difficulty: 'beginner', instructions: ['Use a sturdy bar at waist height', 'Body straight, heels on floor', 'Pull chest to bar', 'Lower with control'], defaultSets: 3, defaultReps: '10-12', defaultRest: '60s', caloriesPerSet: 8 },

  // SHOULDERS
  { name: 'Overhead Press', muscle: 'shoulders', equipment: 'gym', difficulty: 'intermediate', instructions: ['Bar at collarbone height', 'Press overhead', 'Lock out at top', 'Lower to starting position'], defaultSets: 4, defaultReps: '8-10', defaultRest: '90s', caloriesPerSet: 11 },
  { name: 'Lateral Raises', muscle: 'shoulders', equipment: 'gym', difficulty: 'beginner', instructions: ['Dumbbells at sides', 'Raise arms to shoulder height', 'Slight bend in elbows', 'Lower with control'], defaultSets: 3, defaultReps: '12-15', defaultRest: '60s', caloriesPerSet: 7 },
  { name: 'Face Pulls', muscle: 'shoulders', equipment: 'gym', difficulty: 'beginner', instructions: ['Set cable at face height', 'Pull rope to face', 'Spread rope apart', 'Squeeze rear delts'], defaultSets: 3, defaultReps: '15-20', defaultRest: '60s', caloriesPerSet: 6 },
  { name: 'Pike Push-ups', muscle: 'shoulders', equipment: 'home', difficulty: 'intermediate', instructions: ['Push-up position, hips high', 'Bend elbows, lower head to floor', 'Push back up', 'Keep hips elevated'], defaultSets: 3, defaultReps: '8-10', defaultRest: '75s', caloriesPerSet: 9 },
  { name: 'Front Raises', muscle: 'shoulders', equipment: 'gym', difficulty: 'beginner', instructions: ['Dumbbells in front of thighs', 'Raise to shoulder height', 'Keep arms straight', 'Lower with control'], defaultSets: 3, defaultReps: '12-15', defaultRest: '60s', caloriesPerSet: 6 },

  // LEGS
  { name: 'Squat', muscle: 'legs', equipment: 'gym', difficulty: 'intermediate', instructions: ['Bar on upper back', 'Feet shoulder-width apart', 'Lower to parallel', 'Drive back up'], defaultSets: 4, defaultReps: '8-10', defaultRest: '120s', caloriesPerSet: 14 },
  { name: 'Romanian Deadlift', muscle: 'legs', equipment: 'gym', difficulty: 'intermediate', instructions: ['Hold bar at hip height', 'Hinge forward at hips', 'Keep legs slightly bent', 'Feel stretch in hamstrings'], defaultSets: 3, defaultReps: '10-12', defaultRest: '90s', caloriesPerSet: 12 },
  { name: 'Leg Press', muscle: 'legs', equipment: 'gym', difficulty: 'beginner', instructions: ['Feet on platform shoulder-width', 'Lower platform', 'Push through heels', 'Dont lock knees at top'], defaultSets: 4, defaultReps: '10-12', defaultRest: '90s', caloriesPerSet: 12 },
  { name: 'Lunges', muscle: 'legs', equipment: 'home', difficulty: 'beginner', instructions: ['Step forward with one leg', 'Lower back knee towards floor', 'Push back to start', 'Alternate legs'], defaultSets: 3, defaultReps: '12 each', defaultRest: '60s', caloriesPerSet: 10 },
  { name: 'Bulgarian Split Squat', muscle: 'legs', equipment: 'gym', difficulty: 'advanced', instructions: ['Rear foot elevated on bench', 'Lower into single-leg squat', 'Keep torso upright', 'Drive through front heel'], defaultSets: 3, defaultReps: '8-10 each', defaultRest: '90s', caloriesPerSet: 11 },
  { name: 'Calf Raises', muscle: 'legs', equipment: 'gym', difficulty: 'beginner', instructions: ['Stand on edge of platform', 'Lower heels below platform', 'Raise up on toes', 'Squeeze at top'], defaultSets: 4, defaultReps: '15-20', defaultRest: '45s', caloriesPerSet: 5 },
  { name: 'Wall Sits', muscle: 'legs', equipment: 'home', difficulty: 'beginner', instructions: ['Back against wall', 'Slide down to 90 degrees', 'Hold position', 'Keep thighs parallel'], defaultSets: 3, defaultReps: '30-45s hold', defaultRest: '45s', caloriesPerSet: 7 },
  { name: 'Jump Squats', muscle: 'legs', equipment: 'home', difficulty: 'intermediate', instructions: ['Squat down', 'Explode upward jumping', 'Land softly', 'Immediately descend into next rep'], defaultSets: 3, defaultReps: '10-12', defaultRest: '75s', caloriesPerSet: 12 },

  // ARMS
  { name: 'Barbell Curl', muscle: 'biceps', equipment: 'gym', difficulty: 'beginner', instructions: ['Grip bar shoulder-width', 'Curl weight up', 'Squeeze biceps at top', 'Lower with control'], defaultSets: 3, defaultReps: '10-12', defaultRest: '60s', caloriesPerSet: 7 },
  { name: 'Hammer Curls', muscle: 'biceps', equipment: 'gym', difficulty: 'beginner', instructions: ['Dumbbells at sides, palms facing', 'Curl up keeping palms facing', 'Squeeze at top', 'Lower with control'], defaultSets: 3, defaultReps: '10-12', defaultRest: '60s', caloriesPerSet: 7 },
  { name: 'Tricep Pushdown', muscle: 'triceps', equipment: 'gym', difficulty: 'beginner', instructions: ['Grip rope or bar at cable', 'Push down until arms extended', 'Squeeze triceps', 'Return with control'], defaultSets: 3, defaultReps: '10-12', defaultRest: '60s', caloriesPerSet: 7 },
  { name: 'Skull Crushers', muscle: 'triceps', equipment: 'gym', difficulty: 'intermediate', instructions: ['Lie on bench with EZ bar', 'Lower bar to forehead', 'Keep elbows fixed', 'Extend back to start'], defaultSets: 3, defaultReps: '10-12', defaultRest: '60s', caloriesPerSet: 8 },
  { name: 'Close-grip Bench Press', muscle: 'triceps', equipment: 'gym', difficulty: 'intermediate', instructions: ['Hands shoulder-width on bar', 'Lower to mid-chest', 'Keep elbows close', 'Press up forcefully'], defaultSets: 3, defaultReps: '8-10', defaultRest: '75s', caloriesPerSet: 10 },
  { name: 'Dips', muscle: 'triceps', equipment: 'gym', difficulty: 'intermediate', instructions: ['Hands on parallel bars', 'Lower body until arms at 90 degrees', 'Lean slightly forward', 'Push back up'], defaultSets: 3, defaultReps: '8-10', defaultRest: '75s', caloriesPerSet: 10 },
  { name: 'Tricep Dips (Chair)', muscle: 'triceps', equipment: 'home', difficulty: 'beginner', instructions: ['Hands on chair edge', 'Lower body by bending elbows', 'Keep back close to chair', 'Push back up'], defaultSets: 3, defaultReps: '10-15', defaultRest: '60s', caloriesPerSet: 7 },

  // CORE
  { name: 'Plank', muscle: 'core', equipment: 'home', difficulty: 'beginner', instructions: ['Forearms on ground', 'Body in straight line', 'Engage core', 'Hold position'], defaultSets: 3, defaultReps: '30-60s hold', defaultRest: '45s', caloriesPerSet: 5 },
  { name: 'Hanging Leg Raises', muscle: 'core', equipment: 'gym', difficulty: 'advanced', instructions: ['Hang from pull-up bar', 'Raise legs to 90 degrees', 'Keep legs straight', 'Lower with control'], defaultSets: 3, defaultReps: '10-12', defaultRest: '60s', caloriesPerSet: 9 },
  { name: 'Cable Crunches', muscle: 'core', equipment: 'gym', difficulty: 'intermediate', instructions: ['Kneel at cable machine', 'Pull rope down crunching', 'Squeeze abs at bottom', 'Return with control'], defaultSets: 3, defaultReps: '15-20', defaultRest: '45s', caloriesPerSet: 7 },
  { name: 'Mountain Climbers', muscle: 'core', equipment: 'home', difficulty: 'beginner', instructions: ['Push-up position', 'Drive knees to chest alternately', 'Keep core tight', 'Move quickly'], defaultSets: 3, defaultReps: '20 each', defaultRest: '45s', caloriesPerSet: 10 },
  { name: 'Russian Twists', muscle: 'core', equipment: 'home', difficulty: 'beginner', instructions: ['Sit with knees bent', 'Lean back slightly', 'Twist side to side', 'Keep feet off ground if possible'], defaultSets: 3, defaultReps: '20 each side', defaultRest: '45s', caloriesPerSet: 7 },
  { name: 'Bicycle Crunches', muscle: 'core', equipment: 'home', difficulty: 'beginner', instructions: ['Lie on back, hands behind head', 'Bring knee to opposite elbow', 'Alternate sides', 'Keep lower back pressed to floor'], defaultSets: 3, defaultReps: '15 each side', defaultRest: '45s', caloriesPerSet: 7 },

  // GLUTES
  { name: 'Hip Thrusts', muscle: 'glutes', equipment: 'gym', difficulty: 'intermediate', instructions: ['Upper back on bench', 'Bar over hips', 'Drive hips up', 'Squeeze glutes at top'], defaultSets: 4, defaultReps: '10-12', defaultRest: '90s', caloriesPerSet: 11 },
  { name: 'Glute Bridge', muscle: 'glutes', equipment: 'home', difficulty: 'beginner', instructions: ['Lie on back, knees bent', 'Drive hips toward ceiling', 'Squeeze glutes at top', 'Lower with control'], defaultSets: 3, defaultReps: '15-20', defaultRest: '45s', caloriesPerSet: 7 },
  { name: 'Cable Kickbacks', muscle: 'glutes', equipment: 'gym', difficulty: 'beginner', instructions: ['Attach cable to ankle', 'Kick leg straight back', 'Squeeze glute at top', 'Return with control'], defaultSets: 3, defaultReps: '12-15 each', defaultRest: '45s', caloriesPerSet: 6 },
]

// Warm-up exercises
export const warmupExercises: ExerciseData[] = [
  { name: 'Jumping Jacks', muscle: 'full-body', equipment: 'home', difficulty: 'beginner', instructions: ['Stand with feet together', 'Jump spreading legs and arms', 'Return to start'], defaultSets: 1, defaultReps: '30', defaultRest: '0s', caloriesPerSet: 8 },
  { name: 'Arm Circles', muscle: 'shoulders', equipment: 'home', difficulty: 'beginner', instructions: ['Extend arms to sides', 'Make small circles', 'Gradually increase size'], defaultSets: 1, defaultReps: '20 each direction', defaultRest: '0s', caloriesPerSet: 3 },
  { name: 'High Knees', muscle: 'legs', equipment: 'home', difficulty: 'beginner', instructions: ['Run in place', 'Bring knees to chest height', 'Pump arms'], defaultSets: 1, defaultReps: '30', defaultRest: '0s', caloriesPerSet: 10 },
  { name: 'Bodyweight Squats', muscle: 'legs', equipment: 'home', difficulty: 'beginner', instructions: ['Feet shoulder-width', 'Lower into squat', 'Keep chest up', 'Return to standing'], defaultSets: 1, defaultReps: '15', defaultRest: '0s', caloriesPerSet: 6 },
  { name: 'Dynamic Lunges', muscle: 'legs', equipment: 'home', difficulty: 'beginner', instructions: ['Step forward into lunge', 'Alternate legs', 'Keep torso upright'], defaultSets: 1, defaultReps: '10 each', defaultRest: '0s', caloriesPerSet: 6 },
  { name: 'Torso Twists', muscle: 'core', equipment: 'home', difficulty: 'beginner', instructions: ['Stand with hands on hips', 'Rotate torso left and right', 'Keep hips facing forward'], defaultSets: 1, defaultReps: '15 each side', defaultRest: '0s', caloriesPerSet: 3 },
]

// Cooldown exercises
export const cooldownExercises: ExerciseData[] = [
  { name: 'Standing Hamstring Stretch', muscle: 'legs', equipment: 'home', difficulty: 'beginner', instructions: ['Extend one leg forward', 'Hinge at hips', 'Reach toward toes', 'Hold 30 seconds each side'], defaultSets: 1, defaultReps: '30s each', defaultRest: '0s', caloriesPerSet: 1 },
  { name: 'Quad Stretch', muscle: 'legs', equipment: 'home', difficulty: 'beginner', instructions: ['Stand on one leg', 'Pull foot to glute', 'Hold 30 seconds', 'Switch sides'], defaultSets: 1, defaultReps: '30s each', defaultRest: '0s', caloriesPerSet: 1 },
  { name: 'Chest Opener Stretch', muscle: 'chest', equipment: 'home', difficulty: 'beginner', instructions: ['Clasp hands behind back', 'Lift arms upward', 'Open chest', 'Hold 30 seconds'], defaultSets: 1, defaultReps: '30s', defaultRest: '0s', caloriesPerSet: 1 },
  { name: 'Child\'s Pose', muscle: 'back', equipment: 'home', difficulty: 'beginner', instructions: ['Kneel and sit back on heels', 'Reach arms forward', 'Lower forehead to floor', 'Hold 30-60 seconds'], defaultSets: 1, defaultReps: '45s', defaultRest: '0s', caloriesPerSet: 1 },
  { name: 'Cat-Cow Stretch', muscle: 'back', equipment: 'home', difficulty: 'beginner', instructions: ['On all fours', 'Arch back up (cat)', 'Drop belly down (cow)', 'Repeat slowly'], defaultSets: 1, defaultReps: '10 each', defaultRest: '0s', caloriesPerSet: 2 },
  { name: 'Deep Breathing', muscle: 'core', equipment: 'home', difficulty: 'beginner', instructions: ['Sit comfortably', 'Breathe in for 4 counts', 'Hold for 4 counts', 'Exhale for 4 counts'], defaultSets: 1, defaultReps: '10 breaths', defaultRest: '0s', caloriesPerSet: 1 },
]

// Pre-built workout programs
export const preBuiltPrograms = {
  pushPullLegs: {
    push: {
      name: 'Push Day',
      muscles: ['chest', 'shoulders', 'triceps'],
      description: 'Chest, shoulders, and triceps focused training',
    },
    pull: {
      name: 'Pull Day',
      muscles: ['back', 'biceps'],
      description: 'Back and biceps focused training',
    },
    legs: {
      name: 'Leg Day',
      muscles: ['legs', 'glutes', 'core'],
      description: 'Legs, glutes, and core focused training',
    },
  },
  fullBody: {
    a: {
      name: 'Full Body A',
      muscles: ['chest', 'back', 'legs'],
      description: 'Compound-focused full body workout',
    },
    b: {
      name: 'Full Body B',
      muscles: ['shoulders', 'legs', 'back'],
      description: 'Alternate full body workout',
    },
  },
  broSplit: {
    chest: { name: 'Chest Day', muscles: ['chest'], description: 'All chest, all day' },
    back: { name: 'Back Day', muscles: ['back'], description: 'Back attack' },
    shoulders: { name: 'Shoulder Day', muscles: ['shoulders'], description: 'Boulder shoulders' },
    legs: { name: 'Leg Day', muscles: ['legs', 'glutes'], description: 'Never skip leg day' },
    arms: { name: 'Arm Day', muscles: ['biceps', 'triceps'], description: 'Gun show' },
  },
}

// Meal templates by goal
export const mealTemplates = {
  lose_fat: {
    dailyCalories: 1800,
    protein: 150,
    carbs: 150,
    fats: 60,
    meals: [
      {
        name: 'Breakfast',
        time: '7:00 AM',
        foods: [
          { name: 'Egg White Omelette', amount: '3 eggs', calories: 100, protein: 21, carbs: 2, fats: 1 },
          { name: 'Spinach', amount: '1 cup', calories: 7, protein: 1, carbs: 1, fats: 0 },
          { name: 'Black Coffee', amount: '1 cup', calories: 2, protein: 0, carbs: 0, fats: 0 },
        ],
      },
      {
        name: 'Mid-Morning Snack',
        time: '10:00 AM',
        foods: [
          { name: 'Greek Yogurt', amount: '150g', calories: 100, protein: 17, carbs: 6, fats: 1 },
          { name: 'Mixed Berries', amount: '50g', calories: 25, protein: 0, carbs: 6, fats: 0 },
        ],
      },
      {
        name: 'Lunch',
        time: '12:30 PM',
        foods: [
          { name: 'Grilled Chicken Breast', amount: '150g', calories: 230, protein: 35, carbs: 0, fats: 5 },
          { name: 'Brown Rice', amount: '100g', calories: 110, protein: 3, carbs: 23, fats: 1 },
          { name: 'Broccoli', amount: '100g', calories: 34, protein: 3, carbs: 7, fats: 0 },
        ],
      },
      {
        name: 'Afternoon Snack',
        time: '3:30 PM',
        foods: [
          { name: 'Protein Shake', amount: '1 scoop', calories: 120, protein: 24, carbs: 3, fats: 2 },
          { name: 'Almonds', amount: '15g', calories: 87, protein: 3, carbs: 3, fats: 8 },
        ],
      },
      {
        name: 'Dinner',
        time: '7:00 PM',
        foods: [
          { name: 'Salmon Fillet', amount: '150g', calories: 280, protein: 30, carbs: 0, fats: 17 },
          { name: 'Mixed Salad', amount: '200g', calories: 50, protein: 3, carbs: 8, fats: 2 },
          { name: 'Olive Oil Dressing', amount: '1 tbsp', calories: 60, protein: 0, carbs: 0, fats: 7 },
        ],
      },
    ],
  },
  gain_muscle: {
    dailyCalories: 2800,
    protein: 200,
    carbs: 300,
    fats: 80,
    meals: [
      {
        name: 'Breakfast',
        time: '7:00 AM',
        foods: [
          { name: 'Whole Eggs', amount: '4 eggs', calories: 280, protein: 24, carbs: 2, fats: 20 },
          { name: 'Oatmeal', amount: '80g', calories: 300, protein: 10, carbs: 54, fats: 5 },
          { name: 'Banana', amount: '1 medium', calories: 105, protein: 1, carbs: 27, fats: 0 },
          { name: 'Peanut Butter', amount: '1 tbsp', calories: 95, protein: 4, carbs: 3, fats: 8 },
        ],
      },
      {
        name: 'Mid-Morning Snack',
        time: '10:00 AM',
        foods: [
          { name: 'Protein Shake', amount: '2 scoops', calories: 240, protein: 48, carbs: 6, fats: 4 },
          { name: 'Mixed Nuts', amount: '30g', calories: 180, protein: 5, carbs: 6, fats: 16 },
        ],
      },
      {
        name: 'Lunch',
        time: '12:30 PM',
        foods: [
          { name: 'Chicken Thigh', amount: '200g', calories: 330, protein: 40, carbs: 0, fats: 18 },
          { name: 'White Rice', amount: '200g', calories: 260, protein: 5, carbs: 57, fats: 0 },
          { name: 'Steamed Vegetables', amount: '150g', calories: 50, protein: 3, carbs: 10, fats: 0 },
        ],
      },
      {
        name: 'Pre-Workout',
        time: '4:00 PM',
        foods: [
          { name: 'Rice Cakes', amount: '3 pieces', calories: 105, protein: 1, carbs: 24, fats: 0 },
          { name: 'Honey', amount: '1 tbsp', calories: 64, protein: 0, carbs: 17, fats: 0 },
          { name: 'Banana', amount: '1 medium', calories: 105, protein: 1, carbs: 27, fats: 0 },
        ],
      },
      {
        name: 'Dinner',
        time: '7:30 PM',
        foods: [
          { name: 'Lean Beef Steak', amount: '200g', calories: 400, protein: 50, carbs: 0, fats: 20 },
          { name: 'Sweet Potato', amount: '200g', calories: 180, protein: 4, carbs: 41, fats: 0 },
          { name: 'Green Beans', amount: '100g', calories: 31, protein: 2, carbs: 7, fats: 0 },
        ],
      },
      {
        name: 'Before Bed',
        time: '10:00 PM',
        foods: [
          { name: 'Cottage Cheese', amount: '200g', calories: 200, protein: 24, carbs: 8, fats: 8 },
          { name: 'Casein Protein', amount: '1 scoop', calories: 120, protein: 24, carbs: 3, fats: 1 },
        ],
      },
    ],
  },
  maintain: {
    dailyCalories: 2200,
    protein: 165,
    carbs: 220,
    fats: 70,
    meals: [
      {
        name: 'Breakfast',
        time: '7:30 AM',
        foods: [
          { name: 'Scrambled Eggs', amount: '3 eggs', calories: 210, protein: 18, carbs: 2, fats: 15 },
          { name: 'Toast', amount: '2 slices', calories: 160, protein: 6, carbs: 30, fats: 2 },
          { name: 'Avocado', amount: '50g', calories: 80, protein: 1, carbs: 4, fats: 7 },
        ],
      },
      {
        name: 'Lunch',
        time: '12:00 PM',
        foods: [
          { name: 'Turkey Sandwich', amount: '1 serving', calories: 350, protein: 28, carbs: 38, fats: 10 },
          { name: 'Apple', amount: '1 medium', calories: 95, protein: 0, carbs: 25, fats: 0 },
        ],
      },
      {
        name: 'Afternoon Snack',
        time: '3:00 PM',
        foods: [
          { name: 'Protein Bar', amount: '1 bar', calories: 200, protein: 20, carbs: 22, fats: 8 },
          { name: 'Trail Mix', amount: '30g', calories: 140, protein: 4, carbs: 14, fats: 9 },
        ],
      },
      {
        name: 'Dinner',
        time: '7:00 PM',
        foods: [
          { name: 'Grilled Chicken', amount: '170g', calories: 260, protein: 38, carbs: 0, fats: 10 },
          { name: 'Quinoa', amount: '150g', calories: 180, protein: 6, carbs: 33, fats: 3 },
          { name: 'Roasted Vegetables', amount: '150g', calories: 80, protein: 3, carbs: 14, fats: 3 },
        ],
      },
    ],
  },
}

// Achievement definitions
export const achievementDefinitions = [
  { type: 'streak', name: 'First Step', description: 'Complete your first workout', condition: (streak: number) => streak >= 1 },
  { type: 'streak', name: 'Consistency King', description: 'Maintain a 7-day streak', condition: (streak: number) => streak >= 7 },
  { type: 'streak', name: 'Unstoppable', description: 'Maintain a 30-day streak', condition: (streak: number) => streak >= 30 },
  { type: 'streak', name: 'Iron Will', description: 'Maintain a 100-day streak', condition: (streak: number) => streak >= 100 },
  { type: 'workout', name: 'Getting Started', description: 'Complete 5 workouts', condition: (_: number, workouts: number) => workouts >= 5 },
  { type: 'workout', name: 'Dedicated', description: 'Complete 25 workouts', condition: (_: number, workouts: number) => workouts >= 25 },
  { type: 'workout', name: 'Beast Mode', description: 'Complete 100 workouts', condition: (_: number, workouts: number) => workouts >= 100 },
  { type: 'special', name: 'Early Bird', description: 'Complete a workout before 7 AM', condition: () => false },
  { type: 'special', name: 'Night Owl', description: 'Complete a workout after 10 PM', condition: () => false },
]
