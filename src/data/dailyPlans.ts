import {
  DailyMission,
  DietPreference,
  ExerciseItem,
  FitnessLevel,
  MealItem,
} from '../types';

export const EXERCISE_LIBRARY: ExerciseItem[] = [
  // Warmups
  {
    id: 'wu_arm_circles',
    category: 'warmup',
    nameEn: 'Neck & Shoulder Mobility + March in Place',
    nameHi: 'Gardan, Kandhe Warm-up aur Jagah par March',
    durationMin: 3,
    repsOrNoteEn: '3 mins · Easy pace',
    repsOrNoteHi: '3 min · Aaram se',
    caloriesBurn: 18,
    stepsEn: [
      'Stand tall and march gently in place lifting knees comfortably.',
      'Rotate shoulders forward 10 times, then backward 10 times.',
      'Swing both arms in slow wide circles while breathing deeply.',
    ],
    stepsHi: [
      'Seedhe khade hokar aaram se ek hi jagah march karein.',
      'Kandhon ko 10 baar aage aur 10 baar peeche ghumayein.',
      'Gehri saans lete hue dono haathon ko gol ghumayein.',
    ],
  },
  {
    id: 'wu_cat_cow',
    category: 'warmup',
    nameEn: 'Torso Twists & Knee Lifts',
    nameHi: 'Kamar Twist aur Knee Lifts',
    durationMin: 4,
    repsOrNoteEn: '2 sets × 45 sec',
    repsOrNoteHi: '2 sets × 45 sec',
    caloriesBurn: 22,
    stepsEn: [
      'Keep feet hip-width apart and gently twist upper torso left to right.',
      'Alternately raise each knee toward waist height at steady rhythm.',
      'Keep core engaged and shoulders relaxed.',
    ],
    stepsHi: [
      'Pairon ko thoda kholkar kamar ko dheere left-right twist karein.',
      'Ek-ek karke ghutno ko kamar tak upar uthayein.',
      'Pet halka tight rakhein aur saans normal rakhein.',
    ],
  },
  {
    id: 'wu_inchworm',
    category: 'warmup',
    nameEn: 'Sun Salutation Flow (Surya Namaskar)',
    nameHi: 'Aasan Surya Namaskar (Slow Flow)',
    durationMin: 5,
    repsOrNoteEn: '4 slow rounds',
    repsOrNoteHi: '4 dheere rounds',
    caloriesBurn: 32,
    stepsEn: [
      'Inhale and stretch arms overhead, exhale and fold gently toward shins.',
      'Step back into a light plank or tabletop, lower calmly, then lift chest.',
      'Move smoothly with your breath—no rush.',
    ],
    stepsHi: [
      'Saans lete hue haath upar le jayein, chhodte hue aage jhukein.',
      'Peeche step karke halka plank ya ghutno par aayein aur chest uthayein.',
      'Har step apni saans ke saath aaram se karein.',
    ],
  },

  // Cardio
  {
    id: 'ca_brisk_march',
    category: 'cardio',
    nameEn: 'Indoor Brisk Walk & Step Touches',
    nameHi: 'Ghar par Tez Chalna aur Step Touch',
    durationMin: 8,
    repsOrNoteEn: '8 mins · Continuous',
    repsOrNoteHi: '8 min · Lagataar',
    caloriesBurn: 62,
    stepsEn: [
      'Walk briskly around your room or hallway for 2 minutes.',
      'Step side-to-side tapping your foot while swinging arms briskly.',
      'Alternate 1 minute brisk march with 1 minute side step-touches.',
    ],
    stepsHi: [
      'Kamre ya balcony mein 2 minute tez kadam chalna shuru karein.',
      'Side-by-side step touch karein aur haathon ko saath hilayein.',
      'Har 1 minute tez march aur 1 minute side step badlein.',
    ],
  },
  {
    id: 'ca_jumping_jacks',
    category: 'cardio',
    nameEn: 'Low-Impact Jumping Jacks (or Step Jacks)',
    nameHi: 'Simple Jumping Jacks / Step Jacks',
    durationMin: 6,
    repsOrNoteEn: '3 sets × 40 sec work, 20 sec rest',
    repsOrNoteHi: '3 sets × 40 sec karein, 20 sec aaram',
    caloriesBurn: 58,
    stepsEn: [
      'Start with feet together and arms at sides.',
      'Jump (or step one foot out at a time for zero knee impact) while raising arms overhead.',
      'Land softly on the balls of your feet and keep breathing.',
    ],
    stepsHi: [
      'Pair milakar aur haath neeche rakhkar shuru karein.',
      'Jump karein ya ek-ek pair side mein rakhein (ghutno ke liye safe) aur haath upar le jayein.',
      'Dheere land karein aur saans na rokein.',
    ],
  },
  {
    id: 'ca_high_knees',
    category: 'cardio',
    nameEn: 'Standing High-Knee March & Punches',
    nameHi: 'Khade Hokar High-Knee March aur Punches',
    durationMin: 6,
    repsOrNoteEn: '3 sets × 45 sec',
    repsOrNoteHi: '3 sets × 45 sec',
    caloriesBurn: 54,
    stepsEn: [
      'Lift alternate knees toward chest height at a brisk walking tempo.',
      'Add light forward air punches with each knee lift to boost heart rate.',
      'Rest 20 seconds between sets and sip water if needed.',
    ],
    stepsHi: [
      'Ek-ek ghutna kamar se upar uthayein jaise tez march kar rahe hon.',
      'Saath mein aage halka punch karein taaki calorie zyada burn ho.',
      'Har set ke baad 20 second aaram karein.',
    ],
  },
  {
    id: 'ca_chair_squat_march',
    category: 'cardio',
    nameEn: 'Bodyweight Squats + Fast Feet',
    nameHi: 'Simple Squats aur Fast Steps',
    durationMin: 7,
    repsOrNoteEn: '3 rounds × 12 squats + 30 sec fast feet',
    repsOrNoteHi: '3 rounds × 12 squats + 30 sec fast steps',
    caloriesBurn: 64,
    stepsEn: [
      'Stand with feet shoulder-width apart and sit back as if onto a chair.',
      'Keep chest lifted and push through your heels to stand back up.',
      'Follow 12 squats with 30 seconds of quick light steps in place.',
    ],
    stepsHi: [
      'Pair kandhon jitne kholkar peeche kursi par baithne jaisa squat karein.',
      'Peeth seedhi rakhein aur ediyon se zor dekar upar uthein.',
      '12 squats ke baad 30 second tez chhote kadam chalayein.',
    ],
  },

  // Core & Tone
  {
    id: 'co_wall_pushups',
    category: 'core',
    nameEn: 'Wall Push-ups & Standing Side Crunches',
    nameHi: 'Deewar Push-ups aur Side Crunch',
    durationMin: 5,
    repsOrNoteEn: '3 sets × 12 reps each',
    repsOrNoteHi: '3 sets × 12-12 baar',
    caloriesBurn: 36,
    stepsEn: [
      'Place palms flat on a wall at chest height, step back slightly, and bend elbows cleanly.',
      'After push-ups, stand straight with hands behind head and bring right elbow toward right knee.',
      'Alternate sides smoothly to target waist fat.',
    ],
    stepsHi: [
      'Deewar par haath rakhkar seedhe khade hon aur kohni modkar push-up karein.',
      'Uske baad seedhe khade hokar kohni aur ghutne ko side se paas layein.',
      'Dono side barabar karein—pet aur kamar ke liye best hai.',
    ],
  },
  {
    id: 'co_glute_bridge',
    category: 'core',
    nameEn: 'Glute Bridges & Modified Plank Hold',
    nameHi: 'Kamar Bridge aur Aasan Plank Hold',
    durationMin: 5,
    repsOrNoteEn: '3 sets × 12 bridges + 25 sec plank',
    repsOrNoteHi: '3 sets × 12 bridge + 25 sec plank',
    caloriesBurn: 38,
    stepsEn: [
      'Lie on your back on a mat with knees bent; lift hips smoothly and squeeze glutes for 2 seconds.',
      'Turn over onto forearms and knees (or toes) for a steady 25-second plank.',
      'Keep neck neutral and avoid letting your lower back sag.',
    ],
    stepsHi: [
      'Mat par peeth ke bal letkar ghutne modein aur kamar ko upar uthayein.',
      'Phir kohniyon aur ghutno/panjon par 25 second plank hold karein.',
      'Kamar ko neeche jhukne na dein aur saans lete rahein.',
    ],
  },
  {
    id: 'co_bird_dog',
    category: 'core',
    nameEn: 'Seated Leg Raises & Bird-Dog Balance',
    nameHi: 'Pet ke liye Leg Raises aur Bird-Dog',
    durationMin: 5,
    repsOrNoteEn: '2 sets × 10 reps per side',
    repsOrNoteHi: '2 sets × 10 baar har side',
    caloriesBurn: 34,
    stepsEn: [
      'On hands and knees, extend your right arm forward and left leg back slowly.',
      'Hold for 2 seconds, return with control, and switch sides.',
      'Follow with gentle seated knee-to-chest tucks on your mat or chair.',
    ],
    stepsHi: [
      'Haath aur ghutno par aakar daayan haath aage aur baayan pair peeche seedha karein.',
      '2 second rukein, phir doosri side se dohrayein.',
      'Khatam hone par baithkar ghutno ko chest ki taraf layein.',
    ],
  },
  {
    id: 'co_lunges',
    category: 'core',
    nameEn: 'Reverse Step Lunges & Calf Raises',
    nameHi: 'Reverse Step Lunges aur Ediyan Uthana',
    durationMin: 6,
    repsOrNoteEn: '2 sets × 10 lunges + 15 calf raises',
    repsOrNoteHi: '2 sets × 10 lunges + 15 calf raises',
    caloriesBurn: 44,
    stepsEn: [
      'Step one foot backward, lower back knee gently, and push back to standing.',
      'Hold a chair or wall for balance whenever needed.',
      'Finish each set by rising onto your tiptoes 15 times.',
    ],
    stepsHi: [
      'Ek pair peeche le jakar dheere neeche jhukein aur wapas khade hon.',
      'Balance ke liye deewar ya kursi ka sahara le sakte hain.',
      'Har set ke baad panjon par 15 baar upar uthein.',
    ],
  },

  // Cooldown
  {
    id: 'cd_deep_stretch',
    category: 'cooldown',
    nameEn: 'Hamstring Stretch & Belly Breathing',
    nameHi: 'Full Body Stretch aur Gehri Saans',
    durationMin: 4,
    repsOrNoteEn: '4 mins · Relaxed',
    repsOrNoteHi: '4 min · Aaram se',
    caloriesBurn: 14,
    stepsEn: [
      'Sit comfortably, stretch legs forward, and reach gently toward ankles without straining.',
      'Take 6 slow deep belly breaths (4 seconds in, 6 seconds out).',
      'Drink a glass of plain water after finishing.',
    ],
    stepsHi: [
      'Pair aage phailakar baith jayein aur bina zor lagaye panjon ki taraf jhukein.',
      '6 baar lambi saans lein (4 second andar, 6 second bahar).',
      'Workout ke baad 1 glass saadha paani piyen.',
    ],
  },
  {
    id: 'cd_child_pose',
    category: 'cooldown',
    nameEn: 'Child’s Pose & Neck Release',
    nameHi: 'Balasana Stretch aur Relax',
    durationMin: 3,
    repsOrNoteEn: '3 mins · Recovery',
    repsOrNoteHi: '3 min · Recovery',
    caloriesBurn: 12,
    stepsEn: [
      'Kneel on your mat, sit back onto heels, and stretch arms gently forward.',
      'Rest forehead comfortably and let lower back muscles soften.',
      'Slowly roll up to sitting and roll shoulders back.',
    ],
    stepsHi: [
      'Mat par ghutno ke bal baithkar haath aage phailayein aur kamar relax karein.',
      'Maatha neeche tikayein aur 1 minute shant rahein.',
      'Dheere se uthkar kandhe peeche ghumayein.',
    ],
  },
];

interface MealPool {
  morning_drink: MealItem[];
  breakfast: Record<DietPreference, MealItem[]>;
  lunch: Record<DietPreference, MealItem[]>;
  evening_snack: MealItem[];
  dinner: Record<DietPreference, MealItem[]>;
}

const MEAL_POOL: MealPool = {
  morning_drink: [
    {
      slot: 'morning_drink',
      titleEn: 'Warm Lemon & Jeera Water',
      titleHi: 'Gunguna Nimbu-Jeera Paani',
      portionEn: '1 tall glass (300ml) on empty stomach',
      portionHi: '1 bada glass khali pet',
      calories: 15,
      proteinG: 0,
      tipEn: 'Kickstarts hydration and digestion before tea/coffee.',
      tipHi: 'Subah chai se pehle pet saaf aur metabolism active rakhta hai.',
    },
    {
      slot: 'morning_drink',
      titleEn: 'Soaked Methi Seeds & Warm Water',
      titleHi: 'Bhige Methi Dana aur Gunguna Paani',
      portionEn: '1 tsp soaked overnight + 1 glass warm water',
      portionHi: '1 chammach raat ki bhigi methi + 1 glass paani',
      calories: 18,
      proteinG: 1,
      tipEn: 'Helps control mid-morning sugar cravings.',
      tipHi: 'Din bhar meetha khane ki ichha kam karta hai.',
    },
    {
      slot: 'morning_drink',
      titleEn: 'Cinnamon & Ginger Herbal Water',
      titleHi: 'Dalchini aur Adrak ka Paani',
      portionEn: '1 cup boiled & strained warm',
      portionHi: '1 cup ubla hua gunguna paani',
      calories: 12,
      proteinG: 0,
      tipEn: 'Zero-calorie warmth to reduce morning bloating.',
      tipHi: 'Pet ki sujan aur gas kam karne mein madadgar.',
    },
  ],
  breakfast: {
    veg: [
      {
        slot: 'breakfast',
        titleEn: '2 Moong Dal Chillas + Mint Chutney',
        titleHi: '2 Moong Dal Chilla + Hari Chutney',
        portionEn: '2 medium chillas, minimal oil',
        portionHi: '2 medium chilla, kam tel mein',
        calories: 290,
        proteinG: 16,
        tipEn: 'High plant protein keeps you full until lunch.',
        tipHi: 'Protein se bharpoor—dopahar tak bhookh nahi lagti.',
      },
      {
        slot: 'breakfast',
        titleEn: 'Vegetable Poha with Roasted Peanuts',
        titleHi: 'Sabziyon wala Poha + Bhuni Moongfali',
        portionEn: '1 medium bowl (180g) + lemon',
        portionHi: '1 medium katori + upar se nimbu',
        calories: 280,
        proteinG: 8,
        tipEn: 'Load half the bowl with peas, carrots, and onions.',
        tipHi: 'Aadhi katori matar, gajar aur pyaaz daalkar halka banayein.',
      },
      {
        slot: 'breakfast',
        titleEn: 'Oats & Chia Bowl with Apple',
        titleHi: 'Doodh-Oats aur Seb (Bina Cheeni)',
        portionEn: '40g rolled oats + 150ml toned milk + 1/2 apple',
        portionHi: '40g oats + kam fat doodh + aadha seb',
        calories: 270,
        proteinG: 11,
        tipEn: 'Skip refined sugar; add a pinch of cinnamon.',
        tipHi: 'Cheeni na daalein; thodi dalchini powder mila sakte hain.',
      },
      {
        slot: 'breakfast',
        titleEn: 'Besan Chilla Stuffed with Grated Paneer',
        titleHi: 'Paneer Bhara Besan Chilla',
        portionEn: '2 small chillas + 40g paneer',
        portionHi: '2 chhote chilla + 40g paneer',
        calories: 310,
        proteinG: 18,
        tipEn: 'Tastes rich while staying well under calorie target.',
        tipHi: 'Swadisht bhi aur wajan ghatane ke liye best protein.',
      },
    ],
    eggetarian: [
      {
        slot: 'breakfast',
        titleEn: '2 Boiled Eggs + 1 Multigrain Toast + Tomato',
        titleHi: '2 Uble Ande + 1 Brown Bread Toast',
        portionEn: '2 whole eggs + 1 slice toast + black pepper',
        portionHi: '2 ande + 1 toast + kaali mirch',
        calories: 285,
        proteinG: 17,
        tipEn: 'Avoid butter on toast; use sliced cucumber & tomato.',
        tipHi: 'Toast par makkhan ki jagah kheera-tamatar rakhein.',
      },
      {
        slot: 'breakfast',
        titleEn: 'Veggie Omelette (2 Eggs) + Green Tea',
        titleHi: 'Sabziyon wala Omelette (2 Ande)',
        portionEn: '2 eggs + spinach, onion, capsicum',
        portionHi: '2 ande + palak, pyaaz, shimla mirch',
        calories: 260,
        proteinG: 16,
        tipEn: 'Cook on non-stick pan with just 1 tsp oil.',
        tipHi: 'Sirf 1 chhota chammach tel mein banayein.',
      },
      {
        slot: 'breakfast',
        titleEn: 'Moong Chilla + 1 Boiled Egg',
        titleHi: '1 Moong Dal Chilla + 1 Ubla Anda',
        portionEn: '1 chilla + 1 whole boiled egg',
        portionHi: '1 chilla + 1 ubla anda',
        calories: 275,
        proteinG: 17,
        tipEn: 'Balanced carbs and steady morning protein.',
        tipHi: 'Din ki shuruat ke liye balanced energy aur protein.',
      },
    ],
    nonveg: [
      {
        slot: 'breakfast',
        titleEn: '3 Egg Whites + 1 Whole Egg Bhurji + 1 Roti',
        titleHi: 'Anda Bhurji (3 Safed + 1 Poora) + 1 Roti',
        portionEn: '1 bowl bhurji + 1 small phulka',
        portionHi: '1 katori bhurji + 1 chhoti phulka roti',
        calories: 300,
        proteinG: 22,
        tipEn: 'Use plenty of tomatoes and coriander for volume.',
        tipHi: 'Zyada tamatar aur dhaniya daalne se pet jaldi bharta hai.',
      },
      {
        slot: 'breakfast',
        titleEn: 'Grilled Chicken & Cucumber Sandwich',
        titleHi: 'Grilled Chicken aur Kheera Sandwich',
        portionEn: '2 whole-wheat slices + 70g shredded chicken',
        portionHi: '2 brown bread + 70g ubla/grilled chicken',
        calories: 315,
        proteinG: 24,
        tipEn: 'Use curd-mint spread instead of mayonnaise.',
        tipHi: 'Mayonnaise ki jagah dahi-pudina chutney lagayein.',
      },
      {
        slot: 'breakfast',
        titleEn: '2 Boiled Eggs + Vegetable Poha',
        titleHi: '2 Uble Ande + 1 Chhoti Katori Poha',
        portionEn: '2 eggs + 100g poha',
        portionHi: '2 ande + 1 chhoti katori poha',
        calories: 305,
        proteinG: 16,
        tipEn: 'Eat the eggs first to blunt blood-sugar spikes.',
        tipHi: 'Pehle anda khayein, phir poha—isse fat kam jamta hai.',
      },
    ],
  },
  lunch: {
    veg: [
      {
        slot: 'lunch',
        titleEn: '1 Bowl Yellow Dal + 2 Phulkas + Kachumber Salad',
        titleHi: '1 Katori Dal + 2 Bina Ghee Roti + Salad',
        portionEn: '1 bowl dal, 2 medium rotis, 1 big bowl salad',
        portionHi: '1 katori dal, 2 roti, 1 badi plate kheera-gajar salad',
        calories: 430,
        proteinG: 16,
        tipEn: 'Eat the salad 10 minutes before roti and dal.',
        tipHi: 'Khane se 10 minute pehle salad khayein—portions apne aap control honge.',
      },
      {
        slot: 'lunch',
        titleEn: 'Rajma Bowl with Steamed Rice & Curd',
        titleHi: 'Rajma Chawal + 1 Katori Dahi (Portion Control)',
        portionEn: '1 cup rajma, 1 small cup rice, 1 cup plain curd',
        portionHi: '1 katori rajma, aadhi katori chawal, 1 katori dahi',
        calories: 450,
        proteinG: 18,
        tipEn: 'Keep rice to half a bowl and double the rajma & veggies.',
        tipHi: 'Chawal kam rakhein aur rajma-sabzi zyada lein.',
      },
      {
        slot: 'lunch',
        titleEn: 'Paneer Bhurji + 2 Jowar/Wheat Rotis + Stir-fried Beans',
        titleHi: 'Paneer Bhurji + 2 Roti + Hari Sabzi',
        portionEn: '80g low-fat paneer + 2 rotis + green beans',
        portionHi: '80g paneer + 2 roti + hari sabzi',
        calories: 460,
        proteinG: 22,
        tipEn: 'Great protein lunch that prevents afternoon sleepiness.',
        tipHi: 'Dopahar mein aalas nahi aata aur muscle strong rehti hai.',
      },
    ],
    eggetarian: [
      {
        slot: 'lunch',
        titleEn: '2-Egg Curry (Light Gravy) + 2 Rotis + Salad',
        titleHi: 'Kam Tel Anda Curry (2 Ande) + 2 Roti + Salad',
        portionEn: '2 eggs, 1 cup onion-tomato gravy, 2 rotis',
        portionHi: '2 ande, kam tel gravy, 2 phulka + salad',
        calories: 460,
        proteinG: 21,
        tipEn: 'Thicken gravy with onion-tomato paste instead of cream/cashews.',
        tipHi: 'Gravy mein cream ya kaju na daalein.',
      },
      {
        slot: 'lunch',
        titleEn: 'Dal + 1 Boiled Egg + 1 Cup Rice + Cucumber Raita',
        titleHi: 'Dal + 1 Ubla Anda + Thoda Chawal + Kheera Raita',
        portionEn: 'Balanced thali portion',
        portionHi: '1 katori dal, 1 anda, aadhi katori chawal, raita',
        calories: 440,
        proteinG: 19,
        tipEn: 'Drink buttermilk or water 30 mins after lunch, not during.',
        tipHi: 'Khane ke 30 minute baad chaach ya paani piyen.',
      },
    ],
    nonveg: [
      {
        slot: 'lunch',
        titleEn: '120g Grilled/Home Chicken + 1.5 Rotis + Salad',
        titleHi: '120g Kam Tel Chicken + 1.5 Roti + Bada Salad',
        portionEn: '120g chicken breast/thigh + salad + 1.5 rotis',
        portionHi: '120g chicken + 1.5 roti + kheera-pyaaz salad',
        calories: 450,
        proteinG: 34,
        tipEn: 'High lean protein accelerates fat loss without hunger.',
        tipHi: 'High protein se charbi tezi se ghatti hai.',
      },
      {
        slot: 'lunch',
        titleEn: 'Steamed Fish / Chicken Curry + 1 Small Cup Rice + Veg',
        titleHi: 'Machli ya Chicken Curry + Kam Chawal + Sabzi',
        portionEn: '120g fish/chicken + 100g cooked rice + greens',
        portionHi: '120g fish/chicken + chhoti katori chawal + hari sabzi',
        calories: 440,
        proteinG: 30,
        tipEn: 'Pair with a plate of raw cucumber and carrot sticks.',
        tipHi: 'Saath mein kacha kheera aur gajar zaroor lein.',
      },
    ],
  },
  evening_snack: [
    {
      slot: 'evening_snack',
      titleEn: 'Roasted Makhana + Unsweetened Green Tea / Black Coffee',
      titleHi: 'Bhuna Makhana + Bina Cheeni Chai/Green Tea',
      portionEn: '1 handful (25g) dry-roasted makhana',
      portionHi: '1 mutthi (25g) dry-roasted makhana',
      calories: 110,
      proteinG: 3,
      tipEn: 'Replaces biscuits and namkeen completely.',
      tipHi: 'Shaam ke biscuits aur namkeen ka sabse accha substitute.',
    },
    {
      slot: 'evening_snack',
      titleEn: 'Sprouts Chaat with Onion, Tomato & Lemon',
      titleHi: 'Ankurit Moong Chaat (Pyaaz-Tamatar-Nimbu)',
      portionEn: '1 small bowl (100g)',
      portionHi: '1 chhoti katori sprouts',
      calories: 120,
      proteinG: 8,
      tipEn: 'Fresh crunch + fiber stops evening junk cravings.',
      tipHi: 'Shaam ki bhookh aur fast-food ki talab khatam karta hai.',
    },
    {
      slot: 'evening_snack',
      titleEn: 'Roasted Chana + 1 Guava / Apple',
      titleHi: 'Bhuna Chana + 1 Amrood ya Seb',
      portionEn: '30g roasted chana + 1 medium fruit',
      portionHi: '30g bhuna chana + 1 phal',
      calories: 145,
      proteinG: 7,
      tipEn: 'Zero oil, super portable, rich in fiber.',
      tipHi: 'Bina tel ka sasta aur asardaar weight-loss snack.',
    },
  ],
  dinner: {
    veg: [
      {
        slot: 'dinner',
        titleEn: 'Light Moong Dal Khichdi + Roasted Papad / Curd',
        titleHi: 'Halki Moong Dal Khichdi + Dahi',
        portionEn: '1 medium bowl khichdi with veggies + 1/2 cup curd',
        portionHi: '1 medium katori sabzi wali khichdi + thoda dahi',
        calories: 340,
        proteinG: 14,
        tipEn: 'Finish dinner at least 2 hours before sleep.',
        tipHi: 'Sone se kam se kam 2 ghante pehle dinner kar lein.',
      },
      {
        slot: 'dinner',
        titleEn: 'Sautéed Paneer & Broccoli/Beans + Vegetable Soup',
        titleHi: 'Halka Paneer Tikka/Tawa Paneer + Sabzi Soup',
        portionEn: '80g paneer + 1 bowl clear veg soup',
        portionHi: '80g tawa paneer + 1 bowl garam vegetable soup',
        calories: 320,
        proteinG: 19,
        tipEn: 'Low-carb dinner helps overnight fat burn.',
        tipHi: 'Raat ko kam carb lene se wajan tezi se ghatta hai.',
      },
      {
        slot: 'dinner',
        titleEn: 'Lauki/Tori Sabzi + 1 Multigrain Roti + Dal',
        titleHi: 'Lauki ya Tori ki Sabzi + 1 Roti + Thodi Dal',
        portionEn: '1 large bowl veggie + 1 roti + 1/2 bowl dal',
        portionHi: '1 badi katori sabzi + 1 roti + aadhi katori dal',
        calories: 310,
        proteinG: 11,
        tipEn: 'Keep dinner lighter than lunch for steady weight drop.',
        tipHi: 'Dinner hamesha lunch se halka rakhein.',
      },
    ],
    eggetarian: [
      {
        slot: 'dinner',
        titleEn: '2 Egg-White & Veggie Scramble + Clear Soup',
        titleHi: '2 Ande ka Salad/Scramble + Garam Veg Soup',
        portionEn: '2 eggs + sautéed capsicum, onion + 1 bowl soup',
        portionHi: '2 ande + hari sabzi + 1 katori soup',
        calories: 300,
        proteinG: 18,
        tipEn: 'Light on digestion, high on nighttime protein.',
        tipHi: 'Pachne mein aasan aur raat ke liye perfect.',
      },
      {
        slot: 'dinner',
        titleEn: '1 Roti + Palak Sabzi + 1 Boiled Egg',
        titleHi: '1 Roti + Palak Sabzi + 1 Ubla Anda',
        portionEn: '1 phulka + 1 bowl palak + 1 egg',
        portionHi: '1 phulka + 1 katori palak + 1 anda',
        calories: 320,
        proteinG: 15,
        tipEn: 'Avoid eating heavy rice at night.',
        tipHi: 'Raat ko zyada chawal khane se bachein.',
      },
    ],
    nonveg: [
      {
        slot: 'dinner',
        titleEn: '120g Tawa Chicken + Stir-Fried Veggies (No Roti)',
        titleHi: '120g Tawa/Grilled Chicken + Sauteed Sabzi',
        portionEn: '120g chicken + 1.5 cups bell peppers, beans, cucumber',
        portionHi: '120g tawa chicken + 1.5 cup hari sabzi aur salad',
        calories: 310,
        proteinG: 31,
        tipEn: 'Zero heavy carbs before sleep maximizes fat loss.',
        tipHi: 'Raat ko bina roti-chawal ka dinner fast fat loss deta hai.',
      },
      {
        slot: 'dinner',
        titleEn: 'Chicken Clear Soup + 1 Small Roti + Salad',
        titleHi: 'Chicken Veg Soup + 1 Chhoti Roti + Salad',
        portionEn: '1 large bowl chicken veg soup + 1 phulka',
        portionHi: '1 bada bowl chicken soup + 1 phulka',
        calories: 330,
        proteinG: 24,
        tipEn: 'Warm broth keeps you satisfied till morning.',
        tipHi: 'Garam soup se pet bhara rehta hai aur neend acchi aati hai.',
      },
    ],
  },
};

const DAILY_THEMES = [
  {
    themeEn: 'Metabolism Kickstart Day',
    themeHi: 'Metabolism Tez Karne ka Din',
    focusEn: 'Steady movement + sugar-free hydration',
    focusHi: 'Lagataar chalna aur bina cheeni paani',
    bonusEn: 'Zero added sugar in tea, coffee, or drinks all day.',
    bonusHi: 'Aaj poora din chai, coffee ya doodh mein cheeni bilkul na lein.',
    steps: 6500,
  },
  {
    themeEn: 'Belly-Fat Burn & Core Flow',
    themeHi: 'Pet ki Charbi Kam Karne ka Din',
    focusEn: 'Waist mobility + light early dinner',
    focusHi: 'Kamar exercise aur halka jaldi dinner',
    bonusEn: 'Finish dinner at least 2 hours before bedtime.',
    bonusHi: 'Aaj raat sone se kam se kam 2 ghante pehle dinner khatam karein.',
    steps: 7000,
  },
  {
    themeEn: 'Brisk Cardio & Clean Portions',
    themeHi: 'Tez Cardio aur Sahi Portion',
    focusEn: 'Raise heart rate gently + salad before meals',
    focusHi: 'Dil ki dhadkan badhayein + khane se pehle salad',
    bonusEn: 'Eat 1 bowl of raw cucumber/carrot salad before lunch.',
    bonusHi: 'Dopahar ke khane se 10 minute pehle 1 katori kacha salad khayein.',
    steps: 7500,
  },
  {
    themeEn: 'Lower-Body Tone & Hydration',
    themeHi: 'Pairon ki Strength aur Hydration',
    focusEn: 'Large leg muscles burn more calories even at rest',
    focusHi: 'Legs exercise se aaram ke waqt bhi calorie burn hoti hai',
    bonusEn: 'Take a 10-minute gentle walk after lunch or dinner.',
    bonusHi: 'Lunch ya dinner ke baad 10 minute dheere walk karein.',
    steps: 7000,
  },
  {
    themeEn: 'Active Recovery & Bloat Reset',
    themeHi: 'Body Reset aur Sujan Kam Karne ka Din',
    focusEn: 'Mobility + low-salt clean home food',
    focusHi: 'Halki stretching aur kam namak wala ghar ka khana',
    bonusEn: 'Avoid packaged snacks, chips, and fried items today.',
    bonusHi: 'Aaj packet wale snacks, chips aur tala hua khana bilkul band rakhein.',
    steps: 6000,
  },
  {
    themeEn: 'Protein & Fat-Burn Challenge',
    themeHi: 'Protein aur Fat-Burn Challenge',
    focusEn: 'Prioritize protein in every meal + brisk intervals',
    focusHi: 'Har meal mein protein aur tez exercise sets',
    bonusEn: 'Drink 2 glasses of plain water 20 minutes before lunch.',
    bonusHi: 'Lunch se 20 minute pehle 2 glass saadha paani piyen.',
    steps: 8000,
  },
  {
    themeEn: 'Mindful Eating & Full-Body Flow',
    themeHi: 'Dhyan se Khana aur Full-Body Flow',
    focusEn: 'Chew slowly + simple full-body home circuit',
    focusHi: 'Chabakar khayein aur poori body ki aasan exercise',
    bonusEn: 'Keep phone away during meals and chew each bite well.',
    bonusHi: 'Khate waqt phone door rakhein aur har niwala achhe se chabayein.',
    steps: 6500,
  },
];

export function getDateString(offsetDays = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function hashDate(dateStr: string): number {
  let h = 2166136261;
  for (let i = 0; i < dateStr.length; i++) {
    h ^= dateStr.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

export function generateDailyMission(
  dateStr: string,
  dietPref: DietPreference,
  level: FitnessLevel,
  joinedDateStr: string
): DailyMission {
  const seed = hashDate(dateStr);

  // Day number since joined
  const start = new Date(joinedDateStr + 'T00:00:00');
  const curr = new Date(dateStr + 'T00:00:00');
  const diffDays = Math.max(1, Math.round((curr.getTime() - start.getTime()) / 86400000) + 1);

  const theme = DAILY_THEMES[seed % DAILY_THEMES.length];

  const warmups = EXERCISE_LIBRARY.filter((e) => e.category === 'warmup');
  const cardios = EXERCISE_LIBRARY.filter((e) => e.category === 'cardio');
  const cores = EXERCISE_LIBRARY.filter((e) => e.category === 'core');
  const cooldowns = EXERCISE_LIBRARY.filter((e) => e.category === 'cooldown');

  const ex1 = warmups[seed % warmups.length];
  const ex2 = cardios[(seed + 3) % cardios.length];
  const ex3 = cores[(seed + 5) % cores.length];
  const ex4 = cooldowns[(seed + 1) % cooldowns.length];

  const multiplier = level === 'active' ? 1.25 : level === 'moderate' ? 1.1 : 1.0;

  const exercises = [ex1, ex2, ex3, ex4].map((ex) => ({
    ...ex,
    durationMin: Math.max(2, Math.round(ex.durationMin * multiplier)),
    caloriesBurn: Math.round(ex.caloriesBurn * multiplier),
  }));

  const mDrink = MEAL_POOL.morning_drink[seed % MEAL_POOL.morning_drink.length];
  const bPool = MEAL_POOL.breakfast[dietPref];
  const lPool = MEAL_POOL.lunch[dietPref];
  const sPool = MEAL_POOL.evening_snack;
  const dPool = MEAL_POOL.dinner[dietPref];

  const meals: MealItem[] = [
    mDrink,
    bPool[(seed + 1) % bPool.length],
    lPool[(seed + 2) % lPool.length],
    sPool[(seed + 3) % sPool.length],
    dPool[(seed + 4) % dPool.length],
  ];

  const totalBurnKcal = exercises.reduce((acc, e) => acc + e.caloriesBurn, 0);
  const totalDietKcal = meals.reduce((acc, m) => acc + m.calories, 0);

  return {
    dateStr,
    dayNumber: diffDays,
    themeEn: theme.themeEn,
    themeHi: theme.themeHi,
    focusEn: theme.focusEn,
    focusHi: theme.focusHi,
    bonusHabitEn: theme.bonusEn,
    bonusHabitHi: theme.bonusHi,
    targetSteps: Math.round(theme.steps * multiplier),
    exercises,
    meals,
    totalBurnKcal,
    totalDietKcal,
  };
}
