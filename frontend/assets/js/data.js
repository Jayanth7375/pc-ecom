/* ==========================================================================
   Site configuration and catalogue data
   Edit this file to update business details, hours and products.
   ========================================================================== */

window.SITE = {
  name: "P Chinnakannu Nadar Firm",
  short: "P Chinnakannu Nadar",
  founded: 1947,
  tagline: "Sleepwell Gallery and Godrej Interio",
  phones: ["+91 82488 93174", "+91 82204 45548"],
  phoneLinks: ["+918248893174", "+918220445548"],
  whatsapp: "918248893174",
  address: {
    line1: "274, WGC Road, Shanmugapuram",
    city: "Thoothukudi",
    state: "Tamil Nadu",
    pin: "628002"
  },
  mapQuery: "P Chinnakannu Nadar Firm, 274 WGC Road, Thoothukudi 628002",
  mapsLink: "https://www.google.com/maps/place/P+Chinnakannu+Nadar+Firm/@8.8047366,78.1486088,17z/data=!3m1!4b1!4m6!3m5!1s0x3b03ef00c1da442d:0x214ff27aba68f41f!8m2!3d8.8047366!4d78.1486088!16s%2Fg%2F11j302l_jl",
  mapEmbedCoords: "8.8047366,78.1486088",
  instagram: "https://www.instagram.com/chinnakannunadarfirm_1947/",
  instagramHandle: "@chinnakannunadarfirm_1947",
  /* 0 = Sunday ... 6 = Saturday. Times in 24h. null = closed */
  hours: [
    { day: "Sunday", open: "10:00", close: "14:00" },
    { day: "Monday", open: "10:00", close: "21:30" },
    { day: "Tuesday", open: "10:00", close: "21:30" },
    { day: "Wednesday", open: "10:00", close: "21:30" },
    { day: "Thursday", open: "10:00", close: "21:30" },
    { day: "Friday", open: "10:00", close: "21:30" },
    { day: "Saturday", open: "10:00", close: "21:30" }
  ],
  rating: 4.3,
  reviewCount: 70
};

window.CATEGORIES = [
  { id: "lockers-locks", label: "Lockers & Locks", brand: "Godrej" },
  { id: "travel", label: "Bags and Luggage", brand: "American Tourister" },
  { id: "mattresses", label: "Mattresses", brand: "Sleepwell" },
  { id: "beds", label: "Cot / Beds", brand: "Godrej Interio" },
  { id: "storage", label: "Wardrobes & Storage", brand: "Godrej Interio" },
  { id: "sofas", label: "Sofas & Seating", brand: "Godrej Interio" },
  { id: "office", label: "Home & Office Furnitures", brand: "Godrej Interio" },
  { id: "home-essentials", label: "Home Essentials / Decors", brand: "PCNF" }
];

window.PRODUCTS = [
  /* ---------------- Mattresses ---------------- */
  {
    id: "ortho-pro-spring", name: "Ortho Pro Spring", brand: "Sleepwell", category: "mattresses",
    image: "assets/img/store/store-mattress-purple.jpg", badge: "Bestseller", featured: 1, price: 18500,
    firmness: "firm", type: "spring",
    summary: "An orthopaedic spring mattress engineered for firm, even support that keeps the spine naturally aligned through the night.",
    specs: { Comfort: "Firm", Construction: "Bonnell spring with high density foam", "Ideal for": "Back sleepers, back care", Warranty: "As per Sleepwell brand terms" },
    sizes: ["Single", "Double", "Queen", "King"]
  },
  {
    id: "nexa-pocket-spring", name: "Nexa Pocket Spring", brand: "Sleepwell", category: "mattresses",
    image: "assets/img/store/store-bedroom-blue.jpg", badge: "Premium", featured: 2, price: 32900,
    firmness: "medium", type: "spring",
    summary: "Individually wrapped pocket springs respond to every curve and isolate motion, so partners rest undisturbed.",
    specs: { Comfort: "Medium", Construction: "Pocket spring with comfort layers", "Ideal for": "Couples, side and back sleepers", Warranty: "As per Sleepwell brand terms" },
    sizes: ["Queen", "King", "Custom"]
  },
  {
    id: "impressions-memory", name: "Impressions Memory Foam", brand: "Sleepwell", category: "mattresses",
    image: "assets/img/store/store-mattress-mint.jpg", badge: "Plush", featured: 3, price: 26400,
    firmness: "soft", type: "foam",
    summary: "Slow recovery memory foam that cradles pressure points and settles into a gentle, enveloping softness.",
    specs: { Comfort: "Soft to plush", Construction: "Memory foam over support foam", "Ideal for": "Side sleepers, pressure relief", Warranty: "As per Sleepwell brand terms" },
    sizes: ["Single", "Double", "Queen", "King"]
  },
  {
    id: "spinekare", name: "Spinekare", brand: "Sleepwell", category: "mattresses",
    image: "assets/img/store/store-mattress-yellow.jpg", price: 21800,
    firmness: "firm", type: "foam",
    summary: "A layered support system designed around the spine, pairing firm foundation foam with a responsive comfort top.",
    specs: { Comfort: "Medium firm", Construction: "Multi layer foam", "Ideal for": "Back support, daily recovery", Warranty: "As per Sleepwell brand terms" },
    sizes: ["Single", "Double", "Queen", "King"]
  },
  {
    id: "dignity-duo", name: "Dignity Duo", brand: "Sleepwell", category: "mattresses",
    image: "assets/img/store/insta-05.jpg", price: 15900,
    firmness: "medium", type: "foam",
    summary: "A dual comfort mattress with two distinct feels, one on each side. Flip it to choose the sleep that suits the season.",
    specs: { Comfort: "Dual: soft and firm", Construction: "Reversible foam", "Ideal for": "Changing preferences", Warranty: "As per Sleepwell brand terms" },
    sizes: ["Single", "Double", "Queen", "King"]
  },
  {
    id: "starlite-profiled", name: "Starlite Profiled Foam", brand: "Sleepwell", category: "mattresses",
    image: "assets/img/store/store-mattress-aisle.jpg", price: 11200,
    firmness: "medium", type: "foam",
    summary: "Profiled foam with a gentle egg crate surface that improves airflow and delivers dependable everyday comfort.",
    specs: { Comfort: "Medium", Construction: "Profiled PU foam", "Ideal for": "Everyday value, guest rooms", Warranty: "As per Sleepwell brand terms" },
    sizes: ["Single", "Double", "Queen", "King"]
  },

  /* ---------------- Sofas ---------------- */
  {
    id: "tailored-three-seater", name: "Tailored Three Seater", brand: "Godrej Interio", category: "sofas",
    image: "assets/img/store/store-sofa-charcoal.jpg", badge: "New", featured: 4, price: 38500,
    summary: "Clean lines, deep seats and soft woven upholstery. A quiet centrepiece for the family living room.",
    specs: { Seating: "Three seater", Upholstery: "Woven fabric", Frame: "Engineered and solid wood", Finish: "Multiple fabric options" },
    sizes: ["2 Seater", "3 Seater"]
  },
  {
    id: "classic-sofa-set", name: "Classic Sofa Set", brand: "Godrej Interio", category: "sofas",
    image: "assets/img/store/store-sofa-tan.jpg", featured: 5, price: 54000,
    summary: "A generous sofa set in soft tan upholstery with a matching coffee table, made for long evenings and full houses.",
    specs: { Seating: "Three plus two", Upholstery: "Fabric", Frame: "Engineered and solid wood", Finish: "Multiple colourways" },
    sizes: ["3 Seater", "3 + 2 Set", "3 + 1 + 1 Set"]
  },
  {
    id: "recliner-sofa", name: "Motion Recliner Sofa", brand: "Godrej Interio", category: "sofas",
    image: "assets/img/store/store-recliner-grey.jpg", badge: "Recliner", price: 34900,
    summary: "Multi seat recliners with a smooth reclining action and plush padding, built for unhurried afternoons and movie nights.",
    specs: { Seating: "One, two or three", Upholstery: "Suede finish fabric", Mechanism: "Manual recline", Finish: "Grey, blue, tan" },
    sizes: ["1 Seater", "2 Seater", "3 Seater"]
  },
  {
    id: "teal-sofa", name: "Wooden Arm Sofa", brand: "Godrej Interio", category: "sofas",
    image: "assets/img/store/store-sofa-teal.jpg", price: 29800,
    summary: "Cushioned seating framed by warm wooden armrests. A classic silhouette in a confident colour.",
    specs: { Seating: "Three seater", Upholstery: "Fabric cushions", Arms: "Solid wood", Finish: "Teal and more" },
    sizes: ["2 Seater", "3 Seater"]
  },

  /* ---------------- Beds ---------------- */
  {
    id: "upholstered-king", name: "Upholstered King Bed", brand: "Godrej Interio", category: "beds",
    image: "assets/img/store/store-carved-cot.jpg", badge: "Signature", featured: 6, price: 42500,
    summary: "A tall padded headboard and tailored frame bring hotel calm to the bedroom.",
    specs: { Size: "King and queen", Headboard: "Padded fabric", Frame: "Engineered wood", Storage: "Optional" },
    sizes: ["Queen", "King"]
  },
  {
    id: "carved-wooden-cot", name: "Heritage Carved Cot", brand: "Showroom Collection", category: "beds",
    image: "assets/img/store/store-cot-medallion.jpg", badge: "Heritage", price: 46000,
    summary: "A solid wood cot with a hand carved medallion headboard. Traditional craftsmanship made to last generations.",
    specs: { Size: "Double, queen and king", Material: "Solid wood", Headboard: "Carved medallion", Finish: "Natural polish" },
    sizes: ["Double", "Queen", "King"]
  },

  /* ---------------- Storage ---------------- */
  {
    id: "sliding-wardrobe", name: "Godrej Wardrobe Range", brand: "Godrej Interio", category: "storage",
    image: "assets/img/store/store-aisle.jpg", featured: 7, price: 39900,
    summary: "Spacious wardrobes with a thoughtful interior of hanging, shelving and locker space across modern finishes.",
    specs: { Doors: "Two or three door", Interior: "Hanging, shelves, drawers", Finish: "Multiple finishes", Locking: "Central lock" },
    sizes: ["2 Door", "3 Door"]
  },
  {
    id: "steel-almirah", name: "Godrej Steel Almirah", brand: "Godrej Interio", category: "storage",
    image: "assets/img/store/store-almirah-navy.jpg", badge: "Iconic", price: 27500,
    summary: "The steel almirah Indian homes have trusted for generations, now in rich colours with elegant trim.",
    specs: { Material: "Powder coated steel", Doors: "Two door", Interior: "Shelves with locker", Locking: "Multi point lock" },
    sizes: ["Standard", "Large"]
  },
  {
    id: "home-locker", name: "Home Security Locker", brand: "Godrej", category: "storage",
    image: "assets/img/store/store-safe.jpg", price: 14800,
    summary: "Heavy duty home lockers and digital safes to protect what matters most, from documents to jewellery.",
    specs: { Build: "High strength steel", Lock: "Key or digital", Mounting: "Floor bolting", Sizes: "Multiple capacities" },
    sizes: ["Key lock", "Digital"]
  },

  /* ---------------- Dining ---------------- */
  {
    id: "six-seater-dining", name: "Six Seater Dining", brand: "Godrej Interio", category: "dining",
    image: "assets/img/store/store-dining-wood.jpg", featured: 8, price: 48500,
    summary: "A warm wood table with upholstered chairs, sized for festive meals and everyday gatherings.",
    specs: { Seating: "Six", Table: "Wood finish", Chairs: "Upholstered", Finish: "Walnut" },
    sizes: ["6 Seater"]
  },
  {
    id: "four-seater-dining", name: "Four Seater Dining", brand: "Godrej Interio", category: "dining",
    image: "assets/img/store/store-dining-wood.jpg", price: 31500,
    summary: "A compact dark wood dining set with cushioned chairs that keeps conversation close.",
    specs: { Seating: "Four", Table: "Dark wood finish", Chairs: "Cushioned", Finish: "Walnut" },
    sizes: ["4 Seater"]
  },
  {
    id: "marble-dining", name: "Marble Top Dining", brand: "Godrej Interio", category: "dining",
    image: "assets/img/store/store-dining-marble.jpg", price: 36900,
    summary: "A bright marble finish top paired with dark chairs. Contemporary, easy to clean and quietly striking.",
    specs: { Seating: "Four", Table: "Marble finish top", Chairs: "Upholstered", Finish: "White and black" },
    sizes: ["4 Seater"]
  },

  /* ---------------- Office ---------------- */
  {
    id: "ergonomic-high-back", name: "Godrej Digital Safe and Study", brand: "Godrej Interio", category: "office",
    image: "assets/img/store/insta-12.jpg", badge: "Office", price: 14200,
    summary: "Office seating, work desks and digital security units built for focused hours at home or work.",
    specs: { Range: "Seating, desks and safes", Build: "Commercial grade", Warranty: "Brand warranty", Finish: "Multiple options" },
    sizes: ["Standard"]
  },

  /* ---------------- Sleep essentials ---------------- */
  {
    id: "contour-pillow", name: "Sleepwell Comforters and Pillows", brand: "Sleepwell", category: "sleep-essentials",
    image: "assets/img/store/insta-02.jpg", price: 1650,
    summary: "Supportive pillows and soft comforters in fibre and memory foam, matched to how you sleep.",
    specs: { Fill: "Fibre or memory foam", Cover: "Removable, washable", Profile: "Standard and contour", Pack: "Single and pair" },
    sizes: ["Standard", "Contour"]
  },
  {
    id: "mattress-protector", name: "Protector and Bedding", brand: "Sleepwell", category: "sleep-essentials",
    image: "assets/img/store/insta-09.jpg", price: 2450,
    summary: "Waterproof protectors, comforters and bedsheets to keep your mattress and your nights fresh.",
    specs: { Protector: "Waterproof, breathable", Comforter: "Microfibre fill", Care: "Machine washable", Sizes: "All mattress sizes" },
    sizes: ["Single", "Double", "Queen", "King"]
  },

  /* ---------------- Travel ---------------- */
  {
    id: "hard-trolley", name: "Hard Shell Trolley", brand: "American Tourister", category: "travel",
    image: "assets/img/store/store-luggage-2.jpg", price: 6900,
    summary: "Lightweight hard shell suitcases with smooth spinner wheels, in cabin, medium and large sizes.",
    specs: { Shell: "Polycarbonate", Wheels: "Four spinner", Lock: "Number lock", Colours: "Wide range" },
    sizes: ["Cabin", "Medium", "Large"]
  },
  {
    id: "backpacks", name: "Backpacks and Bags", brand: "American Tourister", category: "travel",
    image: "assets/img/store/store-luggage-1.jpg", price: 2290,
    summary: "School, college and everyday backpacks, built to carry a busy day with ease.",
    specs: { Use: "School, office, travel", Material: "Durable polyester", Compartments: "Multiple", Colours: "Wide range" },
    sizes: ["Standard", "Large"]
  }
];

window.TESTIMONIALS = [
  { quote: "I had a really pleasant experience here. The service was quite good, and the staff were friendly and attentive. The atmosphere was also pretty nice, making for a comfortable visit. I would definitely consider coming back.", name: "Robii", meta: "Local Guide . 4 months ago" },
  { quote: "Mr. Kishore helped us choose the most comfortable mattress and gave us excellent suggestions. We really appreciate his helpful and friendly service!", name: "Roger Fdo", meta: "Google Review . 2 months ago" },
  { quote: "Good products sold at best price. Felt personally this is a lucky shop for myself.", name: "Vignesh", meta: "Google Review . a year ago" },
  { quote: "Best shop. I loved the way they treat the customers. I bought a travel suitcase which is totally worth it, good quality and worth shop in Tuticorin.", name: "Jerome Johnwin", meta: "Local Guide . 5 years ago" },
  { quote: "Best wooden cot with storage and low price and good quality. I feel completely satisfied.", name: "Dopit", meta: "Google Review . 3 years ago" },
  { quote: "All kinds of mattress, bags, table cloths, curtain clothes etc. are available.", name: "G Rathinaraj", meta: "Local Guide . 11 months ago" },
  { quote: "I purchased a raincoat and a pair of pillows here for a reasonable price. Not an overpriced shop. You can go and visit this shop.", name: "Nivetha Silva", meta: "Local Guide . 6 years ago" },
  { quote: "Very nice place, near Karur Vysya Bank, opposite of IDBI Bank, WGC Road Tuticorin.", name: "Sivaraman", meta: "Local Guide . 2 years ago" },
  { quote: "Perfect shop to buy a variety of school bags, college bags and office laptop bags at an affordable price.", name: "Sam D", meta: "Local Guide . 7 years ago" },
  { quote: "Suitcases, bags, mattress and pillows are available at reasonable prices.", name: "Rayashree Hari", meta: "Local Guide . 7 years ago" },
  { quote: "You can purchase all kinds of household things at a reasonable price here.", name: "Jeyasingh David", meta: "Local Guide . 7 years ago" },
  { quote: "Suitcases, school bags, college bags and mattresses available at reasonable prices.", name: "Nandha Kumar", meta: "Google Review . 6 years ago" },
  { quote: "Customer care is so good.", name: "Arun Kumar", meta: "Google Review . a year ago" },
  { quote: "My favourite bag purchase shop. Worth the money.", name: "M Maria Padma", meta: "Google Review . 7 years ago" },
  { quote: "Valuable price. Best quality that fulfils your expectation.", name: "Sivagami B", meta: "Google Review . 4 years ago" },
  { quote: "Good quality and service.", name: "Jesu Raja", meta: "Local Guide . 4 years ago" },
  { quote: "Good place for furniture items.", name: "Muthuselvam Ramasamy", meta: "Local Guide . 7 years ago" },
  { quote: "Budget friendly shop with a wide variety of items and reasonable pricing.", name: "Latha Ram", meta: "Google Review . 6 years ago" }
];


window.COUPONS = [
  { code: "WELCOME1947", title: "Flat Rs. 1,500 Off", desc: "Valid on Sleepwell mattresses and furniture orders above Rs. 15,000.", type: "flat", value: 1500, min: 15000 },
  { code: "INTERIO10", title: "10% Showroom Privilege", desc: "10% off on orders above Rs. 25,000, up to Rs. 5,000 instant savings.", type: "percent", value: 10, max: 5000, min: 25000 },
  { code: "FESTIVE500", title: "Flat Rs. 500 Off", desc: "Valid on sleep essentials, pillows, bedding and travel orders above Rs. 3,000.", type: "flat", value: 500, min: 3000 },
  { code: "HERITAGE79", title: "79th Year Patron Offer", desc: "Flat Rs. 3,000 off on complete bedroom or living orders above Rs. 40,000.", type: "flat", value: 3000, min: 40000 }
];
