import type { Dict } from './index';

// English copy — en-GB. Written fresh against the approved Spanish: same
// rhythm, same claims, no literal calques.
export const en: Dict = {
  meta: {
    home: {
      title: 'GymLab — Training and progress app',
      description:
        'Free training app that works offline. Plan your gym routine, log every set and watch your progress in graphs. 873 exercises, 9 calculators, no account.',
    },
    ogImageAlt: 'GymLab — Stop training from memory',
  },

  appTrust: 'No account · Free · Your data stays on your phone',

  header: {
    brandLabel: 'GymLab — home',
    navLabel: 'Sections',
    nav: {
      features: 'Features',
      screens: 'Screens',
      calculators: 'Calculators',
      faq: 'FAQ',
    },
    contact: 'Contact',
    cta: 'Open the app',
    ctaShort: 'Open app',
    language: {
      label: 'Language',
      es: 'Español',
      en: 'English',
    },
  },

  hero: {
    titleLine1: 'Stop training',
    titleLine2: 'from memory',
    sub: 'GymLab organises your routine, logs every set as you train and shows your progress in graphs. It works offline, even where there’s no signal.',
    primaryCta: 'Try it in the browser',
    secondaryCta: 'See the features',
    kicker: 'No account · Offline · In the browser',
    caption: 'Real app, today',
    statusLabel: 'Availability',
    availability: [
      { label: 'Available', detail: 'Web app, no install' },
      { label: 'In preparation', detail: 'Google Play' },
      { label: 'In preparation', detail: 'App Store' },
    ],
  },

  proof: {
    label: 'GymLab in numbers',
    stats: [
      { label: 'Exercises with photos', value: '873', word: false },
      { label: 'Templates', value: '68', word: false },
      { label: 'Calculators', value: '9', word: false },
    ],
  },

  features: {
    anchor: 'features',
    label: 'Features',
    title: 'The training app, from routine to graph',
    // Catalogue instrument labels (decorative, aria-hidden).
    mini: {
      catalogue: { filters: ['Muscle', 'Equipment', 'Category'] },
    },
    items: [
      {
        n: '01',
        title: 'Walk in with your routine ready',
        text: 'Pick a goal and a level, start from one of 68 templates and fit the days, exercises and sets around your week.',
      },
      {
        n: '02',
        title: 'Log sets without breaking rhythm',
        text: 'Weight, reps and rest with a built-in timer. The next set starts with a single tap.',
      },
      {
        n: '03',
        title: 'See what climbs and what stalled',
        text: 'Graphs by exercise, muscle group and period. You see the progress and the months that went nowhere.',
      },
      {
        n: '04',
        title: 'Calculators with the app’s numbers',
        text: 'BMI, calories and macros, 1RM, body fat, water and measurements. The same formulas, on the web and inside the app.',
      },
      {
        n: '05',
        title: '873 exercises with photos',
        text: 'The full catalogue with filters for muscle, equipment and category. You find the exercise before the first set.',
      },
      {
        n: '06',
        title: 'Your mirror, with a memory',
        text: 'Save progress photos and compare how your physique changed over time.',
      },
      {
        n: '07',
        title: 'Steps and devices, connected',
        text: 'Daily steps, Android widgets and syncing with your devices. Movement outside the gym counts too.',
      },
      {
        n: '08',
        title: 'Achievements that keep you consistent',
        text: 'Streaks, goals and achievements. A push to come back on the day you don’t feel like it.',
      },
    ],
  },

  showcase: {
    anchor: 'screens',
    label: 'Screens',
    title: 'How it looks while you train',
    shots: [
      {
        caption: 'Your active plan, streak and week',
        alt: 'GymLab screenshot: training screen with the active plan, current streak and this week’s calendar.',
      },
      {
        caption: 'A routine built from your goal, level and days',
        alt: 'GymLab screenshot: routines screen with the plan built from goal, level and available days.',
      },
      {
        caption: 'Real progress in real charts',
        alt: 'GymLab screenshot: statistics with weekly volume, streak and the weekly goal built from your workout history.',
      },
    ],
  },

  privacy: {
    anchor: 'privacy',
    label: 'Privacy',
    title: 'Your data lives on your phone',
    text: 'GymLab keeps your history on the device. You train without creating an account, and your data isn’t shared with third parties.',
    link: 'Read the privacy policy →',
    tags: {
      top: 'No account',
      bottom: 'On the device',
      topDetail: 'No sign-up',
      bottomDetail: 'No servers',
    },
  },

  faq: {
    anchor: 'faq',
    label: 'FAQ',
    title: 'Frequently asked questions',
    items: [
      {
        q: 'Does it work offline?',
        a: 'Yes. You can train, log sets and check your history without a connection. Everything stays on your phone.',
      },
      {
        q: 'Where is my data stored?',
        a: 'On your phone. GymLab doesn’t ask for an account to train, and your history isn’t uploaded to third-party servers. The privacy policy has the detail.',
      },
      {
        q: 'Does it work if I’m just starting?',
        a: 'Yes. You pick a level and a goal, and a template shows you where to start. You can also build a routine from scratch.',
      },
      {
        q: 'What’s in the exercise catalogue?',
        a: '873 exercises with photos, filterable by muscle, category and equipment.',
      },
      {
        q: 'When does it launch, and where can I get it?',
        a: 'The web app already works at app.gymlab.dev and needs no install. We’re preparing the launch on Google Play and the App Store; if you want to know on day one, email us at gymlab@gymlab.dev.',
      },
      {
        q: 'Is GymLab free?',
        a: 'Yes. GymLab is free: you can train, log your sets and check your history without paying anything.',
      },
      {
        q: 'Do I need an account?',
        a: 'No. You open the app and train: no sign-up, no email, no password.',
      },
    ],
  },

  closing: {
    anchor: 'closing',
    label: 'Closing',
    title: 'Stop training from memory',
    text: 'The web app already works in the browser. Google Play and the App Store are still in preparation; if you want to know the day it reaches the stores, email us at gymlab@gymlab.dev.',
    cta: 'Let me know when it reaches the stores',
    mailtoSubject: 'GymLab: let me know when it reaches the stores',
    stamp: 'Coming soon',
    mark: 'GYMLAB',
  },

  footer: {
    brandLabel: 'GymLab — home',
    tagline: 'Train with a plan. Watch your progress.',
    navLabel: 'Legal and contact',
    links: {
      privacy: 'Privacy',
      terms: 'Terms',
      cookies: 'Cookies',
      contact: 'Contact',
    },
    meta: 'Floor 1 · GymLab.dev',
  },

  calc: {
    oneRepMax: {
      meta: {
        title: '1RM Calculator (One Rep Max) — GymLab',
        description:
          'Work out your one rep max with the Epley and Brzycki formulas. Enter the weight and the reps and get your estimated max instantly. It is free, no sign-up.',
      },
      label: 'Calculator',
      title: 'One Rep Max Calculator',
      sub: 'A 1 rep max calculator with two formulas: enter the weight and the reps, no account and no connection.',
      form: {
        legend: 'Your numbers',
        weight: 'Weight lifted',
        weightUnit: 'kg',
        weightHint: 'The weight of a set you completed with good form.',
        reps: 'Reps',
        repsUnit: 'reps',
        repsHint: 'Between 1 and 10 gives the best estimate.',
      },
      result: {
        legend: 'Estimated one rep max',
        epley: 'Epley',
        brzycki: 'Brzycki',
        delta: 'Difference',
        deltaHint: 'Brzycki minus Epley.',
        unit: 'kg',
        empty: 'Enter the weight and the reps.',
        invalid: 'Check the numbers: weight and reps must be greater than zero.',
        unreachable: 'At 37 reps or more the Brzycki formula is not valid.',
      },
      definition: {
        title: 'What 1RM means',
        body: [
          'Your one rep max, or 1RM, is the heaviest weight you can lift once with good form. It answers one narrow question: how strong you are in a given lift on a given day. Your bench press max says nothing about your squat, and a max on a machine does not carry over to the free-weight version.',
          'It is mostly a programming tool. If your estimated bench press max is 93.5 kg, a set at 80% is about 75 kg and a set at 70% is about 65 kg. That ratio lets you pick a load without testing a true max every week. The estimate comes from a submaximal set you have already completed, so it adds no risk to the session.',
        ],
      },
      guide: {
        label: 'How to calculate and use your one rep max',
        text: 'covers the rep ranges that work, how to spread the percentages across a programme and when a real max test is worth it.',
      },
      formula: {
        title: 'The two formulas and their variables',
        body: [
          'The calculator runs two classic estimates on the same pair of numbers and shows both, so you can see how far apart they land. Epley is the simpler one; Brzycki is the formula behind the app records.',
        ],
        expression:
          'Epley: 1RM = weight × (1 + reps / 30) · Brzycki: 1RM = weight × 36 / (37 − reps)',
        variables: [
          'weight: the load in kilos for a set you completed with good form, not the weight of a failed attempt.',
          'reps: the full reps in that set. Between 1 and 10 gives the best estimate.',
          '1RM: the result in kilos. Epley rounds to the nearest half kilo and Brzycki to one decimal place.',
          'The difference shown in the result is Brzycki minus Epley, in kilos.',
        ],
      },
      example: {
        title: 'A worked example',
        body: [
          'Take the example on the page: 80 kg lifted for 5 reps.',
          'Epley: 5 / 30 = 0.1667, so 1 + 0.1667 = 1.1667. Then 80 × 1.1667 = 93.33, which rounds to 93.5 kg.',
          'Brzycki: 37 − 5 = 32, so 36 / 32 = 1.125. Then 80 × 1.125 = 90 kg exactly.',
          'The difference is 90 − 93.5 = −3.5 kg: at five reps, Brzycki sits 3.5 kg below Epley. The page shows 93.5, 90 and −3.5 as soon as it loads. From there, 80% of 93.5 kg is 74.8 kg, which in practice you round to the nearest plate.',
        ],
      },
      comparison: {
        title: 'Epley, Brzycki or a direct test',
        intro:
          'All three routes end in a number in kilos. They differ in cost, risk and how close they get to the weight you could actually lift once.',
        head: ['Method', 'What it measures', 'When it helps', 'Where it misleads'],
        rows: [
          [
            'Epley',
            'Estimated 1RM from weight × (1 + reps / 30).',
            'A quick estimate from a set of 3 to 10 reps; it lands slightly higher than Brzycki.',
            'It drifts above 10 reps, and the result is rounded to the nearest half kilo.',
          ],
          [
            'Brzycki',
            'Estimated 1RM from weight × 36 / (37 − reps).',
            'The 3-to-10 range the app records rely on; it is often a little conservative.',
            'It stops working at 37 reps, and very light sets understate the max.',
          ],
          [
            'Direct test',
            'The heaviest weight actually lifted once.',
            'The true number, useful in competition with judges and spotters.',
            'It is fatiguing, needs a full warm-up and good technique, and a bad day gives a false max.',
          ],
        ],
      },
      percentages: {
        title: 'What each percentage of your 1RM means',
        intro:
          'Once you have the number, the useful part is the table. Round to the plate you can actually load and treat the rep counts as approximations, not rules.',
        head: ['Share of your 1RM', 'Approximate reps', 'What it is for'],
        rows: [
          ['100 %', '1', 'The max itself: a competition attempt or a controlled test.'],
          ['95 %', '2', 'Heavy singles and doubles for strength.'],
          ['90 %', '4', 'The workhorse range for getting stronger.'],
          ['85 %', '6', 'Heavy hypertrophy with few reps.'],
          ['80 %', '8', 'The blend most strength programmes live in.'],
          ['75 %', '10', 'Classic hypertrophy volume.'],
          ['70 %', '12', 'Accumulating volume without frying the joints.'],
          ['65 %', '15', 'Metabolic sets and technique work.'],
          ['60 %', '20', 'Muscular endurance and warm-up sets.'],
        ],
        note: 'Reps per percentage vary with the exercise, the rest and your fibre mix. A set of 8 at 80 % on the bench press is normal; the same on the squat is a hard session.',
      },
      faq: {
        title: 'Frequently asked questions',
        items: [
          {
            q: 'What is the point of a 1RM if I do not compete?',
            a: 'It sets the load for every other set. With a max you can work at 70, 80 or 90% and know what to put on the bar. It also gives you a strength-to-bodyweight ratio you can compare with yourself months later.',
          },
          {
            q: 'How many reps should I use?',
            a: 'Three to five is the sweet spot: heavy enough to resemble a max, light enough to finish with good form. Up to 10 reps the estimate still holds. Above 10, fatigue and endurance matter more than strength and both formulas drift.',
          },
          {
            q: 'Why do Epley and Brzycki disagree?',
            a: 'The curves differ. At 100 kg for 10 reps, Epley gives 133.5 kg and Brzycki 133.3 kg, almost identical. Below 10 reps Epley runs a little higher; from 11 reps upwards the order flips. Neither is the exact truth: they are two estimates with different errors.',
          },
          {
            q: 'How often should I update it?',
            a: 'Every 4 to 8 weeks, or when the same weight gives you two more reps. Retest with the same exercise, a similar warm-up and full rest. A change of 2 or 3 kilos is within daily noise.',
          },
          {
            q: 'Is a 1RM calculator the same as a 1 rep max calculator?',
            a: 'Yes. One rep max, 1RM and 1 rep max name the same number, and any of those calculators does the same thing: take a set you completed and estimate the heaviest single you could lift. This page shows two formulas at once so you can see the spread.',
          },
          {
            q: 'What percentage of my 1RM should I train at?',
            a: 'Most strength work sits between 80 and 90 %, hypertrophy between 65 and 80 %. Below 60 % the limit is your endurance, not your strength, so the percentage stops guiding the session.',
          },
        ],
      },
      limits: {
        title: 'When it does not apply',
        items: [
          'Above 10 reps both formulas drift away from reality and the estimate stops being reliable.',
          'The Brzycki formula loses meaning as it approaches 37 reps; from there the result is 0.',
          'An estimate is not a substitute for a supervised in-person test.',
          'The number changes with the exercise, the machine, the range of motion and the day\'s fatigue; treat it as a programming reference, not an official record.',
        ],
      },
      cta: 'Open the app',
      back: 'Back to home',
    },

    imc: {
      meta: {
        title: 'BMI Calculator (body mass index) — GymLab',
        description:
          'Work out your body mass index and see which WHO range you are in. All you need is your weight and height, and the result comes out instantly. Free, no account.',
      },
      label: 'Calculator',
      title: 'BMI Calculator',
      sub: 'Body mass index with the WHO ranges, no account and no connection.',
      form: {
        legend: 'Your numbers',
        weight: 'Weight',
        weightUnit: 'kg',
        weightHint: 'What the scales say, unrounded.',
        height: 'Height',
        heightUnit: 'cm',
        heightHint: 'In centimetres. For example, 178.',
      },
      result: {
        legend: 'Your body mass index',
        value: 'BMI',
        category: 'WHO range',
        unit: '',
        invalid: 'Check the numbers: weight and height must be greater than zero.',
        categories: {
          underweight: 'Underweight',
          normal: 'Healthy weight',
          overweight: 'Overweight',
          obese: 'Obesity',
        },
      },
      definition: {
        title: 'What BMI measures',
        body: [
          'Body mass index (BMI) is a number that relates your weight to your height. It answers one question: whether your weight is low, healthy, high or very high for your height. It needs two measurements anyone can take at home, and it compares you with the WHO ranges. It does not describe your body composition.',
          'For an adult the four ranges are: below 18.5 underweight; 18.5 to 24.9 healthy weight; 25 to 29.9 overweight; and 30 or above obesity. The boundaries matter. A BMI of 18.5 counts as healthy weight and 25.0 already counts as overweight.',
          'The formula is old: Adolphe Quetelet proposed it in the 19th century to describe populations, and the WHO adopted the bands for adult screening. That origin explains why it needs only weight and height.',
        ],
      },
      guide: {
        label: 'How to lose fat rather than just weight',
        text: 'explains how to read BMI alongside your waist and body fat when the number does not match what you see.',
      },
      formula: {
        title: 'The formula and its variables',
        body: [
          'BMI divides your weight in kilos by your height in metres squared. Height goes in as centimetres because that is how you measure it at home, and the calculator converts it before doing the maths.',
        ],
        expression: 'BMI = weight (kg) / height (m)²',
        variables: [
          'weight: what the scales say, in kilos, unrounded.',
          'height: in centimetres. Divide by 100 to get metres.',
          'height²: your height in metres multiplied by itself, in square metres.',
          'BMI: the result in kg/m², rounded to one decimal place.',
          'Unit check: 80 kg and 1.80 m give 80 / 3.24 = 24.7 kg/m².',
        ],
      },
      example: {
        title: 'A worked example',
        body: [
          'Take the example on the page: 80 kg and 180 cm.',
          'First, height in metres: 180 / 100 = 1.80 m. Then the square: 1.80 × 1.80 = 3.24 m². Now weight divided by that area: 80 / 3.24 = 24.69, which rounds to 24.7.',
          'Against the WHO ranges, 24.7 is healthy weight because it stays below 25. The same weight at 170 cm gives 80 / 2.89 = 27.7, which is overweight. Ten centimetres move the category without a single kilo changing.',
        ],
      },
      comparison: {
        title: 'BMI against other measures',
        intro:
          'BMI is a cheap first question. When the number does not match what you see, these three measures work together: one says how much weight you carry for your height, another says where the fat sits and the third says how much you have.',
        head: ['Method', 'What it measures', 'When it helps', 'Where it misleads'],
        rows: [
          [
            'BMI',
            'Weight relative to height, in kg/m².',
            'Fast screening in adults and tracking a trend on the same scales.',
            'It does not separate muscle from fat or show where fat sits; a muscular person can land in overweight.',
          ],
          [
            'Waist-to-height ratio',
            'Waist circumference divided by height, in the same unit.',
            'Adds abdominal fat, which BMI cannot locate; a tape measure is enough.',
            'It depends on where the tape sits and on posture; very wide or very narrow waists lose accuracy.',
          ],
          [
            'Body fat percentage',
            'The share of your weight that is fat, according to the method used.',
            'Describes composition and tracks change during a cut.',
            'Every method has an error: callipers depend on technique, bioimpedance on water and time of day, and DEXA is the expensive reference.',
          ],
        ],
      },
      faq: {
        title: 'Frequently asked questions',
        items: [
          {
            q: 'Does BMI work if I lift weights?',
            a: 'It is a useful starting point, but it cannot settle the question. A man of 80 kg and 180 cm with plenty of muscle comes out at 24.7 and may be in his best shape. Another man of the same height with less muscle can repeat that number with more fat. Add waist and body fat before drawing conclusions.',
          },
          {
            q: 'What weight should I be for my height?',
            a: 'BMI gives a band, not a single weight. At 180 cm the healthy range runs from 59.9 kg (18.5 × 3.24) to 80.7 kg (24.9 × 3.24). Any weight inside that band produces a BMI between 18.5 and 24.9, and the exact number does not separate fat from muscle.',
          },
          {
            q: 'Why is it not used under 18?',
            a: 'Because the body changes composition while it grows. Children and teenagers use BMI percentiles by age and sex; adult ranges do not apply as they stand.',
          },
          {
            q: 'How often should I measure it?',
            a: 'Once a week or once a month, always under the same conditions: in the morning, after the bathroom, on the same scales and without heavy clothing. Weight moves a kilo or more across a day with food and water, and that noise says nothing about progress.',
          },
          {
            q: 'Is a high BMI a diagnosis?',
            a: 'No. It is a signal to look further. A health professional checks waist, blood pressure, blood tests and habits; the calculator only puts the first number in order.',
          },
        ],
      },
      limits: {
        title: 'When it does not apply',
        items: [
          'It does not separate muscle from fat: someone carrying a lot of muscle can come out as obese with a low body fat percentage.',
          'It is not intended for under-18s, pregnancy, or people with amputations.',
          'If you train seriously, body fat percentage says far more than BMI.',
          'It does not show where fat sits: two people with the same BMI can have very different waists.',
        ],
      },
      cta: 'Open the app',
      back: 'Back to home',
    },

    calories: {
      meta: {
        title: 'Daily Calorie Calculator (TDEE) — GymLab',
        description:
          'Work out your daily calories with Mifflin-St Jeor: maintenance, deficit and surplus for your activity level. It is free, with no account or connection.',
      },
      label: 'Calculator',
      title: 'Daily Calorie Calculator',
      sub: 'Daily energy expenditure with Mifflin-St Jeor, no account and no connection.',
      form: {
        legend: 'Your numbers',
        weight: 'Weight',
        weightUnit: 'kg',
        weightHint: 'What the scales say.',
        height: 'Height',
        heightUnit: 'cm',
        heightHint: 'In centimetres. For example, 178.',
        age: 'Age',
        ageUnit: 'years',
        ageHint: 'Completed years.',
        sex: 'Sex',
        sexHint: 'The equation uses a different term for each.',
        sexOptions: {
          male: 'Male',
          female: 'Female',
        },
        activity: 'Activity level',
        activityOptions: {
          sedentary: 'Sedentary (little or no exercise)',
          light: 'Lightly active (1–3 days/week)',
          moderate: 'Moderately active (3–5 days/week)',
          active: 'Active (6–7 days/week)',
          veryActive: 'Very active (hard training daily)',
        },
      },
      result: {
        legend: 'Your daily calories',
        bmr: 'Basal metabolism',
        tdee: 'Maintenance',
        deficit: 'Deficit',
        surplus: 'Surplus',
        unit: 'kcal',
        invalid: 'Check the numbers: weight, height and age must be greater than zero.',
      },
      definition: {
        title: 'What TDEE means',
        body: [
          'Total daily energy expenditure (TDEE) is the energy you use across a full day. It includes your basal metabolism, the cost of digesting food, spontaneous movement and training. It answers how many calories you need to maintain your weight, and the deficit and surplus follow from that number.',
          'The calculator estimates basal metabolic rate (BMR) first: what you would burn lying down all day. It then multiplies that by an activity factor. The result is rounded to whole kcal, and the deficit and surplus are calculated from it.',
        ],
      },
      guide: {
        label: 'How much energy your body needs',
        text: 'walks through daily expenditure in more detail and explains where each calorie comes from and how to correct the estimate with the scales.',
      },
      formula: {
        title: 'The equation, the factors and the variables',
        body: [
          'The Mifflin-St Jeor equation uses weight, height, age and sex to estimate basal metabolism. The calculator uses this version, with separate coefficients for men and women.',
        ],
        expression:
          'Men: BMR = 10 × weight + 6.25 × height − 5 × age + 5 · Women: BMR = 10 × weight + 6.25 × height − 5 × age − 161',
        variables: [
          'weight: in kilos.',
          'height: in centimetres.',
          'age: in completed years.',
          'BMR: in kcal per day.',
          'TDEE = BMR × activity factor. Factors: 1.2 sedentary; 1.375 light; 1.55 moderate; 1.725 active; 1.9 very active.',
          'Deficit = TDEE − min(20% of TDEE, 500 kcal). Surplus = TDEE × 1.15.',
        ],
      },
      example: {
        title: 'A worked example',
        body: [
          'Take the example on the page: 80 kg, 180 cm, 30 years, male and moderately active.',
          'Basal metabolism: 10 × 80 = 800; 6.25 × 180 = 1125; 5 × 30 = 150. The sum is 800 + 1125 − 150 + 5 = 1780 kcal.',
          'Daily expenditure: 1780 × 1.55 = 2759 kcal. That is maintenance.',
          'Deficit: 20% of 2759 is 551.8, which rounds to 552; the 500 kcal cap takes over, so the subtraction is 2759 − 500 = 2259 kcal.',
          'Surplus: 2759 × 1.15 = 3172.85, which rounds to 3173 kcal.',
          'The sex term is the only difference between the two equations. With the same numbers and the female term, basal metabolism is 1614 kcal and maintenance is 2502 kcal, 257 kcal lower.',
        ],
      },
      comparison: {
        title: 'Mifflin-St Jeor, Harris-Benedict and the multiplier',
        intro:
          'The three pieces work together: an equation estimates metabolism, a multiplier turns it into daily expenditure and the scales correct the pair. None of the three measures your body directly.',
        head: ['Method', 'What it measures', 'When it helps', 'Where it misleads'],
        rows: [
          [
            'Mifflin-St Jeor',
            'Basal metabolism from weight, height, age and sex.',
            'A starting point for adults; it is the equation the app uses.',
            'It ignores body composition, so it usually comes up short for very muscular people.',
          ],
          [
            'Harris-Benedict (revised)',
            'The same idea with coefficients updated in 1984.',
            'Comparing with older calculations or tools that still use it.',
            'It tends to overestimate expenditure in the current population and usually sits above Mifflin.',
          ],
          [
            'Activity multiplier',
            'Turns BMR into TDEE with a factor from 1.2 to 1.9.',
            'Makes a normal week into one manageable number.',
            'It is a population average, not your expenditure: two people with the same job and the same gym can differ by hundreds of kcal.',
          ],
        ],
      },
      targets: {
        title: 'How many calories for your goal',
        intro:
          'Maintenance is not the final answer: it is the point you move away from depending on what you want. These are the usual ranges, and the scale corrects what the formula cannot know about you.',
        head: ['Goal', 'Adjustment to maintenance', 'What to expect'],
        rows: [
          ['Lose fat fast', '20 to 25 % less', 'Half a kilo to a kilo a week; a deeper deficit starts costing muscle.'],
          ['Lose fat slowly', '10 to 15 % less', 'Half a kilo a week and better performance in training.'],
          ['Maintain', 'No adjustment', 'Weight stays put and the work goes into body composition.'],
          ['Gain muscle', '10 to 15 % more', 'Half a kilo a month for an intermediate lifter; a bigger surplus mostly becomes fat.'],
        ],
        note: 'A kilo of fat is about 7,700 kcal, but the body is not a calculator: correct it with the scale trend over two or three weeks, not with a single reading.',
      },
      faq: {
        title: 'Frequently asked questions',
        items: [
          {
            q: 'What is the difference between basal metabolism and daily expenditure?',
            a: 'Basal is what you burn at complete rest, lying down. Daily expenditure adds digestion, spontaneous movement and training. In the page example, basal is 1780 kcal and daily expenditure is 2759: the difference is 979 kcal of activity.',
          },
          {
            q: 'Why does my result not match what I eat?',
            a: 'Because it is a population estimate. Daily movement, training efficiency and portion-counting errors all shift it. Use the number as a starting point for two or three weeks and correct it with the weight trend.',
          },
          {
            q: 'How big a deficit can I hold?',
            a: 'The calculator applies 20% with a 500 kcal cap, which is a moderate pace. A smaller deficit is slower and easier to keep; a larger one needs professional supervision. If weight drops very fast or training falls apart, the deficit is too big.',
          },
          {
            q: 'Which activity level should I pick?',
            a: 'The one that matches your full week, including work and walking. If you are torn between two, pick the lower one and adjust with the scales: adding 150 kcal is easier than discovering the deficit was fiction.',
          },
          {
            q: 'Does age change the result much?',
            a: 'Each year takes 5 kcal off basal metabolism. Ten years is 50 kcal a day at the same weight and height, small next to the multiplier error. Movement and muscle mass matter more than age.',
          },
        ],
      },
      limits: {
        title: 'When it does not apply',
        items: [
          'It is a population estimate: your real expenditure can drift, and you correct it with what the scales say over two or three weeks.',
          'The deficit is capped at 500 kcal so it does not eat into muscle.',
          'It is not a substitute for professional dietary advice.',
          'It does not account for pregnancy, medication or illness; in those cases the estimate is not enough.',
        ],
      },
      cta: 'Open the app',
      back: 'Back to home',
    },
    water: {
      meta: {
        title: 'Daily water calculator — GymLab',
        description:
          'Work out how much water to drink a day from your weight and exercise minutes. A 30 ml/kg base, a 0.6 L per hour top-up and 250 ml glasses. Free, no account.',
      },
      label: 'Calculator',
      title: 'Daily water calculator',
      sub: 'How much water to drink a day from your weight and exercise, with no account and no connection.',
      form: {
        legend: 'Your numbers',
        weight: 'Weight',
        weightUnit: 'kg',
        weightHint: 'What the scales say, unrounded.',
        minutes: 'Intense exercise',
        minutesUnit: 'min',
        minutesHint: 'Minutes of exercise that make you sweat. Leave 0 on rest days.',
      },
      result: {
        legend: 'Your daily water',
        liters: 'Water per day',
        glasses: '250 ml glasses',
        unitL: 'L',
        unitGlass: 'glasses',
        invalid: 'Check the weight: it must be greater than zero.',
      },
      definition: {
        title: 'What this page works out',
        body: [
          'The calculator estimates the water you need in a day from two inputs: your weight and your minutes of intense exercise. The base is 30 ml per kilo of body weight, the low end of the 30 to 35 ml/kg range used by hydration guidance for active adults. A top-up of 0.6 litres per hour of sweaty exercise is added on top.',
          'The result is a starting reference, not an order. Thirst, urine colour, weather, clothing and sweat rate all move the number. Two people of the same weight can need different amounts in the same session, and the same person needs less on a rest day than in a hot afternoon session.',
          'The page keeps water separate from sports drinks and other liquids. Coffee or tea count towards the total; alcohol and very sugary drinks are not a good base. If you sweat heavily or train for more than an hour, replacing salts also matters and deserves its own guide.',
        ],
      },
      guide: {
        label: 'Hydration and training',
        text: 'explains how to replace fluids before, during and after a session, and how to read thirst and urine colour.',
      },
      formula: {
        title: 'The formula and its variables',
        body: [
          'The base is calculated in litres: 30 ml per kilo is 0.03 litres per kilo. For 80 kg, the base is 2.4 litres. The top-up uses 0.6 litres per hour, so 60 minutes adds 0.6 litres and 30 minutes adds 0.3.',
          'The calculator rounds the result to one decimal place. Glasses are 250 ml and are rounded up, because there is no point splitting a glass in half to hit a number.',
        ],
        expression: 'Water = 30 ml × weight (kg) / 1000 + 0.6 L × exercise hours',
        variables: [
          'weight: body weight in kilos. The base is 30 ml per kilo.',
          'minutes: time spent in intense exercise. Divide by 60 to get hours.',
          '0.6 L/h: the top-up for each hour of sweaty exercise.',
          'glass: 250 ml. The number of glasses is rounded up.',
          'Unit check: 80 kg and 60 minutes give 2.4 + 0.6 = 3.0 litres.',
        ],
      },
      example: {
        title: 'A worked example',
        body: [
          'Take the example on the page: 80 kg and 60 minutes of exercise. The base is 80 × 30 = 2400 ml, or 2.4 litres. The top-up is 1 hour × 0.6 = 0.6 litres. The total is 3.0 litres a day.',
          'In 250 ml glasses, 3.0 litres is exactly 12 glasses. If the same weight does no exercise, the result drops to 2.4 litres and 10 glasses. At 60 kg and 30 minutes, the base is 1.8 litres and the top-up is 0.3: 2.1 litres, which is 9 glasses because 8.4 rounds up.',
          'The gap between the three cases shows what matters: weight drives the base and exercise drives the top-up. Changing 20 kg moves 0.6 litres of base; an hour of sweat moves another 0.6. Neither input justifies drinking more out of habit.',
        ],
      },
      comparison: {
        title: 'Water, thirst and sports drinks',
        intro:
          'The calculator gives a base. These three references help you adjust it without turning hydration into an obsession.',
        head: ['Reference', 'What it gives', 'When it helps', 'Where it fails'],
        rows: [
          [
            'Weight-based estimate',
            'A 30 ml/kg base plus the exercise top-up.',
            'Gives a starting point on normal days with a stable routine.',
            'It cannot see your sweat, the weather or your clothing; it runs short or long on extreme days.',
          ],
          [
            'Thirst and urine colour',
            'The most direct signal that the body wants liquid.',
            'Adjusts the base through the day, especially at meals and rest.',
            'Thirst arrives late in older or highly focused people; urine also changes with vitamins and food.',
          ],
          [
            'Sports drink',
            'Water, salts and sugar in a ratio designed for long efforts.',
            'Sessions over an hour with heavy sweat or heat.',
            'On a short session or at rest it adds sugar and calories with no need.',
          ],
        ],
      },
      faq: {
        title: 'Frequently asked questions',
        items: [
          {
            q: 'Do coffee and tea count towards daily water?',
            a: 'Yes. Most of a coffee or tea is water, and at usual amounts the caffeine does not cancel the hydration. Alcohol does not count the same way: it is not a good base for replacing fluids and can increase losses.',
          },
          {
            q: 'Can I drink all the water at once?',
            a: 'It is not ideal. Spread the amount across meals, training and the rest of the day. The kidneys handle water that arrives gradually; a litre at once mostly feels uncomfortable and does not improve hydration.',
          },
          {
            q: 'What if I sweat heavily?',
            a: 'Weigh yourself before and after a session: every kilo lost is roughly a litre of fluid. Replace it with water and, if the session is over an hour or the sweat is very salty, consider a drink with salts. The calculator cannot guess your sweat rate.',
          },
          {
            q: 'Does it work for children, pregnancy or older people?',
            a: 'It is not designed for those groups. Needs change with age, pregnancy, breastfeeding and some illnesses. In those cases follow professional advice rather than a general formula.',
          },
          {
            q: 'Can you drink too much water?',
            a: 'Yes. Drinking more than the kidneys can clear dilutes sodium and, in extreme cases, causes hyponatraemia. The calculator is a reference, not a target to beat. If you train for hours, spread the intake and add salts.',
          },
        ],
      },
      limits: {
        title: 'When it does not apply',
        items: [
          'It does not know your sweat rate, the weather, humidity or clothing: in heatwaves or very long sessions it can fall short.',
          'It is not a substitute for medical advice in pregnancy, breastfeeding, kidney disease, heart disease or any condition that limits fluids.',
          'Alcohol and very sugary drinks are not a hydration base even though they are liquid.',
          'It is not a prescription: if thirst, weight or urine colour change sharply, speak to a professional.',
        ],
      },
      cta: 'Open the app',
      back: 'Back to home',
    },
    macros: {
      meta: {
        title: 'Macro calculator — GymLab',
        description:
          'Calculate your macros: calories, protein, fat and carbs for your goal. Uses Mifflin-St Jeor and 1.8 to 2.2 g of protein per kilo. Free, no account needed.',
      },
      label: 'Calculator',
      title: 'Macronutrient calculator',
      sub: 'The calories, protein, fat and carbs you get for your goal, with no account and no connection.',
      form: {
        legend: 'Your numbers',
        weight: 'Weight',
        weightUnit: 'kg',
        weightHint: 'What the scales say, unrounded.',
        height: 'Height',
        heightUnit: 'cm',
        heightHint: 'Height without shoes.',
        age: 'Age',
        ageUnit: 'years',
        ageHint: 'Your age in completed years.',
        sex: 'Sex',
        sexHint: 'The equation uses biological sex because that is how it is validated.',
        sexOptions: {
          male: 'Male',
          female: 'Female',
        },
        activity: 'Activity',
        activityHint: 'The whole week, not just the gym.',
        activityOptions: {
          sedentary: 'Sedentary (little or no exercise)',
          light: 'Light (1–3 days a week)',
          moderate: 'Moderate (3–5 days a week)',
          active: 'Active (6–7 days a week)',
          veryActive: 'Very active (daily intense training)',
        },
        objective: 'Goal',
        objectiveHint: 'Volume adds 10%; definition removes 20% with a 500 kcal cap.',
        objectiveOptions: {
          mantenimiento: 'Maintenance',
          volumen: 'Volume (surplus)',
          definicion: 'Definition (deficit)',
        },
      },
      result: {
        legend: 'Your macros',
        calories: 'Calories per day',
        protein: 'Protein',
        fat: 'Fat',
        carbs: 'Carbs',
        unitKcal: 'kcal',
        unitG: 'g',
        invalid: 'Check weight, height and age: they must all be greater than zero.',
      },
      definition: {
        title: 'What this page works out',
        body: [
          'The calculator estimates daily expenditure with Mifflin-St Jeor and splits those calories into three blocks: protein, fat and carbs. It first works out basal expenditure from weight, height, age and sex, then multiplies by an activity factor from 1.2 to 1.9. Then it applies the goal: maintenance keeps the daily expenditure, volume adds 10% and definition removes 20% with a 500 kcal cap.',
          'The split follows one simple rule. Protein is calculated per kilo of weight: 1.8 g on maintenance and volume, 2.2 g on definition. Fat stays at 0.8 g per kilo. Carbs take the calories that remain, because they are the most flexible block. Each gram of protein or carbs gives 4 kcal; each gram of fat gives 9.',
          'The result is a starting point, not a menu. Two diets with the same calories and the same protein can split fat and carbs differently and work just as well. What moves the needle most is total calories and enough protein; the rest follows taste, schedule and training.',
        ],
      },
      guide: {
        label: 'Protein and carbs together',
        text: 'explains how to share both groups across meals and why the order matters less than the daily total.',
      },
      formula: {
        title: 'The formula and its variables',
        body: [
          'The first step is daily expenditure. Mifflin-St Jeor uses weight in kilos, height in centimetres, age in years and sex: 10 × weight + 6.25 × height − 5 × age, plus 5 for men or minus 161 for women. For 80 kg, 180 cm and 30 years the basal rate is 1780 kcal; with moderate activity (× 1.55) daily expenditure is 2759 kcal.',
          'The second step is the split. Protein and fat are calculated per kilo of weight and carbs take the rest: (calories − protein × 4 − fat × 9) / 4. The calculator rounds grams to the nearest whole number, so the three blocks can add up to one or two kcal off the total.',
        ],
        expression:
          'Calories = TDEE × goal · Protein = weight × 1.8–2.2 g · Fat = weight × 0.8 g · Carbs = (calories − protein × 4 − fat × 9) / 4',
        variables: [
          'weight: body weight in kilos. Protein and fat are calculated per kilo.',
          'height, age and sex: feed the Mifflin-St Jeor equation.',
          'activity: multiplies the basal rate from 1.2 (sedentary) to 1.9 (very active).',
          'goal: maintenance keeps the TDEE; volume multiplies it by 1.1; definition removes 20% with a 500 kcal cap.',
          '1.8–2.2 g/kg: protein by goal, with 2.2 g on definition.',
          '0.8 g/kg: fat guide; the remaining calories go to carbs.',
          'Unit check: 80 kg, 180 cm, 30 years, male, moderate activity and maintenance give 2759 kcal, 144 g of protein, 64 g of fat and 402 g of carbs.',
        ],
      },
      example: {
        title: 'A worked example',
        body: [
          'Take the example on the page: 80 kg, 180 cm, 30 years, male, moderate activity and maintenance. Daily expenditure is 2759 kcal. Protein is 80 × 1.8 = 144 g, fat is 80 × 0.8 = 64 g, and carbs are (2759 − 576 − 576) / 4 = 402 g.',
          'With the same profile on definition, 20% of 2759 is 552 kcal, but the cap keeps it at 500: the goal drops to 2259 kcal. Protein rises to 2.2 g per kilo, 176 g, and fat stays at 64. Carbs fall to (2259 − 704 − 576) / 4 = 245 g.',
          'On volume, the 10% takes calories to 3035. Protein returns to 144 g and fat to 64; carbs rise to (3035 − 576 − 576) / 4 = 471 g. One last case: 60 kg, 165 cm, 35 years, female, light activity and definition give 1781 kcal of expenditure, 1425 kcal as the goal, 132 g of protein, 48 g of fat and 116 g of carbs.',
        ],
      },
      comparison: {
        title: 'Maintenance, deficit and surplus',
        intro:
          'All three goals start from the same daily expenditure in the example, 2759 kcal. Calories and protein change; fat stays the same because it is calculated per kilo.',
        head: ['Goal', 'Calories', 'Protein', 'When it helps', 'Where it fails'],
        rows: [
          [
            'Maintenance',
            '2759 kcal',
            '144 g',
            'When weight and performance are already where you want them.',
            'It does not adapt: if your routine changes, the number goes stale.',
          ],
          [
            'Definition',
            '2259 kcal',
            '176 g',
            'To lose fat slowly while keeping strength.',
            'The 500 kcal cap can be too little at high expenditure and too much at low.',
          ],
          [
            'Volume',
            '3035 kcal',
            '144 g',
            'To gain weight with room to train.',
            'A 10% surplus adds up fast if real expenditure is lower.',
          ],
        ],
      },
      faq: {
        title: 'Frequently asked questions',
        items: [
          {
            q: 'Is protein calculated on total weight or lean mass?',
            a: 'On total weight, which is what the calculator does. For people with a lot of body fat that overestimates the protein needed; in that case calculate on a sensible goal weight. The difference is not dangerous, but it can make the diet more expensive and less comfortable.',
          },
          {
            q: 'Can I change the split if I prefer more fat or more carbs?',
            a: 'Yes. Keep protein and the fat minimum and move the rest. A gram of fat gives 9 kcal and a gram of carbs 4, so swapping 20 g of fat for 45 g of carbs keeps calories almost the same. The split matters less than the total and the protein.',
          },
          {
            q: 'Why does definition use more protein than volume?',
            a: 'Because in a deficit the body has less energy and loses muscle more easily. Evidence puts protein at 2.2 g per kilo as a reasonable margin for keeping mass. On volume, 1.8 g per kilo is usually enough and leaves more calories for carbs.',
          },
          {
            q: 'What if the carbs come out negative?',
            a: 'The calculator keeps them at zero. It happens when protein and fat already exceed the goal calories, which is possible on very low deficits with high body weight. In that case raise calories, lower fat to 0.6 g per kilo, or rethink the goal with professional help.',
          },
          {
            q: 'Should I add the calories I burn in training?',
            a: 'No. The activity level already includes the week of training. Adding each session on top counts the same work twice and usually leads to overeating. If frequency or duration changes, adjust the activity level instead.',
          },
        ],
      },
      limits: {
        title: 'When it does not apply',
        items: [
          'It does not pick foods or times: it splits calories, it does not build a menu.',
          'Protein per kilo of total weight overestimates for people with a lot of body fat.',
          'It is not a substitute for medical advice in pregnancy, breastfeeding, kidney disease or eating disorders.',
          'Daily expenditure is a population estimate: the real number can differ by hundreds of kcal.',
        ],
      },
      cta: 'Open the app',
      back: 'Back to home',
    },
    navy: {
      meta: {
        title: 'Navy body fat calculator — GymLab',
        description:
          'Estimate your body fat with the Navy method from neck, waist and hip. Includes lean mass, fat mass and a classification band. Free, no account needed.',
      },
      label: 'Calculator',
      title: 'Body fat calculator (Navy)',
      sub: 'Your estimated body fat from a tape measure, plus lean mass and fat mass, with no account and no connection.',
      form: {
        legend: 'Your measurements',
        sex: 'Sex',
        sexHint: 'The formula changes with sex.',
        sexOptions: {
          male: 'Male',
          female: 'Female',
        },
        height: 'Height',
        heightUnit: 'cm',
        heightHint: 'Height without shoes.',
        neck: 'Neck',
        neckUnit: 'cm',
        neckHint: 'Around the narrowest part, without pulling the tape tight.',
        waist: 'Waist',
        waistUnit: 'cm',
        waistHint: 'At the navel, at the end of a normal exhale.',
        hip: 'Hip',
        hipUnit: 'cm',
        hipHint: 'At the widest point. Only used when you pick Female.',
        weight: 'Weight',
        weightUnit: 'kg',
        weightHint: 'Optional: weight turns the percentage into lean mass and fat mass.',
      },
      result: {
        legend: 'Your composition',
        fatPct: 'Body fat',
        classification: 'Classification',
        lean: 'Lean mass',
        fatMass: 'Fat mass',
        unitPct: '%',
        unitKg: 'kg',
        categories: {
          essential: 'Essential',
          athletic: 'Athletic',
          fitness: 'Fitness',
          average: 'Average',
          obese: 'High',
        },
        invalid:
          'Check the measurements: the waist must be larger than the neck and every value must be greater than zero.',
      },
      definition: {
        title: 'What this page works out',
        body: [
          'The calculator estimates body fat percentage with the United States Navy method. It uses four tape measurements: height, neck, waist and, for women, hip. With the optional weight it turns the percentage into kilos of lean mass and fat mass, and places the result in a classification band.',
          'The Navy method was built to measure large groups without expensive equipment: a tape is enough. It does not measure fat directly; it infers it from how volume is shared between the trunk and the neck. That is why two people with the same waist can get different results when height changes, and why the number moves when a measurement is taken badly.',
          'The figure is an estimate, not a diagnosis. The page shows it with its band and separates lean from fat mass so it can be tracked over time. What matters is not one reading today but the trend when measurements are always taken the same way: same tape, same posture and same time of day.',
        ],
      },
      guide: {
        label: 'Body recomposition guide',
        text: 'explains how to trade fat for muscle and how to follow progress when the scales do not move.',
      },
      formula: {
        title: 'The formula and its variables',
        body: [
          'The formula uses base-10 logarithms and measurements in centimetres. For men: 495 / (1.0324 − 0.19077 × log10(waist − neck) + 0.15456 × log10(height)) − 450. For women, the neck is subtracted from waist plus hip: 495 / (1.29579 − 0.35004 × log10(waist + hip − neck) + 0.22100 × log10(height)) − 450.',
          'The constants are the metric form of the method. Converting to inches first moves the result by several points, so the tape must be in centimetres. The calculator rounds the percentage to one decimal and kilos to one decimal.',
        ],
        expression:
          'Men: 495 / (1.0324 − 0.19077 × log10(waist − neck) + 0.15456 × log10(height)) − 450 · Women: 495 / (1.29579 − 0.35004 × log10(waist + hip − neck) + 0.22100 × log10(height)) − 450',
        variables: [
          'waist: around the navel, at the end of a normal exhale.',
          'neck: narrowest part, without pulling the tape tight.',
          'hip: widest part of the glutes; only part of the women formula.',
          'height: standing height without shoes, in centimetres.',
          'weight: optional; multiplies the percentage into fat mass and lean mass.',
          'Unit check: 180 cm, neck 40, waist 90 and 80 kg give 18.4%, 65.3 kg of lean mass and 14.7 kg of fat, in the Average band.',
        ],
      },
      example: {
        title: 'A worked example',
        body: [
          'Take the example on the page: a man of 180 cm, neck 40 cm, waist 90 cm and 80 kg. Waist minus neck is 50 cm; the logarithm of 50 is 1.699 and that of 180 is 2.255. The denominator is 1.0324 − 0.3241 + 0.3486 = 1.0569 and the percentage is 495 / 1.0569 − 450 = 18.4%.',
          'At that percentage, fat mass is 80 × 0.184 = 14.7 kg and lean mass is 80 − 14.7 = 65.3 kg. The band is Average, because for men 17 to 24% falls in that category. If the waist rises to 100 cm, the percentage goes to 25.2% and the band to High: ten centimetres of waist move almost seven points.',
          'For women the formula adds hip and subtracts neck. For 165 cm, neck 32, waist 70, hip 95 and 60 kg: the sum is 133 cm, the denominator 1.0425 and the result 24.9%. Lean mass is 45.1 kg and fat mass 14.9 kg, in the Average band. With waist 80 and hip 105, the same weight rises to 34.8% and the band goes to High.',
        ],
      },
      comparison: {
        title: 'Navy, skinfolds and scales',
        intro:
          'Three common ways to estimate body fat. None measures fat directly; the equipment and the typical error change.',
        head: ['Method', 'What it measures', 'When it helps', 'Where it fails'],
        rows: [
          [
            'Navy method',
            'Neck, waist and hip with a tape.',
            'Frequent tracking with no costly gear or trained staff.',
            'It depends on the tape and posture; clothes and the person measuring move it.',
          ],
          [
            'Skinfolds (Jackson-Pollock)',
            'Thickness of subcutaneous fat at 3 or 7 sites.',
            'When a trained caliper user wants more detail by area.',
            'Error grows with obesity and technique; it takes practice.',
          ],
          [
            'Bioimpedance',
            'The body resistance to a weak current.',
            'Home scales and comfortable tracking.',
            'Hydration, food and recent exercise all change it.',
          ],
        ],
      },
      faq: {
        title: 'Frequently asked questions',
        items: [
          {
            q: 'Where is the waist measured?',
            a: 'At the navel, with the tape level and not pulled tight, at the end of a normal exhale. It is not the trouser waist or the narrowest point: the Navy method uses the abdominal circumference at that height. Measuring the same spot every time keeps readings comparable.',
          },
          {
            q: 'Why does the hip only count for women?',
            a: 'Because the original Navy method uses two different equations. In men, fat distribution is inferred from waist and neck; in women the hip carries the information the female body stores in glutes and thighs. The calculator ignores the hip when you pick Male.',
          },
          {
            q: 'How accurate is the method?',
            a: 'In the general population the typical error is around 3 to 4 points against a reference measurement, and it grows in very muscular people or in people with a lot of fat. It is useful for trends, not for comparing your number with someone else. For clinical precision, look for DEXA or a professional.',
          },
          {
            q: 'Why is it different from my scale?',
            a: 'Because they use different methods. Bioimpedance estimates from the body resistance and changes with hydration; the Navy method uses tape measurements. Two techniques can differ by several points without either being broken. Pick one and repeat it under the same conditions.',
          },
          {
            q: 'Can I use it if I carry a lot of muscle?',
            a: 'Yes, but read the result with care. A bodybuilder with a thick neck and waist can come out higher than the real fat level, because the formula cannot tell muscle from fat inside the circumference. In that case the trend matters more than the absolute value.',
          },
        ],
      },
      limits: {
        title: 'When it does not apply',
        items: [
          'It does not measure fat: it estimates it from circumferences and misses on very muscular or very high-fat bodies.',
          'A badly placed tape moves the result several points; technique matters as much as the formula.',
          'It is not a clinical assessment and cannot inform decisions about health, pregnancy or illness.',
          'The classification band is a guide, not a medical diagnosis.',
        ],
      },
      cta: 'Open the app',
      back: 'Back to home',
    },
    bodyComp: {
      meta: {
        title: 'Body composition calculator — GymLab',
        description:
          'Work out your waist-to-height and waist-to-hip ratios and their risk band. All you need is height, waist and hip, no scales. Free, no account or connection.',
      },
      label: 'Calculator',
      title: 'Body composition by ratios',
      sub: 'Your waist risk in two ratios: waist-to-height and waist-to-hip, with no account and no connection.',
      form: {
        legend: 'Your measurements',
        sex: 'Sex',
        sexHint: 'The waist-to-hip ratio uses different cut-offs for men and women.',
        sexOptions: {
          male: 'Male',
          female: 'Female',
        },
        height: 'Height',
        heightUnit: 'cm',
        heightHint: 'Height without shoes.',
        waist: 'Waist',
        waistUnit: 'cm',
        waistHint: 'At the navel, at the end of a normal exhale.',
        hip: 'Hip',
        hipUnit: 'cm',
        hipHint: 'At the widest part of the glutes.',
      },
      result: {
        legend: 'Your ratios',
        whtr: 'Waist-to-height',
        whr: 'Waist-to-hip',
        categories: {
          saludable: 'Healthy',
          riesgoAumentado: 'Increased risk',
          riesgoAlto: 'High risk',
          bajo: 'Low risk',
          moderado: 'Moderate risk',
          alto: 'High risk',
        },
        invalid: 'Check the measurements: height, waist and hip must all be greater than zero.',
      },
      definition: {
        title: 'What this page works out',
        body: [
          'The calculator splits abdominal fat risk into two ratios. The first, waist-to-height, divides the waist circumference by height. The second, waist-to-hip, divides waist by hip and describes where fat builds up: more around the trunk or more around the hips and thighs.',
          'Both ratios need a tape and no scales. Waist-to-height works best as a screen in the general population: a value above 0.5 means the waist is more than half the height, and risk rises from 0.6. Waist-to-hip uses different cut-offs for each sex, because the female body stores more fat at the hip.',
          'The page returns the number with two decimals and its band. It does not measure body fat and does not replace a blood test: it is a cheap, repeatable signal to follow over time. If the number moves, it moves slowly; one week changes nothing, three months does.',
        ],
      },
      guide: {
        label: 'Diseases from excess fat',
        text: 'explains why abdominal fat matters more than total weight and which markers are worth watching.',
      },
      formula: {
        title: 'The formula and its variables',
        body: [
          'Waist-to-height is waist / height, both in centimetres. For 180 cm and a 90 cm waist, the result is 0.5. The band is healthy up to 0.5, increased risk up to 0.6 and high risk above 0.6.',
          'Waist-to-hip is waist / hip. For 90 and 100 cm, the result is 0.9. For men the band is low risk below 0.9, moderate up to 1.0 and high from 1.0; for women the cuts drop to 0.8 and 0.9. The calculator rounds both ratios to two decimals.',
        ],
        expression:
          'Waist-to-height = waist / height · Waist-to-hip = waist / hip · WHtR bands: ≤0.5 healthy · ≤0.6 increased risk · >0.6 high risk',
        variables: [
          'waist: around the navel, at the end of a normal exhale.',
          'height: standing height without shoes, in centimetres.',
          'hip: widest part of the glutes, with the tape level.',
          'sex: changes the waist-to-hip cut-offs, not the waist-to-height ones.',
          'Unit check: 180 cm, waist 90 and hip 100 give 0.5 (healthy) and 0.9 (moderate risk for men).',
        ],
      },
      example: {
        title: 'A worked example',
        body: [
          'The example on the page is a man of 180 cm with a 90 cm waist and a 100 cm hip. Waist-to-height is 90 / 180 = 0.5, right at the edge of the healthy band. Waist-to-hip is 90 / 100 = 0.9, which falls in moderate risk for men.',
          'If the waist rises to 110 cm and the hip to 105, waist-to-height goes to 0.61 and waist-to-hip to 1.05: both bands move to high risk. Ten centimetres of waist move the first ratio six hundredths, enough to cross the 0.6 cut.',
          'For a woman of 165 cm, waist 80 and hip 105, waist-to-height is 0.48 (healthy) and waist-to-hip 0.76, which is low risk for women because it stays below 0.8. The same 0.76 in a man would also be low, but the moderate cut sits at 0.9: that is why sex changes how the second ratio reads.',
        ],
      },
      comparison: {
        title: 'Two ratios and the scales',
        intro:
          'Three ways to look at risk without a lab test. None measures fat directly; each answers a different question.',
        head: ['Measure', 'What it answers', 'When it helps', 'Where it fails'],
        rows: [
          [
            'Waist-to-height (WHtR)',
            'Is abdominal fat large for your height?',
            'Quick screening and tracking with a tape, no scales.',
            'It cannot tell muscle from fat inside the circumference.',
          ],
          [
            'Waist-to-hip (WHR)',
            'Where does fat build up, trunk or hip?',
            'To see the distribution pattern and how it changes over time.',
            'It moves with posture and with the spot where the hip is measured.',
          ],
          [
            'Weight and BMI',
            'How heavy are you for your height?',
            'General context and comparison with your own history.',
            'It cannot tell muscle from fat or where the fat sits.',
          ],
        ],
      },
      faq: {
        title: 'Frequently asked questions',
        items: [
          {
            q: 'Why is waist-to-height better than BMI?',
            a: 'Because BMI spreads weight over height without knowing where the fat is. Two people with the same BMI can carry different risk if one stores fat around the abdomen. Waist-to-height looks at that area, which is the one most linked to metabolic risk, and needs only a tape.',
          },
          {
            q: 'Where exactly is the waist measured?',
            a: 'At the navel, with the tape level and not pulled tight, at the end of a normal exhale. The trouser waist does not count. If the abdomen is very prominent the tape may sit slightly angled; keep the same spot and posture so readings stay comparable.',
          },
          {
            q: 'Which ratio matters more?',
            a: 'For a quick screen, waist-to-height. To understand the distribution pattern, waist-to-hip. Together they say more than either alone, but neither is a diagnosis. If one is high and the other normal, the warning sign is the waist.',
          },
          {
            q: 'Do the cut-offs apply to everyone?',
            a: 'They are population cut-offs and may not fit very muscular people, pregnant people or conditions that change fat distribution. In those cases the number is a reference, not a verdict. A professional can read it with more context.',
          },
          {
            q: 'How long before a change shows?',
            a: 'The ratios move slowly. A real loss of one or two kilos of fat may not change the number in two weeks; in three months it usually shows. Always measure under the same conditions and compare trends, not single readings.',
          },
        ],
      },
      limits: {
        title: 'When it does not apply',
        items: [
          'It does not measure body fat: it estimates risk from circumferences and misses on very muscular or swollen bodies.',
          'A badly placed tape or a different exhale changes the result; technique matters.',
          'It is not a substitute for a blood test or a clinical assessment of cardiometabolic risk.',
          'The bands are a guide, not a medical diagnosis.',
        ],
      },
      cta: 'Open the app',
      back: 'Back to home',
    },
    plates: {
      meta: {
        title: 'Plate calculator — GymLab',
        description:
          'Work out which plates go on each side of the bar to reach your target weight. Pick the weight and the bar and the split appears. Free, no account needed.',
      },
      label: 'Calculator',
      title: 'Plate calculator',
      sub: 'Which plates go on each side of the bar to reach your target weight, with no account and no connection.',
      form: {
        legend: 'Your load',
        weight: 'Target weight',
        weightUnit: 'kg',
        weightHint: 'The total with the bar, not the weight per side.',
        bar: 'Bar',
        barUnit: 'kg',
        barHint: 'A standard Olympic bar weighs 20 kg.',
      },
      result: {
        legend: 'Split per side',
        perSide: 'Plates per side',
        total: 'Total weight',
        status: 'Status',
        exact: 'Exact load',
        missingPrefix: 'Short by',
        none: 'No plates',
        unitKg: 'kg',
        invalid: 'The target weight must be equal to or greater than the bar weight.',
      },
      definition: {
        title: 'What this page works out',
        body: [
          'The calculator splits the plates that go on each side of the bar to reach a target weight. It subtracts the bar, divides the rest by two and picks plates from the standard set, largest first: 25, 20, 15, 10, 5, 2.5 and 1.25 kg.',
          'The split matches what the app does when you have not declared an inventory: always take the largest plate that still fits. That is why the result is not every possible plate but the shortest combination with the standard set. For 100 kg with a 20 kg bar, each side carries 25 + 15.',
          'The page also says whether the load is exact. If the target cannot be reached with the standard set — 100.1 kg, for example — it shows the real loaded total and the kilos missing. Knowing that 100 grams are missing stops you from loading the bar wrong and believing it weighs something else.',
        ],
      },
      guide: {
        label: 'Six-week strength plan',
        text: 'explains how to add load session by session without going too light or too heavy.',
      },
      formula: {
        title: 'The formula and its variables',
        body: [
          'The calculation has two steps. First, the weight per side: (target weight − bar weight) / 2. Second, the split: take the largest plate that fits, subtract it and repeat with the rest. For 100 kg and a 20 kg bar, the side is 40; 25 fits and leaves 15; 15 fits and leaves 0.',
          'The calculator rounds the total to half kilos and never goes below 1.25 kg, the smallest plate in the standard set. If the target is more precise, the result stays at the nearest plate below and the status shows how much is missing.',
        ],
        expression:
          'Plates per side = (target weight − bar) / 2 · Take the largest plate that fits and repeat with the rest',
        variables: [
          'target weight: the total with the bar, not the weight of one side.',
          'bar: 20 kg on a standard Olympic bar; some gyms use 15 or 10.',
          'standard set: 25, 20, 15, 10, 5, 2.5 and 1.25 kg.',
          'status: exact when the sum matches; otherwise it shows how much is missing.',
          'Unit check: 100 kg with a 20 kg bar give 25 + 15 per side and a total of 100 kg.',
        ],
      },
      example: {
        title: 'A worked example',
        body: [
          'The example on the page is 100 kg with a 20 kg bar. The side is (100 − 20) / 2 = 40 kg. The largest plate that fits is 25; 15 remains. The next is 15; 0 remains. The split is 25 + 15 per side and the loaded total is exactly 100 kg.',
          'At 102.5 kg the side is 41.25. 25 fits, leaving 16.25; 15 fits, leaving 1.25; 1.25 fits and nothing remains. The load is exact with 25 + 15 + 1.25. At 105 kg the side is 42.5 and the split is 25 + 15 + 2.5.',
          'At 100.1 kg the side is 40.05. 25 fits, leaving 15.05; 15 fits, leaving 0.05, and the set ends there: the loaded total is 100 kg and the status reports 0.1 kg missing. A bar cannot be loaded to a hundred grams with 1.25 kg plates; the page says so instead of rounding in silence.',
        ],
      },
      comparison: {
        title: 'Standard set, inventory and pounds',
        intro:
          'Three real situations when loading a bar. The calculator handles the first and warns about the other two.',
        head: ['Situation', 'What it assumes', 'When it fits', 'Where it fails'],
        rows: [
          [
            'Standard set in kg',
            'You have every plate from 25 down to 1.25 kg.',
            'Commercial gyms and most Olympic bars.',
            'If a plate is missing the split cannot be completed even when the number is right.',
          ],
          [
            'Your own inventory',
            'Only certain pairs of each size exist.',
            'Small rooms, garages or shared equipment.',
            'It needs the inventory declared; the app does that, this page does not.',
          ],
          [
            'Plates in pounds',
            'The weight is in kilos and the set is in kg.',
            'Gyms with metric plates.',
            'With pound plates you must convert; 45 lb is not 20 kg.',
          ],
        ],
      },
      faq: {
        title: 'Frequently asked questions',
        items: [
          {
            q: 'Does the target weight include the bar?',
            a: 'Yes. Enter the total weight you want to lift, not what goes on each side. The calculator subtracts the bar and divides the rest by two. If your gym counts plates only, add the bar before using the page.',
          },
          {
            q: 'How much does the bar weigh?',
            a: 'A standard Olympic bar weighs 20 kg. Women bars and some technique bars weigh 15 kg, and starter bars can be around 10. Check yours: two bars of the same length can weigh different amounts, and a 5 kg error shows in the set.',
          },
          {
            q: 'Why does the split skip the smallest plate?',
            a: 'Because the split always takes the largest plate that fits. At exactly 100 kg the 1.25 is not needed: 25 + 15 already gets there. The small plate appears when the remainder asks for it, as at 102.5 kg, where the side ends at 41.25.',
          },
          {
            q: 'What if my weight cannot be reached?',
            a: 'The page shows the real loaded weight and the kilos missing. For example, 100.1 kg stays at 100 and reports 0.1 kg. It stops you from believing the bar is at a weight it is not; move the target to a multiple of 1.25 per side.',
          },
          {
            q: 'Are the plates counted per side or in total?',
            a: 'The list is per side: that is what you load on each end. The total is the bar plus twice the sum of one side. That is why 25 + 15 per side with a 20 kg bar gives 100 kg, not 60.',
          },
        ],
      },
      limits: {
        title: 'When it does not apply',
        items: [
          'It assumes the standard set in kilos; it does not know which plates your gym has.',
          'It does not convert pounds: with 45 lb plates the split in kilos will not match.',
          'It ignores collars and safety clips.',
          'It does not replace checking the bar: make sure the plates are seated before you lift.',
        ],
      },
      cta: 'Open the app',
      back: 'Back to home',
    },
    converter: {
      meta: {
        title: 'Weight converter — GymLab',
        description:
          'Convert kilos to pounds and pounds to kilos, and round the weight to the nearest plate. Handy for moving a routine from pounds to kilos. Free, no account.',
      },
      label: 'Calculator',
      title: 'Weight converter',
      sub: 'Kilos to pounds and pounds to kilos, with the weight rounded to the nearest plate, with no account and no connection.',
      form: {
        legend: 'Your weight',
        weight: 'Weight',
        weightHint: 'The number you want to convert.',
        unit: 'Unit',
        unitHint: 'Pick the unit of the number you type.',
        unitOptions: {
          kg: 'Kilos (kg)',
          lb: 'Pounds (lb)',
        },
        plate: 'Plate',
        plateUnit: 'kg',
        plateHint: 'The step to round to: 2.5 kg is usual on an Olympic bar.',
        plateOptions: {
          p125: '1.25 kg',
          p25: '2.5 kg',
          p5: '5 kg',
        },
      },
      result: {
        legend: 'Your conversion',
        equivalent: 'Equivalent',
        rounded: 'Rounded to the plate',
        invalid: 'Enter a weight greater than zero.',
      },
      definition: {
        title: 'What this page works out',
        body: [
          'The page converts a weight between kilos and pounds and also rounds it to the multiple of the plate you pick. It helps when a routine comes in pounds and the gym has kilo plates, or the other way round: the exact number says what it is, and the rounding says what you can actually load.',
          'The conversion uses the exact factor of the international pound: 1 lb = 0.45359237 kg. The calculator rounds to one decimal, which is the precision of scales and plates. Plate rounding takes the weight to the nearest multiple of 1.25, 2.5 or 5 kg, depending on your choice.',
          'The two numbers answer different questions. The equivalent is a reference; the rounding is a loading decision. If the equivalent is 20.4 kg and the plate is 2.5, rounding drops it to 20: the bar cannot sit at 20.4 with that set. The page shows both so you do not confuse what it weighs with what you can build.',
        ],
      },
      guide: {
        label: 'How much weight to lift',
        text: 'explains how to pick the load for a set without going too light or too heavy.',
      },
      formula: {
        title: 'The formula and its variables',
        body: [
          'To go from pounds to kilos, multiply by 0.45359237. To go from kilos to pounds, divide by the same factor. The calculator rounds the result to one decimal, so 100 kg is 220.5 lb and 45 lb is 20.4 kg.',
          'Plate rounding always works in kilos: if the weight is in pounds, it is converted first. Then it divides the weight by the chosen step, rounds to the nearest whole number and multiplies back. With a 2.5 kg step, 20.4 becomes 20 and 21.3 becomes 21.25. The result can go up or down from the original: it is the nearest multiple, not the lowest.',
        ],
        expression:
          'kg = lb × 0.45359237 · lb = kg / 0.45359237 · rounded = round(weight / plate) × plate',
        variables: [
          'weight: the number you type, in the unit you choose.',
          'unit: kilos or pounds; it changes the direction of the conversion.',
          'plate: the rounding step, 1.25, 2.5 or 5 kg.',
          'factor: 0.45359237 kg per pound, the exact value of the international pound.',
          'Unit check: 100 kg is 220.5 lb and rounding to 2.5 keeps 100 kg; 45 lb is 20.4 kg and rounding gives 20 kg.',
        ],
      },
      example: {
        title: 'A worked example',
        body: [
          'The example on the page is 100 kg. In pounds, 100 / 0.45359237 = 220.46, which rounds to one decimal as 220.5 lb. Rounding to 2.5 kg keeps the weight at 100 kg, because it is already an exact multiple.',
          'The other way, 45 lb is 45 × 0.45359237 = 20.41 kg, read as 20.4. Rounded to a 2.5 kg plate, 20.4 becomes 20 kg: the nearest multiple below. With a 5 kg plate the same weight stays at 20; with a 1.25 plate it stays at 20.',
          'A case with a bigger gap: 225 lb is 102.06 kg, read as 102.1. Rounded to 2.5 kg it becomes 102.5, because 102.1 is closer to 102.5 than to 100. The gap between the equivalent and the real load is 0.4 kg, and that is exactly what the page wants you to see.',
        ],
      },
      comparison: {
        title: 'Kilos, pounds and plates',
        intro:
          'Three numbers that often get mixed up when changing gyms or routines. Each answers a different question.',
        head: ['Number', 'What it means', 'When it helps', 'Where it fails'],
        rows: [
          [
            'Kilos',
            'The metric unit most plates use.',
            'Gyms with metric plates and scales in kg.',
            'A routine in pounds needs conversion before loading.',
          ],
          [
            'Pounds',
            'The usual unit in US gyms and in many plans.',
            'To read a plan or a record written in pounds.',
            '45 lb is not exactly 20 kg: the gap adds up on heavy sets.',
          ],
          [
            'Plate rounding',
            'The plate multiple nearest the converted weight.',
            'To know what you can build with the plates on hand.',
            'It does not know the real inventory or pound plates.',
          ],
        ],
      },
      faq: {
        title: 'Frequently asked questions',
        items: [
          {
            q: 'How many kilos is a pound?',
            a: 'A pound is 0.45359237 kg. In practice, half a kilo is 1.1 lb and one kilo is 2.2 lb. The calculator uses the exact factor and rounds to one decimal, which is enough to read a scale or a plate.',
          },
          {
            q: 'Why does the result have only one decimal?',
            a: 'Because that is the useful precision in a gym. Plates and scales do not tell hundredths apart, and a number with five decimals gives a false sense of accuracy. If you need more precision for a calculation, multiply by the full factor.',
          },
          {
            q: 'Which plate should I round to?',
            a: '2.5 kg is usual on an Olympic bar with metric plates. 1.25 kg suits fine jumps, and 5 kg suits big loads or dumbbells. Pick the step your gym actually has: rounding to a plate you do not own is useless.',
          },
          {
            q: 'Does the conversion work for pound plates?',
            a: 'The numbers do, the plates do not. A 45 lb plate weighs 20.4 kg, not 20, and a bar loaded with pound plates does not match metric rounding. Convert the total and then check which plates the gym really has.',
          },
          {
            q: 'Does rounding go up or down?',
            a: 'To the nearest multiple, so it can go up or down. 102.1 kg rounded to 2.5 becomes 102.5 (up); 20.4 rounded to 2.5 becomes 20 (down). If you must not exceed a load, use the multiple below.',
          },
        ],
      },
      limits: {
        title: 'When it does not apply',
        items: [
          'It rounds to one decimal: not a laboratory conversion and not for dosing.',
          'It does not know your gym plates or whether they are metric or pounds.',
          'It does not convert other units such as stones.',
          'Plate rounding does not replace checking the bar before you lift.',
        ],
      },
      cta: 'Open the app',
      back: 'Back to home',
    },
  },

  calculators: {
    anchor: 'calculators',
    label: 'Calculators',
    title: 'Work it out before you train',
    sub: 'The same maths the app does, with nothing to install.',
    linkLabel: 'Open calculator',
    items: [
      {
        title: 'One rep max calculator',
        text: 'Your estimated max with Epley and Brzycki.',
      },
      {
        title: 'BMI calculator',
        text: 'Body mass index and the WHO range.',
      },
      {
        title: 'Daily calorie calculator',
        text: 'Maintenance, deficit and surplus with Mifflin-St Jeor.',
      },
      {
        title: 'Water intake calculator',
        text: 'Daily hydration from weight and exercise.',
      },
      {
        title: 'Macro calculator',
        text: 'Calories and a protein, fat and carb split.',
      },
      {
        title: 'Navy body fat calculator',
        text: 'Body fat from waist, neck and hip.',
      },
      {
        title: 'Body composition calculator',
        text: 'Waist-to-height and waist-to-hip ratios.',
      },
      {
        title: 'Plate calculator',
        text: 'Plates per side for a target weight.',
      },
      {
        title: 'Weight converter',
        text: 'Kilos, pounds and plate rounding.',
      },
    ],
  },

  guidesHub: {
    meta: {
      title: 'Training and nutrition guides — GymLab',
      description:
        'The GymLab library: bodybuilding, routines, exercises and nutrition, organised by block and section.',
    },
    label: 'Guides',
    title: 'Every GymLab guide',
    sub: 'Bodybuilding, routines, exercises and nutrition, by block and section.',
    tocLabel: 'Blocks',
    openBlock: 'Open block',
    unitOne: 'guide',
    unitMany: 'guides',
  },

  search: {
    placeholder: 'Search guides, sections and pages…',
    label: 'Search the site',
    explore: 'Explore',
    menuLabel: 'Site menu',
    library: 'Library',
    pages: 'Pages',
    allGuides: 'View all guides',
    guides: 'Guides',
    sections: 'Sections',
    pagesGroup: 'Pages',
    page: 'Page',
    empty: 'No results',
    loading: 'Searching…',
    close: 'Close',
  },

  legalChrome: {
    kicker: 'Legal',
    updated: 'Last updated',
    disclaimer: 'Informational document; it does not constitute legal advice.',
    courtesy:
      'This is a courtesy translation. If there is any discrepancy, the Spanish version prevails.',
  },
};
