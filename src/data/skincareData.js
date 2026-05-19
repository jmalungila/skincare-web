// ============================================
// GlowGuide - Master Data
// All skincare data drawn from the reference images
// ============================================

export const SKIN_TYPES = {
  oily: {
    id: 'oily',
    name: 'Oily',
    color: 'bubblegum',
    emoji: '✨',
    description:
      "Your skin produces extra sebum, leaving a shiny T-zone and enlarged pores. Good news: oily skin tends to age more slowly and stay naturally hydrated.",
    characteristics: [
      'Shiny forehead, nose, and chin by midday',
      'Visible or enlarged pores',
      'Occasional blackheads and whiteheads',
      'Makeup tends to slide off',
    ],
    ingredients: ['Salicylic Acid', 'Niacinamide', 'Mandelic Acid'],
    routine: [
      'Gel or foam cleanser (AM + PM)',
      'BHA exfoliating toner 2–3x per week',
      'Niacinamide serum',
      'Lightweight gel moisturizer',
      'Mineral SPF 30+ every morning',
    ],
    avoid: ['Heavy oils and balms', 'Over-washing (it triggers more oil)', 'Alcohol-heavy toners'],
  },
  dry: {
    id: 'dry',
    name: 'Dry',
    color: 'marigold',
    emoji: '🌼',
    description:
      "Your skin lacks oil and feels tight, especially after cleansing. It needs gentle, hydrating products and a strong barrier.",
    characteristics: [
      'Feels tight after washing',
      'Visible flaking or rough patches',
      'Fine lines appear more easily',
      'Rarely breaks out',
    ],
    ingredients: ['Hyaluronic Acid', 'Ceramides', 'Lactic Acid'],
    routine: [
      'Cream or oil cleanser (PM); rinse with water only in AM',
      'Hydrating toner or essence',
      'Hyaluronic acid serum on damp skin',
      'Rich ceramide moisturizer',
      'Hydrating SPF 30+',
    ],
    avoid: ['Hot water washes', 'Harsh foaming cleansers', 'Daily strong acids'],
  },
  normal: {
    id: 'normal',
    name: 'Normal',
    color: 'lagoon',
    emoji: '🌿',
    description:
      "Your skin is balanced — not too oily, not too dry. Focus on maintenance, sun protection, and treating specific concerns.",
    characteristics: [
      'Smooth, even texture',
      'Pores barely visible',
      'Rare breakouts',
      'Comfortable, not tight',
    ],
    ingredients: ['Vitamin C', 'Glycolic Acid', 'Retinol'],
    routine: [
      'Gentle gel cleanser AM + PM',
      'Vitamin C serum in the morning',
      'Retinol 2–3 nights per week',
      'Lightweight moisturizer',
      'SPF 30+ every morning',
    ],
    avoid: ['Skipping SPF', 'Layering too many actives at once'],
  },
  combination: {
    id: 'combination',
    name: 'Combination',
    color: 'malachite',
    emoji: '💎',
    description:
      "You have an oily T-zone (forehead, nose, chin) with normal-to-dry cheeks. The goal: balance both zones without overcorrecting either.",
    characteristics: [
      'Oily T-zone, drier cheeks',
      'Pores visible on the nose',
      'Occasional breakouts in oilier areas',
      'Cheeks can feel tight',
    ],
    ingredients: ['Mandelic Acid', 'Niacinamide', 'Glycolic Acid'],
    routine: [
      'Gel cleanser AM + PM',
      'Niacinamide serum across the whole face',
      'Mandelic acid 2x per week on T-zone',
      'Gel-cream moisturizer (heavier on cheeks if needed)',
      'SPF 30+ daily',
    ],
    avoid: ['Using only one product on the whole face if zones differ a lot', 'Stripping the dry areas'],
  },
  acne_prone: {
    id: 'acne_prone',
    name: 'Acne-Prone',
    color: 'marigold',
    emoji: '🌸',
    description:
      "Your skin breaks out regularly — pimples, blackheads, or cystic spots. Consistency matters more than aggression with this skin type.",
    characteristics: [
      'Frequent pimples or cystic spots',
      'Clogged pores, blackheads, whiteheads',
      'Post-acne marks or scars',
      'Can be oily, dry, or in between',
    ],
    ingredients: ['Salicylic Acid', 'Retinol', 'Niacinamide'],
    routine: [
      'Gentle gel or foam cleanser AM + PM',
      'BHA (salicylic acid) toner or serum',
      'Niacinamide serum',
      'Oil-free moisturizer',
      'Mineral SPF 30+ (non-comedogenic)',
      'Spot treatment with benzoyl peroxide PM',
    ],
    avoid: ['Picking or popping', 'Heavy occlusives in the daytime', 'Mixing too many actives'],
  },
  aging: {
    id: 'aging',
    name: 'Mature / Aging',
    color: 'lagoon',
    emoji: '🌷',
    description:
      "Your concerns include fine lines, loss of firmness, or uneven texture. Focus on collagen support, antioxidants, and gentle exfoliation.",
    characteristics: [
      'Fine lines and wrinkles',
      'Loss of firmness',
      'Uneven tone or dark spots',
      'Drier than it used to be',
    ],
    ingredients: ['Peptides', 'Retinol', 'Vitamin C'],
    routine: [
      'Cream cleanser PM',
      'Vitamin C serum AM',
      'Peptide serum AM or PM',
      'Retinol every other night (start slow)',
      'Rich ceramide moisturizer',
      'SPF 50 daily — non-negotiable',
    ],
    avoid: ['Skipping sunscreen', 'Using retinol every single night when starting'],
  },
}

// ============================================
// PRODUCT RECOMMENDATIONS
// Two tiers: budget (drugstore) + luxury (high-end)
// All real, widely available products
// ============================================
export const PRODUCTS = {
  oily: {
    budget: [
      { name: 'CeraVe Foaming Facial Cleanser', step: 'Cleanser', price: '~$15', link: 'https://www.cerave.com/skincare/cleansers/foaming-facial-cleanser' },
      { name: 'The Ordinary Niacinamide 10% + Zinc 1%', step: 'Serum', price: '~$7', link: 'https://theordinary.com' },
      { name: "Paula's Choice Skin Perfecting 2% BHA Liquid (mini)", step: 'Exfoliant', price: '~$13', link: 'https://www.paulaschoice.com' },
      { name: 'Neutrogena Hydro Boost Gel Cream', step: 'Moisturizer', price: '~$20', link: 'https://www.neutrogena.com' },
      { name: 'La Roche-Posay Anthelios Mineral SPF 50', step: 'Sunscreen', price: '~$20', link: 'https://www.laroche-posay.us' },
    ],
    luxury: [
      { name: 'Tatcha The Deep Cleanse', step: 'Cleanser', price: '~$40', link: 'https://www.tatcha.com' },
      { name: 'SkinCeuticals Blemish + Age Defense', step: 'Serum', price: '~$108', link: 'https://www.skinceuticals.com' },
      { name: 'Drunk Elephant T.L.C. Framboos Glycolic Night Serum', step: 'Exfoliant', price: '~$92', link: 'https://www.drunkelephant.com' },
      { name: 'Augustinus Bader The Light Cream', step: 'Moisturizer', price: '~$190', link: 'https://augustinusbader.com' },
      { name: 'EltaMD UV Clear SPF 46', step: 'Sunscreen', price: '~$41', link: 'https://eltamd.com' },
    ],
  },
  dry: {
    budget: [
      { name: 'CeraVe Hydrating Cleanser', step: 'Cleanser', price: '~$16', link: 'https://www.cerave.com' },
      { name: 'The Ordinary Hyaluronic Acid 2% + B5', step: 'Serum', price: '~$9', link: 'https://theordinary.com' },
      { name: 'CeraVe Moisturizing Cream', step: 'Moisturizer', price: '~$19', link: 'https://www.cerave.com' },
      { name: 'Vanicream Facial Moisturizer', step: 'Moisturizer', price: '~$13', link: 'https://www.vanicream.com' },
      { name: 'La Roche-Posay Anthelios Melt-in Milk SPF 60', step: 'Sunscreen', price: '~$36', link: 'https://www.laroche-posay.us' },
    ],
    luxury: [
      { name: 'Tatcha The Rice Wash', step: 'Cleanser', price: '~$38', link: 'https://www.tatcha.com' },
      { name: 'SkinCeuticals H.A. Intensifier', step: 'Serum', price: '~$108', link: 'https://www.skinceuticals.com' },
      { name: 'La Mer Crème de la Mer', step: 'Moisturizer', price: '~$200', link: 'https://www.cremedelamer.com' },
      { name: 'Drunk Elephant Lala Retro Whipped Cream', step: 'Moisturizer', price: '~$60', link: 'https://www.drunkelephant.com' },
      { name: 'Supergoop! Glowscreen SPF 40', step: 'Sunscreen', price: '~$38', link: 'https://supergoop.com' },
    ],
  },
  normal: {
    budget: [
      { name: 'CeraVe Hydrating Cleanser', step: 'Cleanser', price: '~$16', link: 'https://www.cerave.com' },
      { name: 'The Ordinary Ascorbyl Glucoside Solution 12%', step: 'Vitamin C Serum', price: '~$13', link: 'https://theordinary.com' },
      { name: 'The Ordinary Granactive Retinoid 2% Emulsion', step: 'Retinol', price: '~$13', link: 'https://theordinary.com' },
      { name: 'CeraVe AM Facial Moisturizing Lotion SPF 30', step: 'Moisturizer + SPF', price: '~$17', link: 'https://www.cerave.com' },
    ],
    luxury: [
      { name: 'Tata Harper Regenerating Cleanser', step: 'Cleanser', price: '~$92', link: 'https://www.tataharperskincare.com' },
      { name: 'SkinCeuticals C E Ferulic', step: 'Vitamin C Serum', price: '~$182', link: 'https://www.skinceuticals.com' },
      { name: 'Sunday Riley A+ High-Dose Retinoid Serum', step: 'Retinol', price: '~$85', link: 'https://sundayriley.com' },
      { name: 'Augustinus Bader The Rich Cream', step: 'Moisturizer', price: '~$285', link: 'https://augustinusbader.com' },
    ],
  },
  combination: {
    budget: [
      { name: 'CeraVe Foaming Facial Cleanser', step: 'Cleanser', price: '~$15', link: 'https://www.cerave.com' },
      { name: 'The Ordinary Niacinamide 10% + Zinc 1%', step: 'Serum', price: '~$7', link: 'https://theordinary.com' },
      { name: 'The Ordinary Mandelic Acid 10% + HA', step: 'Exfoliant', price: '~$9', link: 'https://theordinary.com' },
      { name: 'Neutrogena Hydro Boost Gel Cream', step: 'Moisturizer', price: '~$20', link: 'https://www.neutrogena.com' },
      { name: 'La Roche-Posay Anthelios SPF 50', step: 'Sunscreen', price: '~$20', link: 'https://www.laroche-posay.us' },
    ],
    luxury: [
      { name: 'Tatcha The Deep Cleanse', step: 'Cleanser', price: '~$40', link: 'https://www.tatcha.com' },
      { name: 'SkinCeuticals Discoloration Defense', step: 'Serum', price: '~$108', link: 'https://www.skinceuticals.com' },
      { name: 'Drunk Elephant Protini Polypeptide Cream', step: 'Moisturizer', price: '~$72', link: 'https://www.drunkelephant.com' },
      { name: 'EltaMD UV Clear SPF 46', step: 'Sunscreen', price: '~$41', link: 'https://eltamd.com' },
    ],
  },
  acne_prone: {
    budget: [
      { name: 'CeraVe Acne Foaming Cream Cleanser', step: 'Cleanser', price: '~$16', link: 'https://www.cerave.com' },
      { name: "Paula's Choice 2% BHA Liquid Exfoliant", step: 'Exfoliant', price: '~$35', link: 'https://www.paulaschoice.com' },
      { name: 'The Ordinary Niacinamide 10% + Zinc 1%', step: 'Serum', price: '~$7', link: 'https://theordinary.com' },
      { name: 'CeraVe PM Facial Moisturizing Lotion', step: 'Moisturizer', price: '~$17', link: 'https://www.cerave.com' },
      { name: 'Differin Adapalene Gel 0.1%', step: 'Spot/Retinoid', price: '~$15', link: 'https://www.differin.com' },
    ],
    luxury: [
      { name: 'iS Clinical Cleansing Complex', step: 'Cleanser', price: '~$48', link: 'https://www.isclinical.com' },
      { name: 'SkinCeuticals Blemish + Age Defense', step: 'Serum', price: '~$108', link: 'https://www.skinceuticals.com' },
      { name: 'Sunday Riley U.F.O. Ultra-Clarifying Face Oil', step: 'Treatment', price: '~$45', link: 'https://sundayriley.com' },
      { name: 'Murad Rapid Relief Acne Spot Treatment', step: 'Spot', price: '~$22', link: 'https://www.murad.com' },
      { name: 'EltaMD UV Clear SPF 46', step: 'Sunscreen', price: '~$41', link: 'https://eltamd.com' },
    ],
  },
  aging: {
    budget: [
      { name: 'CeraVe Hydrating Cream-to-Foam Cleanser', step: 'Cleanser', price: '~$16', link: 'https://www.cerave.com' },
      { name: 'The Ordinary "Buffet" Multi-Peptide Serum', step: 'Peptides', price: '~$15', link: 'https://theordinary.com' },
      { name: 'Olay Regenerist Retinol 24 Night Moisturizer', step: 'Retinol Moisturizer', price: '~$30', link: 'https://www.olay.com' },
      { name: 'CeraVe Skin Renewing Vitamin C Serum', step: 'Vitamin C', price: '~$22', link: 'https://www.cerave.com' },
      { name: 'La Roche-Posay Anthelios Melt-in Milk SPF 60', step: 'Sunscreen', price: '~$36', link: 'https://www.laroche-posay.us' },
    ],
    luxury: [
      { name: 'Tata Harper Regenerating Cleanser', step: 'Cleanser', price: '~$92', link: 'https://www.tataharperskincare.com' },
      { name: 'Drunk Elephant Protini Polypeptide Cream', step: 'Peptides', price: '~$72', link: 'https://www.drunkelephant.com' },
      { name: 'SkinCeuticals C E Ferulic', step: 'Vitamin C', price: '~$182', link: 'https://www.skinceuticals.com' },
      { name: 'Sunday Riley A+ High-Dose Retinoid', step: 'Retinol', price: '~$85', link: 'https://sundayriley.com' },
      { name: 'Augustinus Bader The Rich Cream', step: 'Moisturizer', price: '~$285', link: 'https://augustinusbader.com' },
    ],
  },
}

// ============================================
// THE QUIZ — 7 questions, weighted scoring
// ============================================
export const QUIZ_QUESTIONS = [
  {
    id: 1,
    question: 'How does your skin feel a few hours after cleansing?',
    options: [
      { text: 'Tight, dry, maybe a little flaky', weights: { dry: 3, aging: 1 } },
      { text: 'Shiny all over, especially T-zone', weights: { oily: 3, acne_prone: 1 } },
      { text: 'Oily on the forehead and nose, normal on cheeks', weights: { combination: 3 } },
      { text: 'Balanced and comfortable', weights: { normal: 3 } },
    ],
  },
  {
    id: 2,
    question: 'How often do you break out?',
    options: [
      { text: 'Almost constantly — pimples, blackheads, or cystic spots', weights: { acne_prone: 3, oily: 1 } },
      { text: 'Pretty often, mostly in my oilier areas', weights: { oily: 2, combination: 2 } },
      { text: 'Occasionally around my period or stress', weights: { normal: 1, combination: 1, oily: 1 } },
      { text: 'Almost never', weights: { dry: 2, normal: 2, aging: 1 } },
    ],
  },
  {
    id: 3,
    question: 'How visible are your pores?',
    options: [
      { text: 'Very visible across most of my face', weights: { oily: 3 } },
      { text: 'Visible on the nose and forehead only', weights: { combination: 3, oily: 1 } },
      { text: 'Slightly visible up close', weights: { normal: 2 } },
      { text: 'Barely visible at all', weights: { dry: 2, aging: 1 } },
    ],
  },
  {
    id: 4,
    question: 'How does your skin react to new products?',
    options: [
      { text: 'Stings, turns red, or flakes easily', weights: { dry: 2, aging: 1 } },
      { text: 'Breaks out almost every time', weights: { acne_prone: 3 } },
      { text: 'Usually fine, sometimes a small reaction', weights: { combination: 1, normal: 1 } },
      { text: 'Almost never reacts', weights: { normal: 2 } },
    ],
  },
  {
    id: 5,
    question: 'When you look in the mirror, what bothers you most?',
    options: [
      { text: 'Fine lines, loss of firmness, dullness', weights: { aging: 3 } },
      { text: 'Active acne or dark marks from old breakouts', weights: { acne_prone: 3 } },
      { text: 'Shine and big pores', weights: { oily: 3 } },
      { text: 'Tightness, flaking, or rough patches', weights: { dry: 3 } },
      { text: 'Honestly nothing major — just maintenance', weights: { normal: 3 } },
    ],
  },
  {
    id: 6,
    question: 'How does makeup wear on your skin?',
    options: [
      { text: 'Slides off after a few hours', weights: { oily: 3, combination: 1 } },
      { text: 'Clings to dry patches', weights: { dry: 3 } },
      { text: 'Settles into fine lines', weights: { aging: 3 } },
      { text: 'Wears evenly all day', weights: { normal: 2 } },
      { text: "I don't wear makeup", weights: {} },
    ],
  },
  {
    id: 7,
    question: 'How old are you?',
    options: [
      { text: 'Under 20', weights: { acne_prone: 1, oily: 1 } },
      { text: '20–29', weights: { normal: 1, combination: 1 } },
      { text: '30–39', weights: { normal: 1, aging: 1 } },
      { text: '40+', weights: { aging: 3, dry: 1 } },
    ],
  },
]

// ============================================
// INGREDIENT GUIDE - from images 2, 13, 18
// ============================================
export const INGREDIENTS = [
  { name: 'AHA (Glycolic, Lactic, Mandelic)', helps: ['Dehydration', 'Sun damage', 'Dull skin', 'Dead skin'], when: 'PM only' },
  { name: 'BHA (Salicylic Acid)', helps: ['Whiteheads', 'Uneven tone', 'Blackheads', 'Rough skin'], when: 'PM only' },
  { name: 'Retinol', helps: ['Signs of aging', 'Acne', 'Uneven tone', 'Texture'], when: 'PM only' },
  { name: 'Vitamin C', helps: ['Dull skin', 'Fine lines', 'Sun damage', 'Uneven tone'], when: 'AM' },
  { name: 'Benzoyl Peroxide', helps: ['Papules & pustules', 'Inflammation', 'Inflammatory acne'], when: 'PM only' },
  { name: 'Hyaluronic Acid', helps: ['Dryness', 'Dehydration', 'Plumping fine lines'], when: 'AM + PM' },
  { name: 'Niacinamide', helps: ['Oil control', 'Redness', 'Pores', 'Hyperpigmentation'], when: 'AM + PM' },
  { name: 'Ceramides', helps: ['Barrier repair', 'Dryness', 'Sensitive skin'], when: 'AM + PM' },
  { name: 'Peptides', helps: ['Firmness', 'Fine lines', 'Repair'], when: 'AM + PM' },
  { name: 'Azelaic Acid', helps: ['Redness', 'Pimples', 'Dark marks'], when: 'AM + PM' },
]

// ============================================
// ROUTINE STEPS - from images 7, 14, 20
// ============================================
export const ROUTINE_STEPS = [
  { step: '01', name: 'Cleanser', purpose: 'Removes dirt, oil, sunscreen, and impurities. Massage in for 60 seconds.', time: 'AM + PM' },
  { step: '02', name: 'Toner / Essence', purpose: 'Balances skin pH and preps it to absorb the next products.', time: 'AM + PM' },
  { step: '03', name: 'Exfoliant (AHA/BHA)', purpose: 'Removes dead skin cells and unclogs pores. 1–3x per week.', time: 'PM only' },
  { step: '04', name: 'Serum', purpose: 'Targets specific concerns: acne, pigmentation, hydration.', time: 'AM + PM' },
  { step: '05', name: 'Eye Cream', purpose: 'Apply gently with your ring finger — never rub.', time: 'AM + PM' },
  { step: '06', name: 'Moisturizer', purpose: 'Locks in hydration and repairs your skin barrier.', time: 'AM + PM' },
  { step: '07', name: 'Sunscreen', purpose: 'SPF 30+. Non-negotiable. Reapply every 2 hours outdoors.', time: 'AM only' },
]

// ============================================
// BREAKOUT MAP - from image 17
// ============================================
export const BREAKOUT_ZONES = [
  {
    zone: 'Forehead',
    causes: 'Hair products, oily scalp, stress, lack of sleep',
    tip: 'Wash your face after using styling products. Try cleansing your hairline thoroughly.',
  },
  {
    zone: 'Between Brows',
    causes: 'Liver stress, food sensitivities, alcohol, late nights',
    tip: 'Hydrate more, cut back on heavy late dinners, and check whether dairy is a trigger.',
  },
  {
    zone: 'Cheeks',
    causes: 'Dirty phone, pillowcase, makeup brushes, touching your face',
    tip: 'Wipe your phone daily, swap pillowcases 2x a week, and clean brushes weekly.',
  },
  {
    zone: 'Nose',
    causes: 'Clogged pores, oil buildup, poor circulation',
    tip: 'Use a BHA toner 2–3x per week. Avoid heavy oils on the T-zone.',
  },
  {
    zone: 'Around Mouth & Chin',
    causes: 'Hormones, period cycle, greasy/spicy food, fluoride toothpaste',
    tip: 'Track flare-ups with your cycle. Try a different toothpaste for a month.',
  },
  {
    zone: 'Jawline',
    causes: 'Hormonal imbalance, stress, dairy',
    tip: 'See a derm if persistent. Cut down on dairy for 30 days as a test.',
  },
]

// ============================================
// GLOW HABITS - from image 16
// ============================================
export const GLOW_HABITS = [
  { habit: 'Double cleanse at night', why: 'Oil-based cleanser first to break down SPF and makeup, then a gentle water-based cleanser.' },
  { habit: 'SPF every single day', why: 'Even indoors and on cloudy days. UV damage is the #1 cause of premature aging.' },
  { habit: 'Pat, never rub', why: 'Rubbing tugs on skin and over time contributes to fine lines and irritation.' },
  { habit: 'Drink water all day', why: 'Hydration starts internally. Aim for 6–8 glasses to keep skin plump.' },
  { habit: 'Silk pillowcase', why: 'Less friction means fewer creases and less hair breakage. Wash weekly.' },
  { habit: 'Cold rinse to finish', why: 'Helps depuff and tighten pores after your nighttime cleanse.' },
  { habit: 'Weekly mask', why: 'Hydrating mask if dry, clay mask if oily — once a week is plenty.' },
  { habit: 'Skin first, makeup second', why: 'Healthy bare skin needs less coverage. Treat the cause, not the symptom.' },
  { habit: 'Sleep 7+ hours', why: 'Your skin literally repairs itself overnight. No serum replaces sleep.' },
]
