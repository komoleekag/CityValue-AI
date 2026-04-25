/**
 * Indian City Cost-of-Living Dataset
 * Sources: NoBroker, 99acres, Numbeo India, MOSPI CPI data (2024 estimates)
 * All values in INR (₹) per month unless noted
 */

export const CITY_DATA = {
  mumbai: {
    name: "Mumbai",
    state: "Maharashtra",
    rent: [28000, 18000, 9000],
    metro: 300,
    autoSupplement: [2000, 1200, 600],
    food: [7000, 11000, 16000],
    commute: { center: 0.75, mid: 1.4, suburb: 2.2 },
    utilities: { center: 2200, mid: 1900, suburb: 1600 },
    qualityOfLife: 6,
    avgMonthlyWage: 85000,
    pollution: "High",
    nightlife: "Excellent",
    icon: "🌊",
    overview: "Mumbai is the financial capital of India, known for its fast-paced life, extreme real estate prices, and the vibrant culture of Bollywood. While it offers incredible career opportunities and excellent nightlife, the daily commute via local trains or congested roads can be exhausting.",
    microLocations: {
      center: ["South Bombay", "Bandra West", "Juhu"],
      mid: ["Andheri", "Powai", "Goregaon"],
      suburb: ["Borivali", "Thane", "Navi Mumbai"]
    }
  },
  delhi: {
    name: "Delhi / NCR",
    state: "Delhi",
    rent: [22000, 14000, 7000],
    metro: 250,
    autoSupplement: [1800, 1000, 500],
    food: [6000, 9000, 14000],
    commute: { center: 0.75, mid: 1.5, suburb: 2.5 },
    utilities: { center: 2000, mid: 1700, suburb: 1400 },
    qualityOfLife: 6,
    avgMonthlyWage: 75000,
    pollution: "Very High",
    nightlife: "Good",
    icon: "🏛️",
    overview: "Delhi NCR offers a rich historical tapestry combined with modern infrastructure. It boasts one of the best metro networks in the country and excellent food. However, high pollution levels during winter and extreme temperatures are significant lifestyle factors.",
    microLocations: {
      center: ["Connaught Place", "South Extension", "Vasant Vihar"],
      mid: ["Dwarka", "Mayur Vihar", "Lajpat Nagar"],
      suburb: ["Noida Extension", "Gurugram Sectors 80+", "Ghaziabad"]
    }
  },
  bangalore: {
    name: "Bengaluru",
    state: "Karnataka",
    rent: [25000, 16000, 8000],
    metro: 280,
    autoSupplement: [2000, 1200, 600],
    food: [6500, 10000, 15000],
    commute: { center: 1.0, mid: 1.8, suburb: 2.8 },
    utilities: { center: 2000, mid: 1700, suburb: 1500 },
    qualityOfLife: 7,
    avgMonthlyWage: 90000,
    pollution: "Moderate",
    nightlife: "Excellent",
    icon: "🌳",
    overview: "Known as the Silicon Valley of India, Bengaluru attracts young tech professionals from everywhere. It enjoys fantastic weather year-round and a booming pub culture, but infrastructure struggles to keep up with the population, leading to notorious traffic jams.",
    microLocations: {
      center: ["Indiranagar", "Koramangala", "MG Road"],
      mid: ["HSR Layout", "Jayanagar", "Whitefield (Core)"],
      suburb: ["Electronic City", "Yelahanka", "Sarjapur"]
    }
  },
  pune: {
    name: "Pune",
    state: "Maharashtra",
    rent: [18000, 11000, 5500],
    metro: 180,
    autoSupplement: [1500, 900, 400],
    food: [5500, 8500, 13000],
    commute: { center: 0.6, mid: 1.1, suburb: 1.8 },
    utilities: { center: 1800, mid: 1600, suburb: 1300 },
    qualityOfLife: 8,
    avgMonthlyWage: 65000,
    pollution: "Moderate",
    nightlife: "Good",
    icon: "🎓",
    overview: "Often considered a more laid-back alternative to Mumbai, Pune is an educational and IT hub with a youthful demographic. It offers a great balance of affordable living, good weather, and a solid cultural scene, though public transport is still developing.",
    microLocations: {
      center: ["Koregaon Park", "Kalyani Nagar", "Deccan"],
      mid: ["Viman Nagar", "Kothrud", "Aundh"],
      suburb: ["Hinjewadi", "Wakad", "Hadapsar"]
    }
  },
  hyderabad: {
    name: "Hyderabad",
    state: "Telangana",
    rent: [17000, 10000, 5000],
    metro: 160,
    autoSupplement: [1400, 800, 400],
    food: [5000, 8000, 12000],
    commute: { center: 0.7, mid: 1.2, suburb: 1.8 },
    utilities: { center: 1700, mid: 1500, suburb: 1200 },
    qualityOfLife: 8,
    avgMonthlyWage: 70000,
    pollution: "Moderate",
    nightlife: "Good",
    icon: "🍖",
    overview: "Hyderabad perfectly blends rich history with a booming tech industry (HITEC City). It is renowned for its culinary heritage (Biryani!) and is frequently rated as one of the most livable cities in India due to relatively lower rents compared to other major IT hubs.",
    microLocations: {
      center: ["Banjara Hills", "Jubilee Hills", "HITEC City"],
      mid: ["Kondapur", "Madhapur", "Begumpet"],
      suburb: ["Miyapur", "Kukatpally", "Gachibowli Outskirts"]
    }
  },
  chennai: {
    name: "Chennai",
    state: "Tamil Nadu",
    rent: [16000, 10000, 5000],
    metro: 150,
    autoSupplement: [1300, 800, 400],
    food: [5000, 8000, 12000],
    commute: { center: 0.8, mid: 1.3, suburb: 1.9 },
    utilities: { center: 1700, mid: 1500, suburb: 1200 },
    qualityOfLife: 7,
    avgMonthlyWage: 65000,
    pollution: "Moderate",
    nightlife: "Moderate",
    icon: "🌴",
    overview: "Chennai is a major manufacturing and IT hub deeply rooted in Carnatic culture and traditions. The cost of living is very reasonable for a metro city, but the tropical, highly humid weather restricts outdoor activities for several months of the year.",
    microLocations: {
      center: ["Poes Garden", "Nungambakkam", "Adyar"],
      mid: ["T Nagar", "Velachery", "Anna Nagar"],
      suburb: ["OMR", "Tambaram", "Porur"]
    }
  },
  kolkata: {
    name: "Kolkata",
    state: "West Bengal",
    rent: [12000, 8000, 4000],
    metro: 120,
    autoSupplement: [1200, 700, 350],
    food: [4500, 7000, 11000],
    commute: { center: 0.6, mid: 1.0, suburb: 1.5 },
    utilities: { center: 1500, mid: 1300, suburb: 1100 },
    qualityOfLife: 7,
    avgMonthlyWage: 50000,
    pollution: "High",
    nightlife: "Moderate",
    icon: "🎭",
    overview: "The cultural capital of India, Kolkata is the most affordable major metro. It boasts a relaxed pace of life, incredible street food, and rich literature and arts. Salaries are generally lower, but the purchasing power is surprisingly high due to cheap commodities.",
    microLocations: {
      center: ["Park Street", "Ballygunge", "Alipore"],
      mid: ["Salt Lake", "New Town", "Southern Avenue"],
      suburb: ["Rajarhat", "Jadavpur", "Dum Dum"]
    }
  },
  ahmedabad: {
    name: "Ahmedabad",
    state: "Gujarat",
    rent: [10000, 7000, 3500],
    metro: 100,
    autoSupplement: [1000, 600, 300],
    food: [4000, 6500, 10000],
    commute: { center: 0.6, mid: 1.0, suburb: 1.5 },
    utilities: { center: 1400, mid: 1200, suburb: 1000 },
    qualityOfLife: 9,
    avgMonthlyWage: 50000,
    pollution: "Moderate",
    nightlife: "Low",
    icon: "🏗️",
    overview: "Ahmedabad is highly industrialized with excellent town planning and road infrastructure. It is extremely safe and has a low cost of living. Being a dry state (no alcohol), the nightlife revolves mostly around late-night food markets and cafes rather than pubs.",
    microLocations: {
      center: ["CG Road", "SG Highway", "Bodakdev"],
      mid: ["Thaltej", "Vastrapur", "Satellite"],
      suburb: ["Bopal", "Gota", "Chandkheda"]
    }
  },
  jaipur: {
    name: "Jaipur",
    state: "Rajasthan",
    rent: [12000, 8000, 4500],
    metro: 150,
    autoSupplement: [1200, 700, 350],
    food: [4500, 7000, 11000],
    commute: { center: 0.5, mid: 0.9, suburb: 1.3 },
    utilities: { center: 1500, mid: 1200, suburb: 900 },
    qualityOfLife: 8,
    avgMonthlyWage: 45000,
    pollution: "Moderate",
    nightlife: "Moderate",
    icon: "🏰",
    overview: "The Pink City is a major tourist destination that has recently seen growth in IT and services. Living in Jaipur offers a relaxed, heritage-rich lifestyle with very affordable housing, though high-paying corporate roles are still limited compared to Tier-1 cities.",
    microLocations: {
      center: ["C-Scheme", "Civil Lines", "Malviya Nagar"],
      mid: ["Raja Park", "Vaishali Nagar", "Mansarovar"],
      suburb: ["Jagatpura", "Pratap Nagar", "Sanganer"]
    }
  },
  indore: {
    name: "Indore",
    state: "Madhya Pradesh",
    rent: [11000, 7500, 4000],
    metro: 0,
    autoSupplement: [1100, 650, 300],
    food: [4000, 6500, 10000],
    commute: { center: 0.5, mid: 0.8, suburb: 1.2 },
    utilities: { center: 1400, mid: 1100, suburb: 850 },
    qualityOfLife: 9,
    avgMonthlyWage: 40000,
    pollution: "Low",
    nightlife: "Low",
    icon: "🧹",
    overview: "Consistently ranked as India's cleanest city, Indore provides an exceptionally high quality of life at a fraction of metro costs. It's famous for its street food culture (Sarafa Bazaar) and is emerging as a strong educational and commercial hub in central India.",
    microLocations: {
      center: ["Vijay Nagar", "Palasia", "Saket Nagar"],
      mid: ["Bhawarkua", "Geeta Bhawan", "Annapurna"],
      suburb: ["Super Corridor", "Rau", "Nipania"]
    }
  },
  coimbatore: {
    name: "Coimbatore",
    state: "Tamil Nadu",
    rent: [12000, 8500, 4500],
    metro: 0,
    autoSupplement: [1100, 700, 350],
    food: [4500, 7000, 10500],
    commute: { center: 0.6, mid: 1.0, suburb: 1.4 },
    utilities: { center: 1400, mid: 1100, suburb: 900 },
    qualityOfLife: 8,
    avgMonthlyWage: 45000,
    pollution: "Low",
    nightlife: "Low",
    icon: "🏭",
    overview: "Known as the Manchester of South India due to its textile industry, Coimbatore offers a pleasant climate thanks to its proximity to the Western Ghats. It's a peaceful, fast-growing Tier-2 city with relatively low living costs and great access to nature.",
    microLocations: {
      center: ["Race Course", "RS Puram", "Peelamedu"],
      mid: ["Vadavalli", "Saibaba Colony", "Ramanathapuram"],
      suburb: ["Saravanampatti", "Thondamuthur", "Singanallur"]
    }
  },
  kochi: {
    name: "Kochi",
    state: "Kerala",
    rent: [13000, 9000, 5000],
    metro: 150,
    autoSupplement: [1300, 750, 400],
    food: [5000, 7500, 11500],
    commute: { center: 0.6, mid: 0.9, suburb: 1.3 },
    utilities: { center: 1600, mid: 1300, suburb: 1000 },
    qualityOfLife: 9,
    avgMonthlyWage: 48000,
    pollution: "Low",
    nightlife: "Moderate",
    icon: "⛴️",
    overview: "A coastal port city, Kochi offers a phenomenal mix of serene backwaters and a growing IT ecosystem (Infopark). While rent and food are slightly higher than other Tier-2 cities, the exceptional air quality, greenery, and high HDI make it highly desirable.",
    microLocations: {
      center: ["Panampilly Nagar", "Marine Drive", "Kadavanthra"],
      mid: ["Edappally", "Palarivattom", "Vyttila"],
      suburb: ["Kakkanad", "Tripunithura", "Aluva"]
    }
  },
};

export const LOCALITY_LABELS = {
  center: "City Center (premium)",
  mid: "Mid-city / Semi-prime",
  suburb: "Suburb / Outskirts",
};

export const LIFESTYLE_LABELS = {
  frugal: "Frugal (cook at home)",
  moderate: "Moderate (mix of both)",
  comfortable: "Comfortable (dining out often)",
};
