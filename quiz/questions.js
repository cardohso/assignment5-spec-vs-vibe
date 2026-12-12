// Categories shown on the home screen.
const CATEGORIES = [
  { name: "Sports", icon: "⚽", bg: "#fff0ea", grad: "linear-gradient(135deg, #1f7a4d, #4cc77f 60%, #ffd166)" },
  { name: "Space", icon: "🚀", bg: "#f1eeff", grad: "linear-gradient(135deg, #120f2e, #3b2b7a 55%, #8d6cf2)" },
  { name: "Art", icon: "🎨", bg: "#e8faf1", grad: "linear-gradient(135deg, #ff6a3d, #ff3d6e 50%, #8d6cf2)" },
  { name: "Science", icon: "🧪", bg: "#e6f8fb", grad: "linear-gradient(135deg, #0f4c75, #20b2c9 60%, #9be7e1)" },
];

// Quiz data. `answer` is the index of the correct option.
const QUESTIONS = [
  // Sports
  { category: "Sports", question: "How many players does a football (soccer) team have on the pitch?", options: ["9", "10", "11", "12"], answer: 2 },
  { category: "Sports", question: "How many rings are on the Olympic flag?", options: ["4", "5", "6"], answer: 1 },
  { category: "Sports", question: "Which country has won the most FIFA World Cups?", options: ["Germany", "Italy", "Brazil", "Argentina"], answer: 2 },
  { category: "Sports", question: "In tennis, what is a score of zero called?", options: ["Nil", "Love", "Zero", "Duck"], answer: 1 },
  { category: "Sports", question: "How long is a marathon?", options: ["40 km", "42.195 km", "45 km"], answer: 1 },
  { category: "Sports", question: "Which sport is played with a shuttlecock?", options: ["Squash", "Badminton", "Table tennis", "Volleyball"], answer: 1 },
  { category: "Sports", question: "How many points is a basketball shot from beyond the arc worth?", options: ["2", "3", "4"], answer: 1 },
  { category: "Sports", question: "Which city hosted the 2016 Summer Olympics?", options: ["London", "Tokyo", "Rio de Janeiro", "Beijing"], answer: 2 },

  // Space
  { category: "Space", question: "Which planet has the most known moons?", options: ["Jupiter", "Saturn", "Uranus", "Neptune"], answer: 1 },
  { category: "Space", question: "Which planet is closest to the Sun?", options: ["Venus", "Mercury", "Mars"], answer: 1 },
  { category: "Space", question: "Who was the first person to walk on the Moon?", options: ["Buzz Aldrin", "Yuri Gagarin", "Neil Armstrong", "John Glenn"], answer: 2 },
  { category: "Space", question: "Which planet is known as the Red Planet?", options: ["Mars", "Jupiter", "Venus", "Mercury"], answer: 0 },
  { category: "Space", question: "What is the largest planet in our solar system?", options: ["Saturn", "Neptune", "Jupiter", "Earth"], answer: 2 },
  { category: "Space", question: "Which galaxy do we live in?", options: ["Andromeda", "Milky Way", "Triangulum"], answer: 1 },
  { category: "Space", question: "Roughly how long does sunlight take to reach Earth?", options: ["8 seconds", "8 minutes", "8 hours"], answer: 1 },
  { category: "Space", question: "Which planet spins on its side?", options: ["Neptune", "Uranus", "Saturn", "Venus"], answer: 1 },

  // Art
  { category: "Art", question: "Who painted “The Starry Night”?", options: ["Claude Monet", "Vincent van Gogh", "Pablo Picasso", "Salvador Dalí"], answer: 1 },
  { category: "Art", question: "Who painted the “Mona Lisa”?", options: ["Michelangelo", "Raphael", "Leonardo da Vinci", "Botticelli"], answer: 2 },
  { category: "Art", question: "Which art movement is Salvador Dalí best known for?", options: ["Cubism", "Surrealism", "Impressionism", "Pop Art"], answer: 1 },
  { category: "Art", question: "What are the primary colours in traditional colour theory?", options: ["Red, yellow, blue", "Red, green, blue", "Orange, green, purple"], answer: 0 },
  { category: "Art", question: "Who sculpted the marble statue “David” in Florence?", options: ["Donatello", "Michelangelo", "Auguste Rodin"], answer: 1 },
  { category: "Art", question: "In which city is the Louvre museum?", options: ["Rome", "Madrid", "Paris", "London"], answer: 2 },
  { category: "Art", question: "Who painted “Guernica”?", options: ["Joan Miró", "Pablo Picasso", "Francisco Goya", "Diego Velázquez"], answer: 1 },
  { category: "Art", question: "Which artist made the “Campbell's Soup Cans” series?", options: ["Roy Lichtenstein", "Andy Warhol", "Keith Haring", "Jackson Pollock"], answer: 1 },

  // Science
  { category: "Science", question: "What is the chemical symbol for gold?", options: ["Ag", "Au", "Gd", "Go"], answer: 1 },
  { category: "Science", question: "Which gas do plants absorb from the air?", options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Helium"], answer: 2 },
  { category: "Science", question: "What is the largest mammal on Earth?", options: ["African elephant", "Blue whale", "Giraffe", "Sperm whale"], answer: 1 },
  { category: "Science", question: "At sea level, water boils at what temperature?", options: ["90 °C", "100 °C", "120 °C"], answer: 1 },
  { category: "Science", question: "How many bones are in the adult human body?", options: ["186", "206", "226", "246"], answer: 1 },
  { category: "Science", question: "Which part of the cell holds most of its DNA?", options: ["Ribosome", "Nucleus", "Cell membrane", "Cytoplasm"], answer: 1 },
  { category: "Science", question: "Which force keeps us on the ground?", options: ["Magnetism", "Gravity", "Friction"], answer: 1 },
  { category: "Science", question: "What is the hardest natural substance?", options: ["Gold", "Iron", "Diamond", "Quartz"], answer: 2 },
];
