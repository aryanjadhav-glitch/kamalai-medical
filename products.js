/**
 * Kamalai Medical — Store Configuration & 48-Item Pharmacy Catalog
 * -----------------------------------------------------------------
 * Edit store details, UPI ID, delivery thresholds, prices, or stock here.
 */

window.KAMALAI_CONFIG = {
  storeName: "Kamalai Medical",
  phoneDisplay: "+91 83083 36602",
  phoneTel: "tel:+918308336602",
  whatsappNumber: "918308336602",
  upiId: "8308336602@ybl",
  upiPayeeName: "Kamalai Medical",
  address: "In front of Panachi Taki, R K Colony Rd, Tilekar Nagar, Yewale Wadi, Katraj, Pune, Maharashtra 411048",
  deliveryZone: "Tilekar Nagar, Kondhwa Budruk & nearby areas",
  mapsDirectionsUrl: "https://www.google.com/maps/dir/?api=1&destination=CVVH%2BRCV%2C%20R%20K%20Colony%20Rd%2C%20Yewale%20Wadi%2C%20Katraj%2C%20Pune%2C%20Maharashtra%20411048",
  mapsEmbedUrl: "https://maps.google.com/maps?q=CVVH%2BRCV%2C%20R%20K%20Colony%20Rd%2C%20Yewale%20Wadi%2C%20Katraj%2C%20Pune%2C%20Maharashtra%20411048&t=&z=17&ie=UTF8&iwloc=&output=embed",
  hoursText: "Open Daily, 11:00 AM – 11:00 PM",
  openHour: 11,
  closeHour: 23,
  freeDeliveryThreshold: 149,
  standardDeliveryFee: 20
};

window.KAMALAI_CATEGORIES = [
  "All",
  "Fever/Pain/Cold",
  "Acidity/Stomach",
  "Vitamins/Supplements",
  "Diabetes/BP/Devices",
  "First Aid",
  "Skin/Baby/Personal Care"
];

window.KAMALAI_PRODUCTS = [
  // =========================================================================
  // 1. Fever/Pain/Cold (10 items)
  // =========================================================================
  {
    id: "dolo-650",
    name: "Dolo 650mg Tablet",
    brand: "Micro Labs",
    packSize: "Strip of 15 Tablets",
    category: "Fever/Pain/Cold",
    price: 30,
    mrp: 35,
    rxRequired: false,
    image: "images/dolo-650.jpg",
    description: "Trusted paracetamol 650mg formulation for fast relief from fever, headache, toothache, and body pain.",
    inStock: true
  },
  {
    id: "crocin-advance",
    name: "Crocin Advance 500mg Tablet",
    brand: "Haleon (GSK)",
    packSize: "Strip of 20 Tablets",
    category: "Fever/Pain/Cold",
    price: 20,
    mrp: 24,
    rxRequired: false,
    image: "images/crocin-advance.jpg",
    description: "Optizorb paracetamol 500mg tablets engineered for faster absorption and quick fever and mild pain relief.",
    inStock: true
  },
  {
    id: "combiflam",
    name: "Combiflam Tablet",
    brand: "Sanofi",
    packSize: "Strip of 20 Tablets",
    category: "Fever/Pain/Cold",
    price: 42,
    mrp: 48,
    rxRequired: false,
    image: "images/combiflam.jpg",
    description: "Dual-action Ibuprofen 400mg + Paracetamol 325mg tablet for joint pain, muscle ache, dental pain, and fever.",
    inStock: true
  },
  {
    id: "saridon",
    name: "Saridon Headache Relief Tablet",
    brand: "Bayer",
    packSize: "Strip of 10 Tablets",
    category: "Fever/Pain/Cold",
    price: 42,
    mrp: 46,
    rxRequired: false,
    image: "images/saridon.jpg",
    description: "Fast-acting headache and migraine relief tablet formulated to ease tension headaches within 30 minutes.",
    inStock: true
  },
  {
    id: "vicks-vaporub",
    name: "Vicks VapoRub Cold & Cough Balm",
    brand: "Procter & Gamble",
    packSize: "50ml Jar",
    category: "Fever/Pain/Cold",
    price: 155,
    mrp: 175,
    rxRequired: false,
    image: "images/vicks-vaporub.jpg",
    description: "Menthol, camphor, and eucalyptus soothing rub for nasal congestion, cough, and throat relief.",
    inStock: true
  },
  {
    id: "otrivin-nasal",
    name: "Otrivin Oxy Fast Relief Nasal Spray",
    brand: "Haleon",
    packSize: "10ml Nasal Spray Bottle",
    category: "Fever/Pain/Cold",
    price: 92,
    mrp: 105,
    rxRequired: false,
    image: "images/otrivin-nasal.jpg",
    description: "Rapid nasal decongestant spray that clears blocked nose in minutes and provides up to 12 hours of breathing comfort.",
    inStock: true
  },
  {
    id: "strepsils-lozenges",
    name: "Strepsils Honey & Lemon Lozenges",
    brand: "Reckitt",
    packSize: "Pack of 24 Lozenges",
    category: "Fever/Pain/Cold",
    price: 112,
    mrp: 128,
    rxRequired: false,
    image: "images/strepsils-lozenges.jpg",
    description: "Antibacterial throat lozenges that soothe sore, scratchy throats and help fight throat infections.",
    inStock: true
  },
  {
    id: "benadryl-syrup",
    name: "Benadryl Cough Formula Syrup",
    brand: "Kenvue (J&J)",
    packSize: "150ml Bottle",
    category: "Fever/Pain/Cold",
    price: 128,
    mrp: 145,
    rxRequired: false,
    image: "images/benadryl-syrup.jpg",
    description: "Effective cough syrup for wet and dry cough, throat irritation, and seasonal allergic symptoms.",
    inStock: true
  },
  {
    id: "volini-spray",
    name: "Volini Pain Relief Spray",
    brand: "Sun Pharma",
    packSize: "60g Spray Can",
    category: "Fever/Pain/Cold",
    price: 185,
    mrp: 210,
    rxRequired: false,
    image: "images/volini-spray.jpg",
    description: "360-degree pain relief spray for backache, knee pain, sprains, and sports muscle stiffness.",
    inStock: true
  },
  {
    id: "moov-cream",
    name: "Moov Strong Pain Relief Cream",
    brand: "Reckitt",
    packSize: "50g Tube",
    category: "Fever/Pain/Cold",
    price: 168,
    mrp: 192,
    rxRequired: false,
    image: "images/moov-cream.jpg",
    description: "Warming ayurvedic pain relief ointment with wintergreen and turpentine oil for lower back and joint relief.",
    inStock: true
  },

  // =========================================================================
  // 2. Acidity/Stomach (8 items)
  // =========================================================================
  {
    id: "pan-d",
    name: "Pan-D Capsule PR",
    brand: "Alkem Laboratories",
    packSize: "Strip of 15 Capsules",
    category: "Acidity/Stomach",
    price: 178,
    mrp: 210,
    rxRequired: true,
    image: "images/pan-d.jpg",
    description: "Pantoprazole + Domperidone sustained-release prescription capsule for acid reflux, GERD, and nausea.",
    inStock: true
  },
  {
    id: "pantocid-40",
    name: "Pantocid 40mg Tablet",
    brand: "Sun Pharma",
    packSize: "Strip of 15 Tablets",
    category: "Acidity/Stomach",
    price: 142,
    mrp: 168,
    rxRequired: true,
    image: "images/pantocid-40.jpg",
    description: "Proton pump inhibitor prescription tablet (Pantoprazole 40mg) for acidity, heartburn, and gastric ulcers.",
    inStock: true
  },
  {
    id: "digene-gel",
    name: "Digene Acidity & Gas Gel Mint",
    brand: "Abbott",
    packSize: "200ml Bottle",
    category: "Acidity/Stomach",
    price: 135,
    mrp: 155,
    rxRequired: false,
    image: "images/digene-gel.jpg",
    description: "Sugar-free mint antacid liquid gel offering fast relief from acidity, gas, bloating, and sour stomach.",
    inStock: true
  },
  {
    id: "gelusil-tabs",
    name: "Gelusil MPS Antacid Chewable Tablets",
    brand: "Pfizer",
    packSize: "Strip of 15 Mint Tablets",
    category: "Acidity/Stomach",
    price: 26,
    mrp: 30,
    rxRequired: false,
    image: "images/gelusil-tabs.jpg",
    description: "Convenient chewable antacid and antiflatulent tablets for on-the-go heartburn and gas relief.",
    inStock: true
  },
  {
    id: "eno-sachet",
    name: "Eno Fruit Salt Lemon Sachet",
    brand: "Haleon",
    packSize: "Pack of 6 Sachets (5g each)",
    category: "Acidity/Stomach",
    price: 54,
    mrp: 60,
    rxRequired: false,
    image: "images/eno-sachet.jpg",
    description: "Fast-dissolving effervescent fruit salt that neutralizes excess stomach acid in 6 seconds.",
    inStock: true
  },
  {
    id: "pudin-hara",
    name: "Dabur Pudin Hara Pearls",
    brand: "Dabur",
    packSize: "Strip of 10 Softgels",
    category: "Acidity/Stomach",
    price: 27,
    mrp: 30,
    rxRequired: false,
    image: "images/pudin-hara.jpg",
    description: "Natural mint oil herbal softgels for cooling relief from stomach ache, gas, and indigestion.",
    inStock: true
  },
  {
    id: "electral-ors",
    name: "Electral WHO ORS Powder",
    brand: "FDC",
    packSize: "Pack of 5 Sachets (21.8g each)",
    category: "Acidity/Stomach",
    price: 105,
    mrp: 115,
    rxRequired: false,
    image: "images/electral-ors.jpg",
    description: "WHO-approved oral rehydration salts formula to replenish lost fluids and electrolytes quickly.",
    inStock: true
  },
  {
    id: "econorm-sachet",
    name: "Econorm Probiotic Sachet",
    brand: "Dr. Reddy's",
    packSize: "Pack of 5 Sachets (250mg)",
    category: "Acidity/Stomach",
    price: 245,
    mrp: 280,
    rxRequired: false,
    image: "images/econorm-sachet.jpg",
    description: "Saccharomyces boulardii probiotic powder supporting healthy gut flora during diarrhoea or antibiotic courses.",
    inStock: true
  },

  // =========================================================================
  // 3. Vitamins/Supplements (8 items)
  // =========================================================================
  {
    id: "zincovit-tabs",
    name: "Zincovit Multivitamin & Zinc Tablet",
    brand: "Apex Laboratories",
    packSize: "Strip of 15 Tablets",
    category: "Vitamins/Supplements",
    price: 98,
    mrp: 110,
    rxRequired: false,
    image: "images/zincovit-tabs.jpg",
    description: "Comprehensive daily multivitamin, multimineral, and grape seed extract tablet for immunity and stamina.",
    inStock: true
  },
  {
    id: "supradyn-daily",
    name: "Supradyn Daily Multivitamin Tablet",
    brand: "Bayer",
    packSize: "Strip of 15 Tablets",
    category: "Vitamins/Supplements",
    price: 55,
    mrp: 62,
    rxRequired: false,
    image: "images/supradyn-daily.jpg",
    description: "12 essential vitamins and 5 minerals with trace elements to combat fatigue and keep daily energy high.",
    inStock: true
  },
  {
    id: "becosules-z",
    name: "Becosules-Z Capsule",
    brand: "Pfizer",
    packSize: "Strip of 20 Capsules",
    category: "Vitamins/Supplements",
    price: 52,
    mrp: 58,
    rxRequired: false,
    image: "images/becosules-z.jpg",
    description: "B-complex vitamins with Vitamin C and Zinc for tissue repair, mouth ulcers, and metabolic wellness.",
    inStock: true
  },
  {
    id: "limcee-500",
    name: "Limcee Vitamin C 500mg Orange Tablet",
    brand: "Abbott",
    packSize: "Strip of 15 Chewable Tablets",
    category: "Vitamins/Supplements",
    price: 23,
    mrp: 26,
    rxRequired: false,
    image: "images/limcee-500.jpg",
    description: "Tangy orange chewable Vitamin C tablets to strengthen natural immunity and support healthy skin.",
    inStock: true
  },
  {
    id: "shelcal-500",
    name: "Shelcal 500 Calcium + Vitamin D3",
    brand: "Torrent Pharma",
    packSize: "Strip of 15 Tablets",
    category: "Vitamins/Supplements",
    price: 132,
    mrp: 148,
    rxRequired: false,
    image: "images/shelcal-500.jpg",
    description: "Elemental Calcium 500mg combined with Vitamin D3 for strong bones, joints, and teeth.",
    inStock: true
  },
  {
    id: "evion-400",
    name: "Evion 400mg Vitamin E Capsule",
    brand: "Procter & Gamble",
    packSize: "Strip of 10 Softgels",
    category: "Vitamins/Supplements",
    price: 38,
    mrp: 44,
    rxRequired: false,
    image: "images/evion-400.jpg",
    description: "Antioxidant Vitamin E softgel capsules supporting skin nourishment, hair health, and muscle recovery.",
    inStock: true
  },
  {
    id: "neurobion-forte",
    name: "Neurobion Forte Vitamin B Tablet",
    brand: "Procter & Gamble",
    packSize: "Strip of 30 Tablets",
    category: "Vitamins/Supplements",
    price: 41,
    mrp: 46,
    rxRequired: false,
    image: "images/neurobion-forte.jpg",
    description: "Neurotropic B-vitamins (B1, B6, B12) supporting healthy nerve function and easing tingling or numbness.",
    inStock: true
  },
  {
    id: "revital-h",
    name: "Revital H Daily Health Capsule",
    brand: "Sun Pharma",
    packSize: "Bottle of 30 Capsules",
    category: "Vitamins/Supplements",
    price: 295,
    mrp: 330,
    rxRequired: false,
    image: "images/revital-h.jpg",
    description: "Natural Ginseng paired with 10 vitamins and 9 minerals to fight tiredness and enhance daily focus.",
    inStock: true
  },

  // =========================================================================
  // 4. Diabetes/BP/Devices (7 items)
  // =========================================================================
  {
    id: "accu-chek-strips",
    name: "Accu-Chek Active Blood Glucose Strips",
    brand: "Roche Diabetes Care",
    packSize: "Box of 25 Test Strips",
    category: "Diabetes/BP/Devices",
    price: 625,
    mrp: 695,
    rxRequired: false,
    image: "images/accu-chek-strips.jpg",
    description: "Original Accu-Chek Active test strips engineered for fast, accurate blood sugar testing at home.",
    inStock: true
  },
  {
    id: "accu-chek-lancets",
    name: "Accu-Chek Softclix Lancets",
    brand: "Roche Diabetes Care",
    packSize: "Box of 25 Sterile Lancets",
    category: "Diabetes/BP/Devices",
    price: 165,
    mrp: 185,
    rxRequired: false,
    image: "images/accu-chek-lancets.jpg",
    description: "Silicone-coated ultra-thin sterile lancets designed for virtually pain-free blood glucose pricking.",
    inStock: true
  },
  {
    id: "omron-bp-monitor",
    name: "Omron HEM-7120 Automatic BP Monitor",
    brand: "Omron Healthcare",
    packSize: "1 Unit with Cuff & Batteries",
    category: "Diabetes/BP/Devices",
    price: 1899,
    mrp: 2330,
    rxRequired: false,
    image: "images/omron-bp-monitor.jpg",
    description: "Intellisense digital upper-arm blood pressure monitor with irregular heartbeat and hypertension indicator.",
    inStock: true
  },
  {
    id: "digital-thermometer",
    name: "Digital Clinical Fever Thermometer",
    brand: "Dr. Morepen",
    packSize: "1 Unit with Storage Case",
    category: "Diabetes/BP/Devices",
    price: 199,
    mrp: 245,
    rxRequired: false,
    image: "images/digital-thermometer.jpg",
    description: "Mercury-free digital thermometer with beep alert, memory recall, and quick Celsius/Fahrenheit readout.",
    inStock: true
  },
  {
    id: "pulse-oximeter",
    name: "Fingertip Pulse Oximeter SpO2",
    brand: "Dr. Trust",
    packSize: "1 Unit with Lanyard",
    category: "Diabetes/BP/Devices",
    price: 899,
    mrp: 1199,
    rxRequired: false,
    image: "images/pulse-oximeter.jpg",
    description: "Accurate LED fingertip pulse oximeter displaying blood oxygen saturation (SpO2) and pulse rate in seconds.",
    inStock: true
  },
  {
    id: "steam-vaporizer",
    name: "3-in-1 Electric Steam Vaporizer",
    brand: "Dr. Morepen",
    packSize: "1 Unit with Nasal & Facial Masks",
    category: "Diabetes/BP/Devices",
    price: 349,
    mrp: 450,
    rxRequired: false,
    image: "images/steam-vaporizer.jpg",
    description: "Safe plastic steam inhaler for cold congestion, sinus relief, throat soothing, and gentle facial steaming.",
    inStock: true
  },
  {
    id: "accu-chek-meter",
    name: "Accu-Chek Active Glucometer Kit",
    brand: "Roche Diabetes Care",
    packSize: "Meter + 10 Strips + Lancing Device",
    category: "Diabetes/BP/Devices",
    price: 949,
    mrp: 1125,
    rxRequired: false,
    image: "images/accu-chek-meter.jpg",
    description: "Complete blood glucose monitoring starter kit with 5-second test time and 500-reading memory.",
    inStock: true
  },

  // =========================================================================
  // 5. First Aid (7 items)
  // =========================================================================
  {
    id: "dettol-liquid",
    name: "Dettol Antiseptic Liquid",
    brand: "Reckitt",
    packSize: "250ml Bottle",
    category: "First Aid",
    price: 128,
    mrp: 142,
    rxRequired: false,
    image: "images/dettol-liquid.jpg",
    description: "Trusted first-aid antiseptic disinfectant protecting minor cuts, grazes, and insect bites from germs.",
    inStock: true
  },
  {
    id: "savlon-liquid",
    name: "Savlon Antiseptic Disinfectant Liquid",
    brand: "ITC",
    packSize: "200ml Bottle",
    category: "First Aid",
    price: 108,
    mrp: 120,
    rxRequired: false,
    image: "images/savlon-liquid.jpg",
    description: "Gentle sting-free chlorhexidine antiseptic liquid for cleansing wounds, scrapes, and first-aid care.",
    inStock: true
  },
  {
    id: "betadine-ointment",
    name: "Betadine 5% Povidone-Iodine Ointment",
    brand: "Win-Medicare",
    packSize: "20g Tube",
    category: "First Aid",
    price: 118,
    mrp: 132,
    rxRequired: false,
    image: "images/betadine-ointment.jpg",
    description: "Broad-spectrum microbicidal ointment for cuts, minor burns, abrasions, and wound dressing protection.",
    inStock: true
  },
  {
    id: "band-aid-strips",
    name: "Band-Aid Washproof Adhesive Strips",
    brand: "Kenvue",
    packSize: "Pack of 30 Strips",
    category: "First Aid",
    price: 75,
    mrp: 90,
    rxRequired: false,
    image: "images/band-aid-strips.jpg",
    description: "Water-resistant antiseptic adhesive bandages that keep minor cuts shielded from dirt and moisture.",
    inStock: true
  },
  {
    id: "crepe-bandage",
    name: "Elastic Crepe Bandage 10cm x 4m",
    brand: "Dyna",
    packSize: "1 Roll with Clips",
    category: "First Aid",
    price: 145,
    mrp: 175,
    rxRequired: false,
    image: "images/crepe-bandage.jpg",
    description: "Breathable cotton elastic compression bandage for ankle sprains, wrist support, and joint swelling.",
    inStock: true
  },
  {
    id: "cotton-roll",
    name: "Absorbent Surgical Cotton Wool Roll",
    brand: "Kare",
    packSize: "200g Hygienic Pack",
    category: "First Aid",
    price: 95,
    mrp: 115,
    rxRequired: false,
    image: "images/cotton-roll.jpg",
    description: "Soft bleached 100% pure surgical cotton roll for wound cleaning, dressing, and daily hygiene.",
    inStock: true
  },
  {
    id: "candid-powder",
    name: "Candid Prickly Heat & Antifungal Powder",
    brand: "Glenmark",
    packSize: "120g Bottle",
    category: "First Aid",
    price: 142,
    mrp: 162,
    rxRequired: false,
    image: "images/candid-powder.jpg",
    description: "Clotrimazole 1% medicated dusting powder that absorbs sweat and relieves itching, rashes, and fungal irritation.",
    inStock: true
  },

  // =========================================================================
  // 6. Skin/Baby/Personal Care (8 items)
  // =========================================================================
  {
    id: "cetaphil-cleanser",
    name: "Cetaphil Gentle Skin Cleanser",
    brand: "Galderma",
    packSize: "125ml Bottle",
    category: "Skin/Baby/Personal Care",
    price: 345,
    mrp: 399,
    rxRequired: false,
    image: "images/cetaphil-cleanser.jpg",
    description: "Soap-free, non-irritating hydrating cleanser recommended by dermatologists for dry and sensitive skin.",
    inStock: true
  },
  {
    id: "sebamed-wash",
    name: "Sebamed Clear Face Cleansing Foam",
    brand: "Sebamed",
    packSize: "150ml Pump Bottle",
    category: "Skin/Baby/Personal Care",
    price: 540,
    mrp: 610,
    rxRequired: false,
    image: "images/sebamed-wash.jpg",
    description: "pH 5.5 mild antibacterial facial cleansing foam formulated to combat acne, blackheads, and excess oil.",
    inStock: true
  },
  {
    id: "lacto-calamine",
    name: "Lacto Calamine Oil Balance Lotion",
    brand: "Piramal",
    packSize: "120ml Bottle",
    category: "Skin/Baby/Personal Care",
    price: 215,
    mrp: 245,
    rxRequired: false,
    image: "images/lacto-calamine.jpg",
    description: "Kaolin clay and zinc oxide daily lotion that absorbs excess oil and soothes redness and sun irritation.",
    inStock: true
  },
  {
    id: "himalaya-baby-lotion",
    name: "Himalaya Baby Lotion",
    brand: "Himalaya BabyCare",
    packSize: "200ml Bottle",
    category: "Skin/Baby/Personal Care",
    price: 165,
    mrp: 195,
    rxRequired: false,
    image: "images/himalaya-baby-lotion.jpg",
    description: "Clinically tested mild baby moisturizer with olive oil and almond oil to keep infant skin soft and nourished.",
    inStock: true
  },
  {
    id: "pampers-diapers",
    name: "Pampers Active Baby Pants (M)",
    brand: "Procter & Gamble",
    packSize: "Pack of 22 Diaper Pants",
    category: "Skin/Baby/Personal Care",
    price: 299,
    mrp: 349,
    rxRequired: false,
    image: "images/pampers-diapers.jpg",
    description: "All-round soft cottony diaper pants with magic gel lock for up to 12 hours of overnight dryness.",
    inStock: true
  },
  {
    id: "whisper-pads",
    name: "Whisper Ultra Clean Sanitary Pads (XL+)",
    brand: "Procter & Gamble",
    packSize: "Pack of 15 Pads",
    category: "Skin/Baby/Personal Care",
    price: 168,
    mrp: 195,
    rxRequired: false,
    image: "images/whisper-pads.jpg",
    description: "Extra-long sanitary pads with odour lock gel and soft wings for reliable day and night protection.",
    inStock: true
  },
  {
    id: "prega-news",
    name: "Prega News Pregnancy Detection Kit",
    brand: "Mankind Pharma",
    packSize: "1 Self-Test Strip Kit",
    category: "Skin/Baby/Personal Care",
    price: 55,
    mrp: 60,
    rxRequired: false,
    image: "images/prega-news.jpg",
    description: "99% accurate one-step home urine hCG pregnancy test kit delivering clear results in 5 minutes.",
    inStock: true
  },
  {
    id: "durex-condoms",
    name: "Durex Extra Thin Condoms",
    brand: "Reckitt",
    packSize: "Pack of 10 Condoms",
    category: "Skin/Baby/Personal Care",
    price: 195,
    mrp: 225,
    rxRequired: false,
    image: "images/durex-condoms.jpg",
    description: "Dermatologically tested ultra-thin lubricated latex condoms for reliable protection and sensitivity.",
    inStock: true
  }
];
