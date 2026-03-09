export const DAYS = [
  'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'
]

export const workouts = {
  1: { // Monday
    title: 'Full Body Force',
    subtitle: 'Kettlebell + Dumbbells',
    icon: '🏋️',
    type: 'strength',
    exercises: [
      {
        name: 'Turkish Get-Up',
        sets: 3,
        reps: '3/side',
        rest: 60,
        muscles: 'Full body — shoulders, core, hips, legs',
        description: 'Lie on your back holding a weight overhead with one arm. Rise to standing in a sequence: roll to elbow, post on hand, bridge hips, sweep leg through to kneeling, then stand. Reverse the movement back down. Keep your eyes on the weight throughout.'
      },
      {
        name: 'Goblet Squat',
        sets: 4,
        reps: '10',
        rest: 60,
        muscles: 'Quads, glutes, core',
        description: 'Hold a kettlebell by the horns at chest height. Stand with feet shoulder-width apart, toes slightly out. Squat down keeping your chest tall and elbows inside your knees. Drive through your heels to stand.'
      },
      {
        name: 'KB Swing',
        sets: 4,
        reps: '15',
        rest: 45,
        muscles: 'Glutes, hamstrings, core, shoulders',
        description: 'Hinge at the hips with the kettlebell between your legs. Explosively drive your hips forward to swing the bell to chest height. Let it fall back between your legs and repeat. Power comes from the hips, not the arms.'
      },
      {
        name: 'Renegade Row',
        sets: 3,
        reps: '8/side',
        rest: 60,
        muscles: 'Back, biceps, core, shoulders',
        description: 'Get in a push-up position with hands on dumbbells. Row one dumbbell to your hip while stabilizing with the other arm. Keep your hips square to the ground — avoid rotating. Alternate sides.'
      },
      {
        name: 'KB Windmill',
        sets: 3,
        reps: '5/side',
        rest: 45,
        muscles: 'Obliques, shoulders, hips',
        description: 'Press a kettlebell overhead with one arm. Turn your feet 45° away from the loaded side. Keeping the arm locked out and eyes on the bell, hinge at the hip and slide your free hand down your front leg. Return to standing.'
      }
    ]
  },
  2: { // Tuesday
    title: 'Cardio HIIT',
    subtitle: 'Jump Rope',
    icon: '🔥',
    type: 'cardio',
    exercises: [
      {
        name: 'Jump Rope Intervals',
        sets: 8,
        reps: '40s on / 20s rest',
        rest: 20,
        muscles: 'Calves, shoulders, cardio',
        description: 'Jump at a steady, fast pace for 40 seconds, then rest 20 seconds. Stay light on the balls of your feet, wrists do the work. Between every 2 rounds, do one of the core moves below.'
      },
      {
        name: 'Dead Bugs (between rounds)',
        sets: 4,
        reps: '10',
        rest: 0,
        muscles: 'Deep core, hip flexors',
        description: 'Lie on your back with arms extended toward the ceiling, knees bent 90°. Slowly lower opposite arm and leg toward the floor while pressing your lower back flat. Return and switch sides. Perform between every 2 jump rope rounds.'
      },
      {
        name: 'Hollow Hold (between rounds)',
        sets: 4,
        reps: '20s hold',
        rest: 0,
        muscles: 'Core, hip flexors',
        description: 'Lie on your back, arms overhead and legs extended. Lift shoulders and legs off the ground, pressing your lower back into the floor. Hold this banana shape. Alternate with dead bugs between jump rope rounds.'
      }
    ]
  },
  3: { // Wednesday
    title: 'Rest Day',
    subtitle: 'Active Recovery',
    icon: '🧘',
    type: 'rest',
    exercises: []
  },
  4: { // Thursday
    title: 'Upper Body + Core',
    subtitle: 'Dumbbells + Kettlebell',
    icon: '💪',
    type: 'strength',
    exercises: [
      {
        name: 'Floor Press',
        sets: 4,
        reps: '10',
        rest: 60,
        muscles: 'Chest, triceps, shoulders',
        description: 'Lie on the floor with knees bent, holding dumbbells above your chest. Lower until your upper arms touch the floor (elbows at ~45°). Press back up. The floor limits range of motion, protecting your shoulders.'
      },
      {
        name: 'Bent Over Row',
        sets: 4,
        reps: '10',
        rest: 60,
        muscles: 'Back, biceps, rear delts',
        description: 'Hinge forward at the hips with a flat back, holding dumbbells. Pull the weights to your lower ribs, squeezing your shoulder blades together at the top. Lower with control.'
      },
      {
        name: 'KB Halo',
        sets: 3,
        reps: '8/side',
        rest: 30,
        muscles: 'Shoulders, traps, core',
        description: 'Hold the kettlebell upside-down by the horns at chest height. Circle it around your head, keeping it close. Alternate directions each rep. Keep your core tight and avoid moving your torso.'
      },
      {
        name: 'Overhead Press',
        sets: 3,
        reps: '10',
        rest: 60,
        muscles: 'Shoulders, triceps, upper chest',
        description: 'Stand with dumbbells at shoulder height, palms forward. Press straight overhead until arms are fully extended. Lower back to shoulders with control. Brace your core to avoid arching your back.'
      },
      {
        name: 'Ab Circuit — Leg Raises',
        sets: 3,
        reps: '12',
        rest: 0,
        muscles: 'Lower abs, hip flexors',
        description: 'Lie flat on your back, hands under your hips. Raise both legs to 90° keeping them straight, then lower slowly without touching the floor. Press your lower back down throughout.',
        circuit: 'Ab Circuit'
      },
      {
        name: 'Ab Circuit — Plank KB Pull-Through',
        sets: 3,
        reps: '8/side',
        rest: 0,
        muscles: 'Core, obliques, shoulders',
        description: 'Get in a plank position with a kettlebell outside one hand. Reach under your body with the opposite hand, grab the bell, and drag it to the other side. Keep your hips stable and square.',
        circuit: 'Ab Circuit'
      },
      {
        name: 'Ab Circuit — Dead Bugs',
        sets: 3,
        reps: '10/side',
        rest: 60,
        muscles: 'Deep core, hip flexors',
        description: 'Lie on your back with arms extended up and knees bent 90°. Lower opposite arm and leg toward the floor, pressing your lower back flat. Return and switch. Last exercise in the circuit — rest 60s then repeat.',
        circuit: 'Ab Circuit'
      }
    ]
  },
  5: { // Friday
    title: 'Cardio + Lower Body',
    subtitle: 'Jump Rope + KB + Dumbbells',
    icon: '⚡',
    type: 'cardio',
    exercises: [
      {
        name: 'Jump Rope Intervals',
        sets: 1,
        reps: '10 min (30s on / 15s off)',
        rest: 0,
        muscles: 'Calves, shoulders, cardio',
        description: 'Jump rope for 30 seconds at high intensity, then rest 15 seconds. Repeat for 10 minutes total. Focus on quick, light bounces.'
      },
      {
        name: 'KB Swing',
        sets: 5,
        reps: '12',
        rest: 45,
        muscles: 'Glutes, hamstrings, core',
        description: 'Hinge at the hips and explosively drive forward to swing the kettlebell to chest height. Control the descent and repeat. Power comes from the hip snap.'
      },
      {
        name: 'Split Squat',
        sets: 3,
        reps: '10/side',
        rest: 60,
        muscles: 'Quads, glutes, balance',
        description: 'Stand in a staggered stance holding dumbbells. Lower your back knee toward the floor while keeping your front shin vertical. Drive through your front heel to stand. Complete all reps on one side before switching.'
      },
      {
        name: 'Sumo Squat',
        sets: 3,
        reps: '12',
        rest: 60,
        muscles: 'Inner thighs, glutes, quads',
        description: 'Stand wide with toes pointed out, holding the kettlebell with both hands between your legs. Squat down keeping your chest tall and knees tracking over toes. Squeeze your glutes at the top.'
      },
      {
        name: 'Hollow Body Hold',
        sets: 3,
        reps: '30s hold',
        rest: 30,
        muscles: 'Core, hip flexors',
        description: 'Lie on your back, extend arms overhead and legs out. Lift everything off the ground, pressing your lower back into the floor. Hold the "banana" position for 30 seconds. If too hard, bend your knees slightly.'
      }
    ]
  },
  6: { // Saturday
    title: 'Optional Day',
    subtitle: 'Light Activity',
    icon: '🏒',
    type: 'optional',
    exercises: []
  },
  0: { // Sunday
    title: 'Rest Day',
    subtitle: 'Full Recovery',
    icon: '😴',
    type: 'rest',
    exercises: []
  }
}

export function getTodayWorkout() {
  const day = new Date().getDay()
  return { day, dayName: DAYS[day], ...workouts[day] }
}

export function getTotalSets(dayNum) {
  const w = workouts[dayNum]
  if (!w || w.exercises.length === 0) return 0
  return w.exercises.reduce((sum, ex) => sum + ex.sets, 0)
}
