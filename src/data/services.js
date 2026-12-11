// Every coaching service gets its own page at /coaching/<slug>.
// Copy is built from what BecauseWeLift already publishes on its site and
// Google Business Profile. No prices are listed because none are published.

export const tiers = [
  {
    slug: 'online-coaching', tier: 'Foundation', kind: 'Online lifestyle coaching',
    pitch: 'Train from anywhere, on your schedule, with a coach in your pocket.',
    includes: ['Personalized workout programming', 'Customized nutrition guidance', 'Weekly accountability check-ins', 'Habit & lifestyle coaching', 'Progress tracking', 'Exercise video demonstrations', 'Unlimited messaging support', 'Monthly program updates', 'BecauseWeLift Coaching App access'],
  },
  {
    slug: 'hybrid-coaching', tier: 'Elevate', kind: 'Hybrid coaching', featured: true,
    pitch: 'Everything in Foundation, plus in-person sessions with Coach Bec.',
    includes: ['Everything in Foundation', 'In-person personal training sessions', 'Exercise technique coaching & form corrections', 'Mobility assessments', 'Strength evaluations', 'Personalized recovery recommendations', 'Accountability between sessions'],
  },
  {
    slug: 'vip-coaching', tier: 'Forge', kind: 'VIP coaching',
    pitch: 'Everything in Elevate, with the highest level of support.',
    includes: ['Everything in Elevate', 'Priority messaging & program updates', 'Weekly accountability calls', 'Personalized recovery planning', 'Nutrition reviews', 'Goal strategy sessions', 'Optional supplement guidance', 'Travel & vacation workout planning'],
  },
]

export const services = [
  {
    slug: 'personal-training', name: 'Personal Training', icon: 'barbell', photo: 'spotting-squat.jpg',
    short: 'One-on-one sessions built around your goals, level and schedule.',
    metaTitle: '1:1 Personal Training in Fredericksburg, VA',
    metaDescription: 'One-on-one personal training with NASM-certified Coach Bec in Fredericksburg and Spotsylvania, VA. Strength, mobility and pain relief, customized to you. Free consultation.',
    lead: 'One-on-one training that is fully customized to your goals and your fitness level, whether you are brand new, coming back after time away, or ready to get serious about strength.',
    body: [
      'Every session is planned around you. Coach Bec builds strength, mobility and pain relief into your training, coaches your form rep by rep, and adjusts the plan as you get stronger.',
      'Sessions run 30 or 60 minutes and are held in-gym at One Body Training or Fitness:1440 Fredericksburg, or in-home where available. New clients can start with a one-hour movement assessment and consultation.',
    ],
    includes: ['30- or 60-minute 1:1 sessions', 'Movement assessment and consultation', 'Form and technique coaching', 'Strength, mobility and pain-relief work', 'Programming that progresses with you', 'Monthly option with 8 in-person sessions'],
    goals: ['Fat loss', 'Lean muscle', 'Strength', 'Mobility', 'Confidence', 'Technique', 'HYROX preparation', 'Overall health'],
    faqs: [
      ['I have never lifted before. Is personal training right for me?', 'Yes. Beginner-friendly programming is one of Coach Bec’s specialties. You will learn every movement step by step, at a pace that fits you.'],
      ['Where do sessions take place?', 'In-gym at One Body Training (near Costco at Spotsylvania Mall) or Fitness:1440 Fredericksburg (near GEICO on Route 17), or in-home where available.'],
      ['How long is a session?', 'Sessions are 30 or 60 minutes. The monthly option includes 8 in-person sessions a month.'],
    ],
  },
  {
    slug: 'online-coaching', name: 'Online Coaching', tier: 'Foundation', icon: 'phone-app', photo: 'bec-hoodie.jpg',
    short: 'Foundation tier: programming, nutrition and weekly check-ins from anywhere.',
    metaTitle: 'Online Fitness Coaching (Foundation)',
    metaDescription: 'Foundation online coaching from BecauseWeLift: personalized workouts, nutrition guidance, weekly check-ins, unlimited messaging and the BecauseWeLift Coaching App. Train from anywhere.',
    lead: 'Foundation Coaching is online lifestyle coaching for people who want a real plan and real accountability without changing their whole life to get it.',
    body: [
      'You get a training program written for you, nutrition guidance that fits how you actually eat, and weekly check-ins that keep you moving forward. Exercise video demos show you exactly how each movement should look.',
      'Everything lives in the BecauseWeLift Coaching App, and you can message Coach Bec any time. Your program is updated every month as you progress.',
    ],
    includes: tiers[0].includes,
    goals: ['Busy professionals', 'Parents', 'Home gym athletes', 'Gym members who need structure', 'Anyone who prefers online coaching'],
    goalsLabel: 'Built for',
    faqs: [
      ['Do I need a gym membership?', 'No. Your program is written around the equipment you have, whether that is a full gym, a home setup or very little.'],
      ['How do check-ins work?', 'You check in weekly so Coach Bec can review your progress, answer questions and adjust your plan. Messaging is unlimited in between.'],
      ['Can I upgrade later?', 'Yes. Many clients start with Foundation and move to Elevate when they want in-person sessions.'],
    ],
  },
  {
    slug: 'hybrid-coaching', name: 'Hybrid Coaching', tier: 'Elevate', icon: 'hybrid', photo: 'rack-coaching.jpg',
    short: 'Elevate tier: online coaching plus in-person training sessions.',
    metaTitle: 'Hybrid In-Person + Online Coaching (Elevate)',
    metaDescription: 'Elevate hybrid coaching: everything in online coaching plus in-person training in Fredericksburg, VA for form, strength progression, mobility and technique.',
    lead: 'Elevate Coaching gives you everything in Foundation, plus in-person sessions focused on form, strength progression, mobility and technique.',
    body: [
      'Online programming keeps you consistent between sessions. In person, Coach Bec corrects your form, evaluates your strength and mobility, and makes sure you are progressing safely.',
      'It is the best of both: the structure of a written program and the feedback of a coach standing next to you.',
    ],
    includes: tiers[1].includes,
    goals: ['People who prefer in-person coaching', 'Beginners learning technique', 'Lifters wanting consistent feedback', 'HYROX athletes'],
    goalsLabel: 'Built for',
    faqs: [
      ['How is Elevate different from Foundation?', 'Elevate adds in-person training sessions, mobility assessments, strength evaluations and hands-on form correction to everything in Foundation.'],
      ['Is Elevate good for HYROX?', 'Yes. HYROX athletes are one of the groups Elevate is built for, and HYROX preparation is part of Coach Bec’s training.'],
    ],
  },
  {
    slug: 'vip-coaching', name: 'VIP Coaching', tier: 'Forge', icon: 'crown', photo: 'bec-and-client-hug.jpg',
    short: 'Forge tier: maximum accountability, priority access and weekly calls.',
    metaTitle: 'VIP Fitness Coaching (Forge)',
    metaDescription: 'Forge VIP coaching from BecauseWeLift: everything in hybrid coaching plus priority messaging, weekly accountability calls, recovery planning, nutrition reviews and goal strategy sessions.',
    lead: 'Forge Coaching is the highest level of support BecauseWeLift offers: everything in Elevate, with priority access and a coach who is fully in your corner.',
    body: [
      'Weekly accountability calls, goal strategy sessions and nutrition reviews keep the big picture clear. Recovery and lifestyle coaching make sure your progress lasts.',
      'Traveling or on vacation? Your workouts are planned for that too, so life never has to knock you off track.',
    ],
    includes: tiers[2].includes,
    goals: ['People who want maximum accountability', 'Busy professionals', 'Athletes', 'Long-term coaching relationships'],
    goalsLabel: 'Built for',
    faqs: [
      ['Who is Forge for?', 'Anyone who wants the most support and accountability, including busy professionals, athletes and clients planning a long-term coaching relationship.'],
      ['Do I get priority access?', 'Yes. Forge includes priority messaging and priority program updates.'],
    ],
  },
  {
    slug: 'nutrition-coaching', name: 'Nutrition Coaching', icon: 'apple', photo: 'bec-with-client.jpg',
    short: 'Calories, macros and meal planning. No crash diets.',
    metaTitle: 'Nutrition Coaching from a NASM Certified Nutrition Coach',
    metaDescription: 'Nutrition coaching with a NASM Certified Nutrition Coach: personalized calories and macros, meal planning, grocery strategies and dining-out tips. No crash diets.',
    lead: 'Nutrition coaching that fits your real life: no crash diets and no unnecessary restrictions, just habits you can actually keep.',
    body: [
      'Coach Bec is a NASM Certified Nutrition Coach. You get personalized calorie and macronutrient guidance, meal planning, and practical strategies for the grocery store and for eating out.',
      'The goal is to fuel your training and your day, and to understand why, so you are never dependent on a plan forever.',
    ],
    includes: ['Personalized calorie recommendations', 'Macronutrient guidance', 'Meal planning', 'Grocery strategies', 'Dining-out tips', 'Healthy habit coaching', 'Ongoing nutrition education'],
    faqs: [
      ['Will I have to cut out foods I love?', 'No. There are no crash diets or unnecessary restrictions. You learn how to fit the foods you enjoy into a plan that works.'],
      ['Is nutrition included in coaching packages?', 'Yes. Every coaching tier includes customized nutrition guidance, and Forge adds regular nutrition reviews.'],
    ],
  },
  {
    slug: 'mobility-stretching', name: 'Mobility & Stretching', icon: 'stretch', photo: 'floor-workout.jpg',
    short: 'Flexibility, neuromuscular stretching and recovery work.',
    metaTitle: 'Mobility, Stretching & Recovery Training',
    metaDescription: 'Mobility, flexibility and neuromuscular stretching with a NASM Stretching & Flexibility Coach in Fredericksburg, VA. Move better, ease aches and recover faster.',
    lead: 'Strength is only half of it. Mobility, flexibility and recovery work help you move better, feel better and keep training for years.',
    body: [
      'Coach Bec is a NASM Stretching & Flexibility Coach and a mobility specialist. Sessions combine stretching, neuromuscular stretching and mobility work to ease everyday aches and improve how you move.',
      'Mobility can be its own focus or built into your strength program, and every coaching tier includes recovery recommendations.',
    ],
    includes: ['Stretching & flexibility training', 'Neuromuscular stretching', 'Mobility assessments', 'Pain-relief focused movement', 'Personalized recovery recommendations'],
    faqs: [
      ['What is neuromuscular stretching?', 'It is a stretching approach that works with how your muscles and nervous system respond, to improve range of motion more effectively than passive stretching alone.'],
      ['Can mobility help with everyday aches?', 'Mobility and strength work together can ease many everyday aches. If you have a medical condition or injury, check with your doctor first.'],
    ],
  },
  {
    slug: 'small-group-training', name: 'Small Group & Partner Training', icon: 'group', photo: 'small-group.jpg',
    short: 'Train with friends, family or coworkers, with individual coaching.',
    metaTitle: 'Small Group & Partner Training in Fredericksburg, VA',
    metaDescription: 'Small group and partner training with BecauseWeLift: train with friends, family, a partner or coworkers while getting individualized coaching. Corporate wellness groups welcome.',
    lead: 'Train with the people you like being around and still get coaching built for you.',
    body: [
      'Small group and partner sessions keep the motivation high and the cost of training shared, while Coach Bec makes sure each person gets cues and progressions that fit them.',
    ],
    includes: ['Individualized coaching inside a group', 'Partner / joint sessions', 'Built-in accountability partners', 'Corporate wellness options'],
    goals: ['Couples', 'Families', 'Friends', 'Corporate wellness groups', 'Athletic teams', 'Accountability partners'],
    goalsLabel: 'Great for',
    faqs: [
      ['Do we need to be at the same level?', 'No. Each person gets individualized coaching, so different fitness levels can train together.'],
    ],
  },
  {
    slug: 'accountability-coaching', name: 'Accountability Coaching', icon: 'check', photo: 'cable-client.jpg',
    short: 'Weekly check-ins, goals and habit tracking that keep you consistent.',
    metaTitle: 'Accountability & Lifestyle Coaching',
    metaDescription: 'Accountability coaching from BecauseWeLift: weekly check-ins, goal setting, habit tracking, progress reviews and lifestyle coaching that keep you consistent.',
    lead: 'Knowing what to do is rarely the problem. Doing it consistently is. Accountability coaching closes that gap.',
    body: [
      'Weekly check-ins, clear goals and simple habit tracking keep you moving, and regular progress reviews show you how far you have come.',
    ],
    includes: ['Weekly check-ins', 'Goal setting', 'Habit tracking', 'Progress reviews', 'Motivation & lifestyle coaching'],
    faqs: [
      ['Is accountability coaching a workout program?', 'It focuses on consistency, habits and goals. Pair it with any training plan, or step up to a coaching tier for full programming.'],
    ],
  },
  {
    slug: 'training-programs', name: 'Digital Training Programs', icon: 'download', photo: 'gym-floor.jpg',
    short: 'Self-paced plans for home or gym, from beginner strength to HYROX.',
    metaTitle: 'Digital Training Programs',
    metaDescription: 'Self-paced, professionally designed training programs from BecauseWeLift: beginner strength, full body, home, gym-based, mobility & flexibility, HYROX and specialized strength.',
    lead: 'Professionally designed programs you can follow at your own pace, at home or in the gym.',
    body: [
      'Digital programs are a great way to train with structure on your own schedule. Pick the focus that fits your goal and follow along.',
    ],
    includes: ['Beginner Strength', 'Full Body', 'Home Workout', 'Gym-Based', 'Mobility & Flexibility', 'HYROX Training', 'Specialized Strength'],
    includesLabel: 'Program categories',
    faqs: [
      ['How do I get a program?', 'Reach out through the free consultation form or message BecauseWeLift, and Coach Bec will point you to the program that fits your goal.'],
    ],
  },
]

export const serviceBySlug = Object.fromEntries(services.map(s => [s.slug, s]))

export const specialties = [
  'Strength & Conditioning', 'Women’s Fitness', 'Stretching & Flexibility', 'Neuromuscular Stretching',
  'Mobility & Recovery', 'Sustainable Weight Loss', 'Beginner-Friendly Programs', 'HYROX Preparation',
]
