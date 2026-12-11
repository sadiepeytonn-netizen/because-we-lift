// Photos from the current becausewelift.com. scripts/fetch-images.mjs copies
// them into /public/images at build time so the new site hosts its own files.
const CDN = 'https://images.squarespace-cdn.com/content/v1/69f3823a8849c6580143dc8b/'

export const photoSources = {
  'gym-bw.jpg': '1777663046476-8MO2W3YWQ2G4PU5BC5CS/unsplash-image-U2q73PfHFpM.jpg',
  'rack-coaching.jpg': 'ffb559ff-e517-4cce-9847-502d17fa9a87/IMG_2708.jpeg',
  'coach-bec-certified.jpg': '2fc6994d-3392-40ea-ac63-27244db30190/photo-output.jpeg',
  'spotting-squat.jpg': '49298923-80aa-4957-93a4-023d14bb412f/IMG_3346.jpeg',
  'gym-floor.jpg': '510d7bfe-6994-4295-a88e-f147dd027920/IMG_2320.jpeg',
  'step-ups.jpg': '93462a1a-45aa-4971-b082-1b58d6258e2b/IMG_2707.jpeg',
  'bec-with-client.jpg': 'd6191842-650f-4d9a-8bea-231aa22f5951/IMG_2277.jpeg',
  'machine-coaching.jpg': 'a118c83a-5d3a-4991-a3d1-ccadc45c9bbe/IMG_2462.jpeg',
  'bec-and-client-hug.jpg': '96460977-c921-4aa2-9d9a-d80f7c793f3e/IMG_2221.jpeg',
  'bec-hoodie.jpg': '097b94ea-4418-4700-9663-6e27337175a0/xtra_20260511_164914_20260511164914_1778532820495_photo.jpeg',
  'pulldown.jpg': 'dab7f750-fa4b-42ac-8ccc-a99ae589e630/IMG_3379.jpeg',
  'cable-row.jpg': 'bf279998-56c2-4dd2-a984-ee3e43d7881c/IMG_3380.jpeg',
  'floor-workout.jpg': '683b0e56-a603-47f7-8dc7-78f83b149d67/IMG_3348.jpeg',
  'cable-client.jpg': 'b4335624-ef0e-4454-b658-6d5e2ac84e7d/IMG_3347.jpeg',
  'small-group.jpg': '2725c00b-50ef-49a8-8bab-29b239a670e0/6AC6D422-2458-4A44-BA01-82240508C5E5.jpeg',
  'hoodie-back.jpg': '46b48739-83b0-406d-87fe-34c038768650/IMG_2819.jpeg',
  'hoodie-duo.jpg': 'b9422074-4f1d-4bc9-92ca-737f4d7dd362/IMG_3209.jpeg',
  'nasm-nutrition.png': '7eb1c04b-4574-48b3-85d5-662c06ce67e4/Attachment-1.png',
  'nasm-womens.png': '6a953183-e2bd-4d05-80a5-5c0219ea71bd/Attachment-1.png',
  'nasm-stretching.png': '7ba60e3c-d96c-40ff-ace8-76213cd20996/Attachment-1.png',
  'nasm-cpt.png': 'fb59e5f3-c555-42f0-ac3e-a1354cbbd75e/Attachment-1.png',
}
export const photoUrl = (file, width = 1500) => `${CDN}${photoSources[file]}?format=${width}w`
export const img = file => `/images/${file}`

export const credentials = [
  { file: 'nasm-cpt.png', name: 'NASM Certified Personal Trainer' },
  { file: 'nasm-nutrition.png', name: 'NASM Certified Nutrition Coach' },
  { file: 'nasm-womens.png', name: 'NASM Women’s Fitness Specialist' },
  { file: 'nasm-stretching.png', name: 'NASM Stretching & Flexibility Coach' },
]

export const gallery = [
  ['spotting-squat.jpg', 'Coach Bec spotting a client on the squat rack'],
  ['bec-and-client-hug.jpg', 'Coach Bec with a client after a session'],
  ['pulldown.jpg', 'Lat pulldown coaching'],
  ['step-ups.jpg', 'Step-up coaching at the rack'],
  ['small-group.jpg', 'Small group training session'],
  ['floor-workout.jpg', 'Floor workout'],
  ['machine-coaching.jpg', 'Form coaching on a machine'],
  ['hoodie-duo.jpg', 'BecauseWeLift hoodies'],
]
