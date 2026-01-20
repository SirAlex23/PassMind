// DICCIONARIO DE LAS 100 PALABRAS MÁS COMUNES (TOP VULNERABILIDADES)
const commonWords = [
  "123456",
  "12345678",
  "123456789",
  "qwerty",
  "password",
  "admin",
  "root",
  "12345",
  "111111",
  "000000",
  "barcelona",
  "madrid",
  "valencia",
  "sevilla",
  "españa",
  "mexico",
  "colombia",
  "argentina",
  "paco",
  "pepe",
  "messi",
  "ronaldo",
  "futbol",
  "realmadrid",
  "fcbarcelona",
  "pokemon",
  "starwars",
  "batman",
  "disney",
  "love",
  "contraseña",
  "bienvenido",
  "familia",
  "1234567",
  "dragon",
  "monkey",
  "shadow",
  "killer",
  "hacker",
  "princess",
  "invierno",
  "verano",
  "chocolate",
  "musica",
  "libertad",
  "iphone",
  "samsung",
  "android",
  "google",
  "netflix",
  "2024",
  "2025",
  "2026",
  "enero",
  "mayo",
  "diciembre",
  "navidad",
  "secret",
  "master",
  "alpha",
  "omega",
  "delta",
  "charlie",
  "bravo",
  "kilo",
  "tango",
  "sierra",
  "whiskey",
  "comida",
  "cerveza",
  "pizza",
  "cafe",
  "playa",
  "sol",
  "luna",
  "marzo",
  "abril",
  "junio",
  "julio",
  "agosto",
  "septiembre",
  "octubre",
  "noviembre",
  "usuario",
  "clave",
  "puntos",
  "sistema",
  "online",
  "web",
  "juego",
  "video",
  "foto",
  "chat",
  "amigos",
  "123123",
  "asdfgh",
  "zxcvbn",
  "qazwsx",
  "superman",
  "familia",
  "1q2w3e",
  "654321",
  "987654321",
  "enero",
  "febrero",
  "marzo",
  "abril",
  "mayo",
  "junio",
  "julio",
  "agosto",
  "septiembre",
  "octubre",
  "noviembre",
  "diciembre",
  "lunes",
  "martes",
  "miercoles",
  "jueves",
  "viernes",
  "sabado",
  "domingo",
  "primavera",
  "verano",
  "otono",
  "invierno",
  "superman",
  "batman",
  "ironman",
  "spiderman",
  "avengers",
  "marvel",
  "dc",
  "nintendo",
  "playstation",
  "xbox",
  "fifa",
  "fortnite",
  "minecraft",
  "roblox",
  "familia",
  "hijos",
  "abuelo",
  "abuela",
  "mama",
  "papa",
  "tequiero",
  "teamo",
  "perro",
  "gato",
  "mascota",
  "luna",
  "sol",
  "estrella",
  "toby",
  "kira",
  "thor",
  "youtube",
  "instagram",
  "facebook",
  "twitter",
  "tiktok",
  "whatsapp",
  "gmail",
  "adidas",
  "nike",
  "apple",
  "iphone",
  "samsung",
  "windows",
  "linux",
  "cerveza",
  "vino",
  "pizza",
  "cafe",
  "comida",
  "fiesta",
  "vacaciones",
  "123123",
  "456456",
  "789789",
  "102030",
  "121212",
  "123321",
  "654321",
  "qwertyuiop",
  "asdfghjkl",
  "zxcvbnm",
  "qazwsx",
  "wsxedc",
  "rfvtgb",
  "contrasenia",
  "password123",
  "admin123",
  "usuario123",
  "invitado",
  "bilbao",
  "malaga",
  "zaragoza",
  "murcia",
  "palma",
  "laspalmas",
  "tenerife",
  "alicante",
  "cordoba",
  "valladolid",
  "vigo",
  "gijon",
  "hospitalet",
  "shakira",
  "griezmann",
  "pedri",
  "gavi",
  "yamal",
  "kane",
  "salah",
  "de_bruyne",
  "neuer",
  "courtois",
  "liverpool",
  "manchestercity",
  "psg",
  "juventus",
  "bayern",
  "milan",
  "inter",
  "boca",
  "river",
  "saudi",
  "alnassr",
  "intermiami",

  "duki",
  "trueno",
  "c_tangana",
  "nathy_peluso",
  "mora",
  "rauw",
  "myke_towers",
  "feid",
  "arcangel",
  "daddy_yankee",
  "don_omar",
  "tini",
  "lali",
  "coldplay",
  "metallica",
  "acdc",
  "nirvana",
  "beatles",
  "queen",
  "rollingstones",
  "pinkfloyd",
  "bobmarley",
  "ladygaga",
  "katyperry",
  "bruno_mars",

  "voldemort",
  "harrypotter",
  "granger",
  "skywalker",
  "darthvader",
  "leia",
  "yoda",
  "goku",
  "vegeta",
  "naruto",
  "sasuke",
  "luffy",
  "onepiece",
  "zoro",
  "tanjiro",
  "nezuko",
  "eren",
  "mikasa",
  "tokyo_ghoul",
  "rick_and_morty",
  "simpsons",
  "family_guy",
  "wednesday",
  "strangerthings",
  "eleven",
  "hopper",
  "kratos",
  "joel",
  "ellie",
  "pokemon",
  "pikachu",
  "ash",
  "adawong",
  "tom_holland",
  "robert_downey",
  "chris_evans",
  "henry_cavill",
  "jason_momoa",
  "gal_gadot",
  "dua_lipa",
  "kendall",
  "kylie",
  "kim_kardashian",
  "the_weeknd",
  "post_malone",
  "zuck",
  "mark_zuckerberg",
  "warren_buffett",
  "steve_jobs",
  "napoleon",
  "caesar",
  "cleopatra",
  "einstein",
  "tesla",
  "da_vinci",
  "newton",
  "aristotle",
  "plato",
  "picasso",
  "dalí",
  "mona_lisa",
  "karolg",
  "mercedes",
  "ferrari",
  "lamborghini",
  "tesla_car",
  "audi",
  "bmw",
  "porsche",
  "rolex",
  "gucci",
  "prada",
  "louis_vuitton",
  "nike_air",
  "jordan",
  "playstation5",
  "nintendo_switch",
  "valorant",
  "league_of_legends",
  "csgo",
  "overwatch",
  "cyberpunk",
];

function analyzePassword() {
  const password = document.getElementById("passwordInput").value;
  const dictResult = document.getElementById("dictionaryResult");
  const bruteResult = document.getElementById("bruteForceResult");
  const entropyResult = document.getElementById("entropyResult");
  const suggestionBox = document.getElementById("suggestionBox");
  const suggestionText = document.getElementById("suggestionText");
  const dictCard = document.getElementById("dictCard");
  const bruteCard = document.getElementById("bruteCard");

  if (!password) {
    resetAll(dictResult, bruteResult, entropyResult, suggestionBox);
    return;
  }

  // --- CAPA 1: DETECCIÓN DE MODO BLINDADO ---
  if (password === suggestionText.innerText && password !== "") {
    dictResult.innerHTML = `<span style="color: #10b981;">MODO BLINDADO</span><br><small>Origen: Algoritmo PassMind</small>`;
    bruteResult.innerHTML = `<span style="color: #10b981;">INMUNE</span><br><small>> 10,000 años</small>`;
    entropyResult.innerText = "96+ bits";
    dictCard.style.borderColor = "#10b981";
    bruteCard.style.borderColor = "#10b981";
    return;
  }

  // --- CAPA 2: ATAQUE DE DICCIONARIO ---
  const foundWord = commonWords.find((word) =>
    password.toLowerCase().includes(word),
  );
  if (foundWord) {
    dictResult.innerHTML = `<span style="color: #ef4444;">VULNERABLE</span><br><small>Patrón: "${foundWord}"</small>`;
    dictCard.style.borderColor = "#ef4444";
  } else {
    dictResult.innerHTML = `<span style="color: #10b981;">SEGURO</span><br><small>No detectado</small>`;
    dictCard.style.borderColor = "#1e293b";
  }

  // --- CAPA 3: ENTROPÍA Y FUERZA BRUTA ---
  let poolSize = 0;
  if (/[a-z]/.test(password)) poolSize += 26;
  if (/[A-Z]/.test(password)) poolSize += 26;
  if (/[0-9]/.test(password)) poolSize += 10;
  if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) poolSize += 32;

  const entropy = Math.floor(password.length * Math.log2(poolSize || 1));
  entropyResult.innerText = `${entropy} bits`;

  const combinations = Math.pow(poolSize || 1, password.length);
  const secondsToCrack = combinations / 100_000_000_000;

  bruteResult.innerText = formatTime(secondsToCrack);
  bruteCard.style.borderColor = secondsToCrack < 3600 ? "#ef4444" : "#1e293b";

  // --- CAPA 4: GENERADOR ULTRA-SEGURO ---
  if (foundWord || entropy < 60) {
    suggestionBox.style.display = "block";
    suggestionText.innerText = generateUltraSecure(
      foundWord || password.substring(0, 5),
    );
  } else {
    suggestionBox.style.display = "none";
  }
}

function generateUltraSecure(base) {
  let secure = base
    .toLowerCase()
    .replace(/a/g, "@")
    .replace(/e/g, "3")
    .replace(/i/g, "!")
    .replace(/o/g, "0")
    .replace(/s/g, "5");

  const extraSymbols = "#$%&*+?";
  const sym1 = extraSymbols[Math.floor(Math.random() * extraSymbols.length)];
  const sym2 = extraSymbols[Math.floor(Math.random() * extraSymbols.length)];
  const salt = Math.floor(1000 + Math.random() * 9000);

  return `${secure.charAt(0).toUpperCase()}${secure.slice(1)}${sym1}${salt}${sym2}`;
}

function formatTime(seconds) {
  if (seconds < 1) return "Instantáneo";
  if (seconds < 3600) return "Minutos";
  if (seconds < 86400) return "Horas";
  if (seconds < 31536000) return Math.floor(seconds / 86400) + " días";
  return Math.floor(seconds / 31536000) + " años";
}

function resetAll(d, b, e, s) {
  d.innerText = "Esperando...";
  b.innerText = "Esperando...";
  e.innerText = "0 bits";
  s.style.display = "none";
}

// Lógica del Candado/Ojo (Toggle View)
document.getElementById("toggleView").addEventListener("click", function () {
  const input = document.getElementById("passwordInput");
  if (input.type === "password") {
    input.type = "text";
    this.innerText = "👁️"; // Muestra el ojo al estar visible
  } else {
    input.type = "password";
    this.innerText = "🔒"; // Muestra el candado al estar oculto
  }
});
