/* Expert Gym Trainer - app.js
   Client-side SPA: exercise library, programs, logger (localStorage), stats.
   No frameworks, no external APIs. Production-ready with animations and UX polish.
*/

// ==================== DATA ====================
const EXERCISES = [
  // Compounds
  { id: 1, name: "Back Squat", category: "Compound", primary: ["Quads"], secondary: ["Glutes", "Hamstrings", "Core", "Erectors"], equipment: "Barbell", difficulty: "Intermediate",
    cues: "Bar high on traps. Feet ~shoulder width, toes slightly out. Brace hard (360°), create torque with knees out. Descend under control to parallel or below. Drive through mid-foot/heels. Keep chest up, bar path vertical. Tempo: 2-1-1.",
    mistakes: "Knees caving, good morning the lift, heels rising, not bracing, bouncing out of the hole." },
  { id: 2, name: "Front Squat", category: "Compound", primary: ["Quads"], secondary: ["Core", "Upper Back", "Glutes"], equipment: "Barbell", difficulty: "Intermediate",
    cues: "Bar in front rack (clean grip or cross-arm). Elbows high. Brace, stay upright. Depth at least parallel. Drive knees forward over toes while keeping heels down.",
    mistakes: "Elbows dropping, rounding upper back, insufficient depth, forward lean." },
  { id: 3, name: "Conventional Deadlift", category: "Compound", primary: ["Hamstrings", "Glutes"], secondary: ["Erectors", "Lats", "Quads", "Core"], equipment: "Barbell", difficulty: "Intermediate",
    cues: "Bar over mid-foot. Hinge, neutral spine, lats engaged (pull bar into body). Brace, wedge hips. Drive floor away, bar stays close. Lockout with glutes, don't hyperextend.",
    mistakes: "Rounded back, bar drifting forward, hips rising first, bouncing, not bracing." },
  { id: 4, name: "Sumo Deadlift", category: "Compound", primary: ["Glutes", "Quads"], secondary: ["Hamstrings", "Adductors", "Erectors"], equipment: "Barbell", difficulty: "Intermediate",
    cues: "Wide stance, toes out ~45°. Hands inside knees. Vertical torso. Push knees out, brace, drive through heels/mid-foot.",
    mistakes: "Stance too narrow, knees caving, hips shooting up, rounded back." },
  { id: 5, name: "Romanian Deadlift", category: "Compound", primary: ["Hamstrings"], secondary: ["Glutes", "Erectors"], equipment: "Barbell", difficulty: "Intermediate",
    cues: "Slight knee bend. Hinge at hips, push hips back. Bar close to legs. Feel stretch in hamstrings. Neutral spine throughout. Control the eccentric.",
    mistakes: "Rounding lower back, bending knees too much (turning into squat), locking knees fully." },
  { id: 6, name: "Bench Press", category: "Compound", primary: ["Chest"], secondary: ["Triceps", "Front Delts"], equipment: "Barbell", difficulty: "Intermediate",
    cues: "Retract scapulae, arch upper back, feet planted. Bar over mid-chest. Elbows ~45°. Control descent, touch lightly, drive up in slight arc. Brace core.",
    mistakes: "Elbows flared 90°, bouncing off chest, butt lifting, wrists bent back." },
  { id: 7, name: "Incline Bench Press", category: "Compound", primary: ["Upper Chest"], secondary: ["Front Delts", "Triceps"], equipment: "Barbell", difficulty: "Intermediate",
    cues: "Bench 30-45°. Same setup as flat. Bar path toward upper chest. Control and full lockout.",
    mistakes: "Too steep incline (becomes shoulder press), flaring elbows, incomplete range." },
  { id: 8, name: "Overhead Press", category: "Compound", primary: ["Delts"], secondary: ["Triceps", "Upper Chest", "Core"], equipment: "Barbell", difficulty: "Intermediate",
    cues: "Bar in front rack. Brace, glutes tight. Press straight up, head through at lockout. Bar path close to face. No excessive lean.",
    mistakes: "Excessive back arch, not locking out, flaring elbows too wide, using legs (unless push press)." },
  { id: 9, name: "Bent-Over Barbell Row", category: "Compound", primary: ["Lats", "Rhomboids"], secondary: ["Biceps", "Erectors", "Rear Delts"], equipment: "Barbell", difficulty: "Intermediate",
    cues: "Hinge ~45°, neutral spine, brace. Pull bar to lower chest/upper abs. Elbows close or 45°. Squeeze scapulae. Control eccentric.",
    mistakes: "Rounded back, using momentum, not retracting scapulae, standing too upright." },
  { id: 10, name: "Pendlay Row", category: "Compound", primary: ["Lats"], secondary: ["Rhomboids", "Biceps", "Erectors"], equipment: "Barbell", difficulty: "Intermediate",
    cues: "Strict dead-stop from floor each rep. Torso parallel to floor. Explosive pull, controlled lower. Neutral spine.",
    mistakes: "Bouncing the bar, not resetting fully, rounded back." },
  { id: 11, name: "Pull-Up", category: "Compound", primary: ["Lats"], secondary: ["Biceps", "Rear Delts", "Core"], equipment: "Pull-up Bar", difficulty: "Intermediate",
    cues: "Dead hang, scapular depression then pull. Chest to bar. Full range. Control descent. Grip slightly wider than shoulders.",
    mistakes: "Kipping (unless intended), incomplete range, swinging, not engaging lats first." },
  { id: 12, name: "Chin-Up", category: "Compound", primary: ["Lats", "Biceps"], secondary: ["Core", "Rear Delts"], equipment: "Pull-up Bar", difficulty: "Intermediate",
    cues: "Supinated grip. Same as pull-up but more bicep emphasis. Full dead hang to chin over bar.",
    mistakes: "Partial reps, excessive swinging." },
  { id: 13, name: "Hip Thrust", category: "Compound", primary: ["Glutes"], secondary: ["Hamstrings", "Core"], equipment: "Barbell", difficulty: "Beginner",
    cues: "Upper back on bench, feet flat. Bar over hips (pad). Drive through heels, posterior pelvic tilt at top. Squeeze glutes hard. Full lockout.",
    mistakes: "Overarching lumbar, not full hip extension, feet too far/close." },
  { id: 14, name: "Bulgarian Split Squat", category: "Compound", primary: ["Quads", "Glutes"], secondary: ["Hamstrings", "Core"], equipment: "Dumbbells", difficulty: "Intermediate",
    cues: "Rear foot elevated. Front foot far enough for vertical shin at bottom. Torso upright. Drive through front heel. Knee tracks over toes.",
    mistakes: "Knee caving, leaning forward excessively, short range." },
  { id: 15, name: "Good Morning", category: "Compound", primary: ["Hamstrings", "Erectors"], secondary: ["Glutes"], equipment: "Barbell", difficulty: "Intermediate",
    cues: "Bar on traps. Slight knee bend. Hinge, push hips back, neutral spine. Feel hamstring stretch. Control both phases.",
    mistakes: "Rounded back, too much weight, locking knees." },
  { id: 16, name: "Zercher Squat", category: "Compound", primary: ["Quads"], secondary: ["Core", "Upper Back", "Glutes"], equipment: "Barbell", difficulty: "Advanced",
    cues: "Bar in crook of elbows. Stay upright. Brace hard. Depth parallel+. Drive through mid-foot.",
    mistakes: "Elbows dropping, forward lean, insufficient bracing." },
  { id: 17, name: "Pause Squat", category: "Compound", primary: ["Quads"], secondary: ["Glutes", "Core"], equipment: "Barbell", difficulty: "Intermediate",
    cues: "Standard back squat. Pause 2-3s in the hole with tension. No bounce. Drive out explosively.",
    mistakes: "Losing tension in pause, bouncing, not full depth." },
  { id: 18, name: "Rack Pull", category: "Compound", primary: ["Erectors", "Glutes"], secondary: ["Hamstrings", "Traps", "Lats"], equipment: "Barbell", difficulty: "Intermediate",
    cues: "Bar at knee height or above. Same setup as deadlift. Drive hips through, lockout strong. Focus on upper back and glutes.",
    mistakes: "Rounded back, using too much bounce, incomplete lockout." },
  { id: 19, name: "Close-Grip Bench Press", category: "Compound", primary: ["Triceps"], secondary: ["Chest", "Front Delts"], equipment: "Barbell", difficulty: "Intermediate",
    cues: "Hands ~shoulder width. Elbows tucked ~30-45°. Control to lower chest. Full lockout.",
    mistakes: "Hands too close (wrist stress), flaring elbows, bouncing." },
  { id: 20, name: "T-Bar Row", category: "Compound", primary: ["Lats", "Rhomboids"], secondary: ["Biceps", "Erectors"], equipment: "Barbell", difficulty: "Intermediate",
    cues: "Neutral spine, chest supported if possible. Pull to lower chest. Squeeze at top. Control eccentric.",
    mistakes: "Rounding back, using momentum, incomplete range." },

  // Olympic & Power
  { id: 21, name: "Power Clean", category: "Olympic", primary: ["Full Body"], secondary: ["Traps", "Quads", "Glutes", "Hamstrings"], equipment: "Barbell", difficulty: "Advanced",
    cues: "Bar over mid-foot. Triple extension (ankles, knees, hips). High elbows in front rack. Aggressive shrug and pull under. Catch in quarter squat.",
    mistakes: "Pulling with arms early, not extending fully, catching with low elbows, rounded back." },
  { id: 22, name: "Hang Clean", category: "Olympic", primary: ["Full Body"], secondary: ["Traps", "Hamstrings", "Glutes"], equipment: "Barbell", difficulty: "Advanced",
    cues: "Start from hang (above knees). Explosive hip extension. Fast elbows. Catch in front rack.",
    mistakes: "Slow turnover, pulling early with arms, poor catch position." },
  { id: 23, name: "Snatch", category: "Olympic", primary: ["Full Body"], secondary: ["Delts", "Traps", "Glutes", "Quads"], equipment: "Barbell", difficulty: "Advanced",
    cues: "Wide grip. Triple extension. Aggressive pull under. Catch overhead in squat or power position. Lockout stable.",
    mistakes: "Early arm bend, not pulling under fast, unstable overhead catch, poor bar path." },
  { id: 24, name: "Clean and Jerk", category: "Olympic", primary: ["Full Body"], secondary: ["All"], equipment: "Barbell", difficulty: "Advanced",
    cues: "Clean into front rack, then drive jerk with split or power. Full extension then drop under bar. Stable lockout.",
    mistakes: "Pressing the jerk, incomplete extension, poor split timing." },
  { id: 25, name: "Kettlebell Swing", category: "Olympic", primary: ["Glutes", "Hamstrings"], secondary: ["Core", "Shoulders", "Erectors"], equipment: "Kettlebell", difficulty: "Intermediate",
    cues: "Hinge, not squat. Snap hips, float bell to chest/eye height. Brace, neutral spine. Arms are ropes.",
    mistakes: "Squatting the swing, using arms to lift, rounded back, not hinging." },
  { id: 26, name: "Turkish Get-Up", category: "Olympic", primary: ["Full Body"], secondary: ["Core", "Shoulders", "Glutes"], equipment: "Kettlebell", difficulty: "Advanced",
    cues: "Slow, controlled. Eyes on bell. Strong wrist. Sequence: roll to elbow, post, high bridge, sweep leg, stand. Reverse carefully.",
    mistakes: "Rushing, looking away from bell, losing vertical alignment." },
  { id: 27, name: "Kettlebell Snatch", category: "Olympic", primary: ["Full Body"], secondary: ["Shoulders", "Glutes", "Core"], equipment: "Kettlebell", difficulty: "Advanced",
    cues: "Hike the bell, explosive hip snap, punch through at top. Soft catch overhead. Alternate or continuous.",
    mistakes: "Banging the forearm, using pure arm strength, poor hinge." },
  { id: 28, name: "Power Snatch", category: "Olympic", primary: ["Full Body"], secondary: ["Delts", "Traps", "Glutes"], equipment: "Barbell", difficulty: "Advanced",
    cues: "Wide grip. Explosive extension, pull under to catch in power position (above parallel). Stable overhead.",
    mistakes: "Catching too deep unintentionally, early arm bend, unstable lockout." },

  // Bodyweight
  { id: 29, name: "Push-Up", category: "Bodyweight", primary: ["Chest"], secondary: ["Triceps", "Front Delts", "Core"], equipment: "None", difficulty: "Beginner",
    cues: "Body rigid plank. Hands under shoulders. Elbows ~45°. Full range, chest near floor. Brace core, glutes tight.",
    mistakes: "Sagging hips, incomplete range, flaring elbows 90°, head dropping." },
  { id: 30, name: "Diamond Push-Up", category: "Bodyweight", primary: ["Triceps"], secondary: ["Chest", "Front Delts"], equipment: "None", difficulty: "Intermediate",
    cues: "Hands close, thumbs and index form diamond. Elbows tucked. Full range.",
    mistakes: "Flaring elbows, incomplete depth." },
  { id: 31, name: "Decline Push-Up", category: "Bodyweight", primary: ["Upper Chest"], secondary: ["Triceps", "Shoulders"], equipment: "None", difficulty: "Intermediate",
    cues: "Feet elevated. Same form as push-up. Greater upper chest emphasis.",
    mistakes: "Sagging, incomplete range." },
  { id: 32, name: "Pike Push-Up", category: "Bodyweight", primary: ["Shoulders"], secondary: ["Triceps", "Core"], equipment: "None", difficulty: "Intermediate",
    cues: "Hips high, inverted V. Lower head between hands. Press up. Progress toward handstand push-up.",
    mistakes: "Not enough hip height, incomplete range." },
  { id: 33, name: "Dips", category: "Bodyweight", primary: ["Triceps", "Chest"], secondary: ["Front Delts"], equipment: "Dip Bars", difficulty: "Intermediate",
    cues: "Slight forward lean for chest, upright for triceps. Full range (shoulders below elbows). Control. Brace.",
    mistakes: "Partial reps, excessive shoulder stress (too deep without control), swinging." },
  { id: 34, name: "Walking Lunge", category: "Bodyweight", primary: ["Quads", "Glutes"], secondary: ["Hamstrings", "Core"], equipment: "None", difficulty: "Beginner",
    cues: "Long stride. Front knee over ankle, back knee near floor. Torso upright. Drive through front heel.",
    mistakes: "Short steps, knee caving, leaning forward." },
  { id: 35, name: "Reverse Lunge", category: "Bodyweight", primary: ["Glutes", "Quads"], secondary: ["Hamstrings", "Core"], equipment: "None", difficulty: "Beginner",
    cues: "Step back. Front shin vertical. Push through front heel to return. Controlled.",
    mistakes: "Knee caving, short range, leaning." },
  { id: 36, name: "Plank", category: "Bodyweight", primary: ["Core"], secondary: ["Shoulders", "Glutes"], equipment: "None", difficulty: "Beginner",
    cues: "Forearms or hands. Body straight line. Brace hard, glutes squeezed, neutral spine. Breathe.",
    mistakes: "Sagging hips, piking hips, holding breath." },
  { id: 37, name: "Side Plank", category: "Bodyweight", primary: ["Obliques"], secondary: ["Core", "Shoulders"], equipment: "None", difficulty: "Beginner",
    cues: "Stack feet or staggered. Hips high. Straight line from head to feet. Brace.",
    mistakes: "Hips dropping, rotating torso." },
  { id: 38, name: "Hanging Leg Raise", category: "Bodyweight", primary: ["Abs"], secondary: ["Hip Flexors", "Grip"], equipment: "Pull-up Bar", difficulty: "Intermediate",
    cues: "Dead hang. Posterior pelvic tilt. Raise legs with control (straight or bent). Lower slowly. No swing.",
    mistakes: "Swinging, using momentum, incomplete range." },
  { id: 39, name: "Burpee", category: "Bodyweight", primary: ["Full Body"], secondary: ["Chest", "Quads", "Core"], equipment: "None", difficulty: "Intermediate",
    cues: "Squat, hands down, jump/kick back to plank, push-up (optional), jump feet in, jump up. Controlled or explosive.",
    mistakes: "Poor form under fatigue, not full extension." },
  { id: 40, name: "Bodyweight Squat", category: "Bodyweight", primary: ["Quads"], secondary: ["Glutes", "Core"], equipment: "None", difficulty: "Beginner",
    cues: "Feet shoulder width. Sit back and down. Knees track toes. Depth parallel or below. Drive up.",
    mistakes: "Knees caving, heels rising, forward lean." },
  { id: 41, name: "Pistol Squat", category: "Bodyweight", primary: ["Quads"], secondary: ["Glutes", "Core", "Balance"], equipment: "None", difficulty: "Advanced",
    cues: "Single leg. Opposite leg extended forward. Controlled descent to full depth. Drive up. Use assistance if needed.",
    mistakes: "Knee caving, losing balance, incomplete depth." },
  { id: 42, name: "Muscle-Up", category: "Bodyweight", primary: ["Lats", "Chest"], secondary: ["Triceps", "Core", "Biceps"], equipment: "Pull-up Bar", difficulty: "Advanced",
    cues: "Explosive pull-up transitioning to dip. False grip or standard. Practice transitions separately.",
    mistakes: "Kipping excessively without control, incomplete lockout." },
  { id: 43, name: "L-Sit", category: "Bodyweight", primary: ["Core", "Hip Flexors"], secondary: ["Triceps", "Shoulders"], equipment: "Parallettes", difficulty: "Advanced",
    cues: "Arms locked, legs straight and parallel to floor. Depress shoulders. Hold with tension.",
    mistakes: "Bent arms, sagging legs, rounded back." },

  // Isolation
  { id: 44, name: "Lateral Raise", category: "Isolation", primary: ["Side Delts"], secondary: ["Traps"], equipment: "Dumbbells", difficulty: "Beginner",
    cues: "Slight bend in elbows. Raise to shoulder height with control. Lead with elbows. Avoid shrugging.",
    mistakes: "Using momentum, raising too high (traps), swinging." },
  { id: 45, name: "Face Pull", category: "Isolation", primary: ["Rear Delts"], secondary: ["Rhomboids", "External Rotators"], equipment: "Cable", difficulty: "Beginner",
    cues: "Rope to face. Pull to forehead/nose level. External rotate at end. Squeeze rear delts. High elbows.",
    mistakes: "Pulling too low, using too much weight, not rotating." },
  { id: 46, name: "Barbell Curl", category: "Isolation", primary: ["Biceps"], secondary: ["Forearms"], equipment: "Barbell", difficulty: "Beginner",
    cues: "Elbows pinned. Full range. Supinate. Control eccentric. No swing.",
    mistakes: "Swinging, partial reps, elbows flaring." },
  { id: 47, name: "Dumbbell Curl", category: "Isolation", primary: ["Biceps"], secondary: ["Forearms"], equipment: "Dumbbells", difficulty: "Beginner",
    cues: "Alternate or simultaneous. Full stretch and contraction. Control. Neutral wrist.",
    mistakes: "Momentum, incomplete range." },
  { id: 48, name: "Hammer Curl", category: "Isolation", primary: ["Brachialis", "Biceps"], secondary: ["Forearms"], equipment: "Dumbbells", difficulty: "Beginner",
    cues: "Neutral grip. Elbows stable. Full range. Control.",
    mistakes: "Swinging, partial reps." },
  { id: 49, name: "Triceps Pushdown", category: "Isolation", primary: ["Triceps"], secondary: [], equipment: "Cable", difficulty: "Beginner",
    cues: "Elbows pinned at sides. Full extension. Squeeze at bottom. Control return.",
    mistakes: "Elbows flaring, using body momentum, incomplete extension." },
  { id: 50, name: "Overhead Triceps Extension", category: "Isolation", primary: ["Triceps"], secondary: [], equipment: "Dumbbell", difficulty: "Beginner",
    cues: "Elbows close to head. Full stretch at bottom. Extend fully. Control.",
    mistakes: "Elbows flaring wide, incomplete range." },
  { id: 51, name: "Lying Leg Curl", category: "Isolation", primary: ["Hamstrings"], secondary: [], equipment: "Machine", difficulty: "Beginner",
    cues: "Hips down. Full range. Squeeze at top. Control eccentric.",
    mistakes: "Hips lifting, partial range, too much momentum." },
  { id: 52, name: "Leg Extension", category: "Isolation", primary: ["Quads"], secondary: [], equipment: "Machine", difficulty: "Beginner",
    cues: "Full extension. Squeeze quads. Control descent. Don't lock violently.",
    mistakes: "Partial range, using momentum, excessive weight causing form break." },
  { id: 53, name: "Standing Calf Raise", category: "Isolation", primary: ["Calves"], secondary: [], equipment: "Machine", difficulty: "Beginner",
    cues: "Full stretch at bottom, full contraction at top. Pause. Control. Slight knee bend ok.",
    mistakes: "Bouncing, partial range, using too much body swing." },
  { id: 54, name: "Seated Calf Raise", category: "Isolation", primary: ["Soleus"], secondary: ["Gastrocnemius"], equipment: "Machine", difficulty: "Beginner",
    cues: "Knees bent ~90°. Full range. Pause at top and bottom.",
    mistakes: "Partial range, bouncing." },
  { id: 55, name: "Reverse Fly", category: "Isolation", primary: ["Rear Delts"], secondary: ["Rhomboids"], equipment: "Dumbbells", difficulty: "Beginner",
    cues: "Hinge or seated. Slight elbow bend. Raise to shoulder height. Squeeze rear delts. Control.",
    mistakes: "Using traps excessively, momentum, too heavy." },
  { id: 56, name: "Shrug", category: "Isolation", primary: ["Traps"], secondary: [], equipment: "Barbell", difficulty: "Beginner",
    cues: "Straight arms. Elevate shoulders straight up. Pause at top. Control down. No rolling.",
    mistakes: "Rolling shoulders, using arms, incomplete elevation." },
  { id: 57, name: "Wrist Curl", category: "Isolation", primary: ["Forearms"], secondary: [], equipment: "Barbell", difficulty: "Beginner",
    cues: "Forearms supported. Full flexion and extension. Control.",
    mistakes: "Using body, partial range." },

  // Specialty / Machines / Cables
  { id: 58, name: "Cable Row", category: "Specialty", primary: ["Lats", "Rhomboids"], secondary: ["Biceps", "Rear Delts"], equipment: "Cable", difficulty: "Beginner",
    cues: "Neutral spine. Pull to lower chest/upper abs. Squeeze scapulae. Control eccentric. Chest up.",
    mistakes: "Rounding back, using momentum, not full range." },
  { id: 59, name: "Lat Pulldown", category: "Specialty", primary: ["Lats"], secondary: ["Biceps", "Rear Delts"], equipment: "Cable", difficulty: "Beginner",
    cues: "Slight lean back. Pull to upper chest. Depress scapulae first. Full stretch at top. Control.",
    mistakes: "Pulling behind neck (risky), using momentum, incomplete range." },
  { id: 60, name: "Cable Fly", category: "Specialty", primary: ["Chest"], secondary: ["Front Delts"], equipment: "Cable", difficulty: "Beginner",
    cues: "Slight elbow bend. Arc motion. Squeeze chest at center. Control stretch.",
    mistakes: "Straight arms (joint stress), too much weight, incomplete squeeze." },
  { id: 61, name: "Farmer's Carry", category: "Specialty", primary: ["Traps", "Forearms"], secondary: ["Core", "Glutes", "Shoulders"], equipment: "Dumbbells", difficulty: "Intermediate",
    cues: "Tall posture. Brace hard. Short steps. Shoulders packed. Walk with control.",
    mistakes: "Leaning, shrugging excessively, short distance with poor form." },
  { id: 62, name: "Ab Wheel Rollout", category: "Specialty", primary: ["Core"], secondary: ["Lats", "Shoulders"], equipment: "Ab Wheel", difficulty: "Intermediate",
    cues: "Knees or toes. Brace hard. Roll out slowly, maintain neutral spine. Pull back with lats/core. Don't sag.",
    mistakes: "Sagging lower back, going too far too soon, not bracing." },
  { id: 63, name: "Leg Press", category: "Specialty", primary: ["Quads"], secondary: ["Glutes", "Hamstrings"], equipment: "Machine", difficulty: "Beginner",
    cues: "Feet mid-platform. Full range (controlled). Don't lock knees violently. Drive through heels/mid-foot. Lower back stays on pad.",
    mistakes: "Partial range, locking knees hard, lower back rounding off pad, feet too high/low." },
  { id: 64, name: "Machine Chest Press", category: "Specialty", primary: ["Chest"], secondary: ["Triceps", "Front Delts"], equipment: "Machine", difficulty: "Beginner",
    cues: "Retract scapulae. Full range. Control. Squeeze at peak.",
    mistakes: "Partial range, bouncing, not controlling eccentric." },
  { id: 65, name: "Cable Woodchop", category: "Specialty", primary: ["Obliques"], secondary: ["Core", "Shoulders"], equipment: "Cable", difficulty: "Intermediate",
    cues: "Rotate through core, not just arms. Control both directions. Brace.",
    mistakes: "Using only arms, excessive momentum, poor stance." },
  { id: 66, name: "Hip Abduction Machine", category: "Specialty", primary: ["Glutes (Medius)"], secondary: ["Abductors"], equipment: "Machine", difficulty: "Beginner",
    cues: "Controlled full range. Squeeze at end. Don't use momentum.",
    mistakes: "Partial range, swinging." },
  { id: 67, name: "Glute Kickback", category: "Specialty", primary: ["Glutes"], secondary: ["Hamstrings"], equipment: "Cable", difficulty: "Beginner",
    cues: "Slight knee bend. Drive heel back. Squeeze glute. Control. Neutral spine.",
    mistakes: "Arching lower back excessively, using momentum, incomplete contraction." }
];

const PROGRAMS = [
  {
    id: "beginner-fb",
    name: "Beginner Full Body (3x/week)",
    description: "Simple full-body sessions focusing on compounds and foundational movements. Ideal for novices building consistency and technique.",
    sessions: [
      { name: "Day A", exercises: ["Back Squat", "Bench Press", "Bent-Over Barbell Row", "Plank"] },
      { name: "Day B", exercises: ["Romanian Deadlift", "Overhead Press", "Pull-Up", "Walking Lunge"] },
      { name: "Day C", exercises: ["Front Squat", "Incline Bench Press", "Cable Row", "Hanging Leg Raise"] }
    ]
  },
  {
    id: "strength-5x5",
    name: "Strength-Focused (5x5 Style)",
    description: "Classic linear progression emphasis on the big lifts. 5 sets of 5 on main movements. Add weight when all sets are completed.",
    sessions: [
      { name: "Workout A", exercises: ["Back Squat", "Bench Press", "Bent-Over Barbell Row"] },
      { name: "Workout B", exercises: ["Back Squat", "Overhead Press", "Conventional Deadlift"] }
    ]
  },
  {
    id: "upper-lower",
    name: "Hypertrophy Upper/Lower",
    description: "Higher volume upper/lower split for muscle growth. 3-4 sets of 8-12 on most movements.",
    sessions: [
      { name: "Upper A", exercises: ["Bench Press", "Bent-Over Barbell Row", "Overhead Press", "Pull-Up", "Lateral Raise", "Barbell Curl"] },
      { name: "Lower A", exercises: ["Back Squat", "Romanian Deadlift", "Bulgarian Split Squat", "Leg Curl", "Standing Calf Raise"] },
      { name: "Upper B", exercises: ["Incline Bench Press", "Cable Row", "Close-Grip Bench Press", "Face Pull", "Hammer Curl", "Triceps Pushdown"] },
      { name: "Lower B", exercises: ["Front Squat", "Hip Thrust", "Leg Press", "Leg Extension", "Seated Calf Raise"] }
    ]
  },
  {
    id: "ppl",
    name: "Push / Pull / Legs",
    description: "Classic PPL split. High frequency and volume. Great for intermediate lifters.",
    sessions: [
      { name: "Push", exercises: ["Bench Press", "Overhead Press", "Incline Bench Press", "Lateral Raise", "Triceps Pushdown", "Overhead Triceps Extension"] },
      { name: "Pull", exercises: ["Conventional Deadlift", "Pull-Up", "Bent-Over Barbell Row", "Face Pull", "Barbell Curl", "Hammer Curl"] },
      { name: "Legs", exercises: ["Back Squat", "Romanian Deadlift", "Bulgarian Split Squat", "Leg Curl", "Leg Extension", "Standing Calf Raise"] }
    ]
  },
  {
    id: "powerbuilding",
    name: "Powerbuilding",
    description: "Blend of strength and hypertrophy. Heavy compounds + accessory volume.",
    sessions: [
      { name: "Strength Upper", exercises: ["Bench Press", "Bent-Over Barbell Row", "Overhead Press"] },
      { name: "Hypertrophy Lower", exercises: ["Back Squat", "Hip Thrust", "Bulgarian Split Squat", "Leg Curl"] },
      { name: "Strength Lower", exercises: ["Conventional Deadlift", "Front Squat", "Romanian Deadlift"] },
      { name: "Hypertrophy Upper", exercises: ["Incline Bench Press", "Pull-Up", "Lateral Raise", "Face Pull", "Barbell Curl"] }
    ]
  },
  {
    id: "olympic",
    name: "Olympic-Focused",
    description: "Emphasis on Olympic lifts and supporting strength. Technique first.",
    sessions: [
      { name: "Clean Focus", exercises: ["Power Clean", "Front Squat", "Hang Clean", "Romanian Deadlift"] },
      { name: "Snatch Focus", exercises: ["Snatch", "Overhead Press", "Power Snatch", "Back Squat"] },
      { name: "Strength", exercises: ["Clean and Jerk", "Back Squat", "Pull-Up", "Core work"] }
    ]
  }
];

// ==================== STATE ====================
const STORAGE_KEY = "gymTrainerLogs_v1";
let logs = [];
let currentSession = [];
let unit = "lbs";

// ==================== UTILITIES ====================
function loadLogs() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    logs = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(logs)) logs = [];
  } catch (e) {
    console.error("Failed to load logs", e);
    logs = [];
  }
}

function saveLogs() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(logs));
  } catch (e) {
    console.error("Failed to save logs", e);
    showToast("Storage full or error saving");
  }
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2800);
}

function getUnique(arr, key) {
  const set = new Set();
  arr.forEach(item => {
    if (Array.isArray(item[key])) {
      item[key].forEach(v => set.add(v));
    } else if (item[key]) {
      set.add(item[key]);
    }
  });
  return Array.from(set).sort();
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

// ==================== RENDER ====================
function populateFilters() {
  const muscles = getUnique(EXERCISES, "primary").concat(getUnique(EXERCISES, "secondary"));
  const uniqueMuscles = [...new Set(muscles)].sort();
  const equip = getUnique(EXERCISES, "equipment");

  const muscleSel = document.getElementById("filter-muscle");
  uniqueMuscles.forEach(m => {
    const opt = document.createElement("option");
    opt.value = m;
    opt.textContent = m;
    muscleSel.appendChild(opt);
  });

  const equipSel = document.getElementById("filter-equipment");
  equip.forEach(e => {
    const opt = document.createElement("option");
    opt.value = e;
    opt.textContent = e;
    equipSel.appendChild(opt);
  });

  const logExSel = document.getElementById("log-exercise");
  EXERCISES.forEach(ex => {
    const opt = document.createElement("option");
    opt.value = ex.id;
    opt.textContent = ex.name;
    logExSel.appendChild(opt);
  });
}

function renderExercises(filtered = EXERCISES) {
  const grid = document.getElementById("exercise-grid");
  grid.innerHTML = "";
  if (filtered.length === 0) {
    grid.innerHTML = `<p class="muted">No exercises match your filters.</p>`;
    return;
  }
  filtered.forEach(ex => {
    const card = document.createElement("div");
    card.className = "card card-hover exercise-item fade-in";
    card.innerHTML = `
      <div>
        <strong>${escapeHtml(ex.name)}</strong>
        <div class="meta">
          <span class="badge accent">${escapeHtml(ex.category)}</span>
          <span class="badge">${escapeHtml(ex.difficulty)}</span>
          <span class="badge">${escapeHtml(ex.equipment)}</span>
        </div>
        <div class="meta" style="margin-top:6px;">Primary: ${ex.primary.join(", ")}</div>
      </div>
    `;
    card.addEventListener("click", () => openModal(ex));
    grid.appendChild(card);
  });
}

function openModal(ex) {
  const modal = document.getElementById("modal");
  const content = document.getElementById("modal-content");
  content.innerHTML = `
    <button class="modal-close" id="modal-close">&times;</button>
    <h2>${escapeHtml(ex.name)}</h2>
    <div style="margin: 8px 0 16px;">
      <span class="badge accent">${escapeHtml(ex.category)}</span>
      <span class="badge">${escapeHtml(ex.difficulty)}</span>
      <span class="badge">${escapeHtml(ex.equipment)}</span>
    </div>
    <p><strong>Primary:</strong> ${ex.primary.join(", ")}</p>
    <p><strong>Secondary:</strong> ${ex.secondary.join(", ") || "—"}</p>
    <h3 style="margin-top:16px;">Form Cues</h3>
    <p>${escapeHtml(ex.cues)}</p>
    <h3 style="margin-top:12px;">Common Mistakes</h3>
    <p>${escapeHtml(ex.mistakes)}</p>
    <button class="btn" style="margin-top:16px;" id="add-from-modal">Add to Current Session</button>
  `;
  modal.classList.add("active");
  document.getElementById("modal-close").onclick = () => modal.classList.remove("active");
  document.getElementById("add-from-modal").onclick = () => {
    document.getElementById("log-exercise").value = ex.id;
    showSection("logger");
    modal.classList.remove("active");
    showToast(`${ex.name} selected in logger`);
  };
  modal.onclick = (e) => { if (e.target === modal) modal.classList.remove("active"); };
}

function renderPrograms() {
  const grid = document.getElementById("program-grid");
  grid.innerHTML = "";
  PROGRAMS.forEach(p => {
    const card = document.createElement("div");
    card.className = "card card-hover fade-in";
    const sessionsHtml = p.sessions.map(s => `<div><strong>${escapeHtml(s.name)}:</strong> ${s.exercises.join(", ")}</div>`).join("");
    card.innerHTML = `
      <h3>${escapeHtml(p.name)}</h3>
      <p class="muted">${escapeHtml(p.description)}</p>
      <div class="sessions">${sessionsHtml}</div>
    `;
    grid.appendChild(card);
  });
}

function renderCurrentSession() {
  const container = document.getElementById("current-log");
  container.innerHTML = "";
  if (currentSession.length === 0) {
    container.innerHTML = `<p class="muted">No sets logged yet. Add exercises below.</p>`;
    return;
  }
  currentSession.forEach((set, idx) => {
    const row = document.createElement("div");
    row.className = "log-row";
    row.innerHTML = `
      <span>${escapeHtml(set.name)}</span>
      <input type="number" value="${set.sets}" min="1" data-idx="${idx}" data-field="sets" style="width:100%;">
      <input type="number" value="${set.reps}" min="1" data-idx="${idx}" data-field="reps" style="width:100%;">
      <input type="number" value="${set.weight}" min="0" step="0.5" data-idx="${idx}" data-field="weight" style="width:100%;">
      <button class="btn btn-danger btn-sm" data-remove="${idx}">✕</button>
    `;
    container.appendChild(row);
  });
  // Bind edits
  container.querySelectorAll("input").forEach(inp => {
    inp.addEventListener("change", (e) => {
      const idx = +e.target.dataset.idx;
      const field = e.target.dataset.field;
      currentSession[idx][field] = parseFloat(e.target.value) || 0;
    });
  });
  container.querySelectorAll("[data-remove]").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const idx = +e.target.dataset.remove;
      currentSession.splice(idx, 1);
      renderCurrentSession();
    });
  });
}

function renderHistory() {
  const list = document.getElementById("history-list");
  list.innerHTML = "";
  if (logs.length === 0) {
    list.innerHTML = `<p class="muted">No sessions logged yet.</p>`;
    return;
  }
  [...logs].reverse().forEach((session, i) => {
    const div = document.createElement("div");
    div.className = "session-item card fade-in";
    const date = new Date(session.date).toLocaleDateString();
    const setsHtml = session.sets.map(s => `<div>${escapeHtml(s.name)}: ${s.sets}×${s.reps} @ ${s.weight} ${session.unit || "lbs"}</div>`).join("");
    div.innerHTML = `
      <strong>${escapeHtml(session.name || "Session")} — ${date}</strong>
      <div style="margin-top:6px; font-size:0.9rem;">${setsHtml}</div>
      <button class="btn btn-danger btn-sm" style="margin-top:8px;" data-del="${logs.length - 1 - i}">Delete</button>
    `;
    list.appendChild(div);
  });
  list.querySelectorAll("[data-del]").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const idx = +e.target.dataset.del;
      logs.splice(idx, 1);
      saveLogs();
      renderHistory();
      renderStats();
      showToast("Session deleted");
    });
  });
}

function renderStats() {
  const grid = document.getElementById("stats-grid");
  const totalSessions = logs.length;
  const totalSets = logs.reduce((sum, s) => sum + (s.sets ? s.sets.length : 0), 0);
  const uniqueEx = new Set();
  logs.forEach(s => s.sets && s.sets.forEach(set => uniqueEx.add(set.name)));

  grid.innerHTML = `
    <div class="card stat-card"><span class="stat-number">${totalSessions}</span><span class="muted">Sessions</span></div>
    <div class="card stat-card"><span class="stat-number">${totalSets}</span><span class="muted">Total Sets</span></div>
    <div class="card stat-card"><span class="stat-number">${uniqueEx.size}</span><span class="muted">Exercises Used</span></div>
  `;

  // Muscle summary (last 14 days)
  const cutoff = Date.now() - 14 * 24 * 60 * 60 * 1000;
  const muscleCounts = {};
  logs.forEach(session => {
    if (new Date(session.date).getTime() < cutoff) return;
    session.sets && session.sets.forEach(set => {
      const ex = EXERCISES.find(e => e.name === set.name);
      if (ex) {
        ex.primary.forEach(m => {
          muscleCounts[m] = (muscleCounts[m] || 0) + (set.sets || 1);
        });
      }
    });
  });
  const muscleDiv = document.getElementById("muscle-summary");
  muscleDiv.innerHTML = "";
  const sorted = Object.entries(muscleCounts).sort((a, b) => b[1] - a[1]);
  if (sorted.length === 0) {
    muscleDiv.innerHTML = `<p class="muted">Log some workouts to see muscle focus.</p>`;
  } else {
    const max = sorted[0][1];
    sorted.forEach(([m, count]) => {
      const pct = Math.round((count / max) * 100);
      const row = document.createElement("div");
      row.style.marginBottom = "10px";
      row.innerHTML = `
        <div style="display:flex; justify-content:space-between; font-size:0.9rem;">
          <span>${escapeHtml(m)}</span><span>${count} sets</span>
        </div>
        <div class="muscle-bar"><div class="muscle-bar-fill" style="width:${pct}%"></div></div>
      `;
      muscleDiv.appendChild(row);
    });
  }

  // PRs
  const prs = {};
  logs.forEach(session => {
    session.sets && session.sets.forEach(set => {
      const w = parseFloat(set.weight) || 0;
      if (!prs[set.name] || w > prs[set.name]) prs[set.name] = w;
    });
  });
  const prList = document.getElementById("pr-list");
  prList.innerHTML = "";
  const prEntries = Object.entries(prs).filter(([, w]) => w > 0).sort((a, b) => b[1] - a[1]);
  if (prEntries.length === 0) {
    prList.innerHTML = `<p class="muted">No weighted PRs yet.</p>`;
  } else {
    prEntries.slice(0, 12).forEach(([name, w]) => {
      const div = document.createElement("div");
      div.style.padding = "6px 0";
      div.style.borderBottom = "1px solid var(--border)";
      div.innerHTML = `<strong>${escapeHtml(name)}</strong>: ${w} ${unit}`;
      prList.appendChild(div);
    });
  }
}

// ==================== FILTER & SEARCH ====================
function applyFilters() {
  const q = document.getElementById("search").value.toLowerCase().trim();
  const cat = document.getElementById("filter-category").value;
  const mus = document.getElementById("filter-muscle").value;
  const eq = document.getElementById("filter-equipment").value;
  const diff = document.getElementById("filter-difficulty").value;

  const filtered = EXERCISES.filter(ex => {
    const matchName = !q || ex.name.toLowerCase().includes(q) || ex.primary.some(m => m.toLowerCase().includes(q)) || ex.secondary.some(m => m.toLowerCase().includes(q));
    const matchCat = !cat || ex.category === cat;
    const matchMus = !mus || ex.primary.includes(mus) || ex.secondary.includes(mus);
    const matchEq = !eq || ex.equipment === eq;
    const matchDiff = !diff || ex.difficulty === diff;
    return matchName && matchCat && matchMus && matchEq && matchDiff;
  });
  renderExercises(filtered);
}

// Progressive overload suggestion
function updateOverloadSuggestion() {
  const sel = document.getElementById("log-exercise");
  const id = +sel.value;
  const ex = EXERCISES.find(e => e.id === id);
  if (!ex) return;
  const sug = document.getElementById("overload-suggestion");
  // Find last logged weight for this exercise
  let last = null;
  for (let i = logs.length - 1; i >= 0; i--) {
    const found = logs[i].sets && logs[i].sets.find(s => s.name === ex.name && s.weight > 0);
    if (found) { last = found; break; }
  }
  if (last) {
    const next = (parseFloat(last.weight) + (unit === "kg" ? 2.5 : 5)).toFixed(1);
    sug.textContent = `Last: ${last.weight} ${unit} × ${last.reps}. Suggestion: try ${next} ${unit} or +1 rep.`;
  } else {
    sug.textContent = "No previous log for this exercise. Start conservatively and focus on form.";
  }
}

// ==================== EVENTS ====================
function showSection(id) {
  document.querySelectorAll(".section").forEach(s => s.classList.remove("active"));
  document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active"));
  document.getElementById(id).classList.add("active");
  document.querySelector(`.nav-btn[data-section="${id}"]`).classList.add("active");
  if (id === "stats") renderStats();
  if (id === "logger") {
    renderCurrentSession();
    renderHistory();
    updateOverloadSuggestion();
  }
}

function initEvents() {
  // Nav
  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.addEventListener("click", () => showSection(btn.dataset.section));
  });

  // Filters
  ["search", "filter-category", "filter-muscle", "filter-equipment", "filter-difficulty"].forEach(id => {
    document.getElementById(id).addEventListener("input", applyFilters);
    document.getElementById(id).addEventListener("change", applyFilters);
  });

  // Logger
  document.getElementById("add-exercise-btn").addEventListener("click", () => {
    const id = +document.getElementById("log-exercise").value;
    const ex = EXERCISES.find(e => e.id === id);
    if (!ex) return;
    const sets = parseInt(document.getElementById("log-sets").value) || 1;
    const reps = parseInt(document.getElementById("log-reps").value) || 1;
    const weight = parseFloat(document.getElementById("log-weight").value) || 0;
    currentSession.push({ name: ex.name, sets, reps, weight });
    renderCurrentSession();
    showToast(`Added ${ex.name}`);
    updateOverloadSuggestion();
  });

  document.getElementById("log-exercise").addEventListener("change", updateOverloadSuggestion);
  document.getElementById("unit").addEventListener("change", (e) => {
    unit = e.target.value;
    updateOverloadSuggestion();
    renderStats();
  });

  document.getElementById("save-session").addEventListener("click", () => {
    if (currentSession.length === 0) {
      showToast("Add at least one set first");
      return;
    }
    const name = document.getElementById("session-name").value.trim() || "Workout";
    logs.push({
      name,
      date: new Date().toISOString(),
      unit,
      sets: currentSession.map(s => ({ ...s }))
    });
    saveLogs();
    currentSession = [];
    document.getElementById("session-name").value = "";
    renderCurrentSession();
    renderHistory();
    renderStats();
    showToast("Session saved!");
  });

  document.getElementById("clear-session").addEventListener("click", () => {
    currentSession = [];
    renderCurrentSession();
  });

  document.getElementById("export-btn").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(logs, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `gym-trainer-logs-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("Exported");
  });

  document.getElementById("import-file").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const data = JSON.parse(ev.target.result);
        if (Array.isArray(data)) {
          logs = data;
          saveLogs();
          renderHistory();
          renderStats();
          showToast("Imported successfully");
        } else {
          showToast("Invalid JSON format");
        }
      } catch {
        showToast("Failed to parse JSON");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  });

  document.getElementById("clear-all-btn").addEventListener("click", () => {
    if (confirm("Delete ALL logged data? This cannot be undone.")) {
      logs = [];
      saveLogs();
      renderHistory();
      renderStats();
      showToast("All data cleared");
    }
  });

  document.getElementById("add-set-btn").addEventListener("click", () => {
    // Quick add empty set row for manual entry if desired; for simplicity, guide to use the form
    showToast("Use the form below to add exercises with sets/reps/weight");
  });
}

// ==================== INIT ====================
function init() {
  loadLogs();
  populateFilters();
  renderExercises();
  renderPrograms();
  renderHistory();
  renderStats();
  initEvents();
  // Initial unit
  unit = document.getElementById("unit").value;
}

document.addEventListener("DOMContentLoaded", init);
