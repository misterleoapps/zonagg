// Avatares originales de Zona GG (Novaline Games). fondo = CSS del círculo, svg = dibujo 100x100.
// Los gratis también están listados en firestore.rules (avatarOk). Los exclusivos se dan en compras/{uid}.avatares.
const ojos = (x1, x2, y, c, r = 5) => `<circle cx="${x1}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x2}" cy="${y}" r="${r}" fill="${c}"/>`;
const audifonos = (c, c2) => `<path d="M19 54V48a31 31 0 0 1 62 0v6" fill="none" stroke="${c}" stroke-width="6"/><rect x="11" y="48" width="14" height="24" rx="7" fill="${c2}"/><rect x="75" y="48" width="14" height="24" rx="7" fill="${c2}"/>`;

export const AVATARES = {
  robot: { nombre: "Robot", fondo: "#0E3B46", svg: `
    <path d="M50 26V14" stroke="#9FE8F5" stroke-width="4"/><circle cx="50" cy="12" r="5" fill="#FFD23F"/>
    <rect x="14" y="44" width="10" height="20" rx="4" fill="#5FB8C9"/><rect x="76" y="44" width="10" height="20" rx="4" fill="#5FB8C9"/>
    <rect x="22" y="26" width="56" height="54" rx="14" fill="#9FE8F5"/><rect x="29" y="36" width="42" height="22" rx="9" fill="#08222A"/>
    ${ojos(41, 59, 47, "#39FF14")}<path d="M38 69h24M44 65v8M50 65v8M56 65v8" stroke="#2D7F90" stroke-width="3" stroke-linecap="round"/>` },
  gato: { nombre: "Gato gamer", fondo: "#3A1F5C", svg: `
    <path d="M25 46L24 18 44 30M75 46L76 18 56 30" fill="#FF9F43" stroke="#FF9F43" stroke-width="4" stroke-linejoin="round"/><path d="M29 32l1-7 6 5zM71 32l-1-7-6 5z" fill="#FFD3E0"/>
    <ellipse cx="50" cy="56" rx="31" ry="28" fill="#FF9F43"/><path d="M50 29v11M41 31l2 9M59 31l-2 9" stroke="#D9722E" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="50" cy="68" rx="14" ry="10" fill="#FFF1DE"/><ellipse cx="38" cy="54" rx="5" ry="7" fill="#1B1030"/><ellipse cx="62" cy="54" rx="5" ry="7" fill="#1B1030"/><circle cx="40" cy="51" r="2" fill="#fff"/><circle cx="64" cy="51" r="2" fill="#fff"/>
    <path d="M46 62h8l-4 5z" fill="#E8486B"/><path d="M43 70q4 4 7-2 3 6 7 2" fill="none" stroke="#7A3A16" stroke-width="2.5" stroke-linecap="round"/>${audifonos("#39FF14", "#1FB805")}` },
  zorro: { nombre: "Zorro", fondo: "#12463A", svg: `
    <path d="M20 52L18 16 43 32H57L82 16 80 52 50 86z" fill="#FF6B35" stroke="#FF6B35" stroke-width="4" stroke-linejoin="round"/><path d="M24 34l0-9 9 7zM76 34l0-9-9 7z" fill="#33161A"/>
    <path d="M20 54q18-3 26 14l4 18zM80 54q-18-3-26 14l-4 18z" fill="#FFF4EA"/><path d="M31 48l13 5-9 4zM69 48l-13 5 9 4z" fill="#1A1A1A"/><circle cx="50" cy="81" r="6" fill="#1A1A1A"/>` },
  calavera: { nombre: "Calavera", fondo: "#4A1026", svg: `
    <path d="M50 16c-20 0-33 13-33 31 0 11 5 18 13 22v13h40V69c8-4 13-11 13-22 0-18-13-31-33-31z" fill="#F4F1E8"/>
    <path d="M25 48q11-8 20 0-1 14-11 13-9-1-9-13zM75 48q-11-8-20 0 1 14 11 13 9-1 9-13z" fill="#1B0A12"/>${ojos(36, 64, 53, "#FF3860", 3.5)}
    <path d="M50 59l-5 9h10z" fill="#1B0A12"/><path d="M40 73v9M50 73v9M60 73v9" stroke="#1B0A12" stroke-width="3"/>` },
  fantasma: { nombre: "Fantasma", fondo: "#26306E", svg: `
    <path d="M22 84V48a28 28 0 0 1 56 0v36l-9-8-10 8-9-8-9 8-10-8z" fill="#EAF0FF"/><ellipse cx="40" cy="47" rx="5" ry="8" fill="#26306E"/><ellipse cx="60" cy="47" rx="5" ry="8" fill="#26306E"/>
    <ellipse cx="50" cy="64" rx="6" ry="5" fill="#26306E"/><circle cx="31" cy="59" r="4" fill="#FFB3C7"/><circle cx="69" cy="59" r="4" fill="#FFB3C7"/>` },
  alien: { nombre: "Alien", fondo: "#2B1055", svg: `
    <path d="M35 28L26 14M65 28l9-14" stroke="#7CF25C" stroke-width="4" stroke-linecap="round"/>${ojos(26, 74, 13, "#FF5CD6")}
    <path d="M50 22c-21 0-33 13-33 28 0 19 18 36 33 36s33-17 33-36c0-15-12-28-33-28z" fill="#7CF25C"/><ellipse cx="35" cy="52" rx="9" ry="13" transform="rotate(-24 35 52)" fill="#12081F"/><ellipse cx="65" cy="52" rx="9" ry="13" transform="rotate(24 65 52)" fill="#12081F"/>
    <circle cx="33" cy="46" r="3" fill="#fff"/><circle cx="63" cy="46" r="3" fill="#fff"/><path d="M43 74q7 5 14 0" fill="none" stroke="#2F8A1C" stroke-width="3" stroke-linecap="round"/>` },
  panda: { nombre: "Panda", fondo: "#7A2E12", svg: `
    <circle cx="26" cy="29" r="12" fill="#1C1C22"/><circle cx="74" cy="29" r="12" fill="#1C1C22"/><ellipse cx="50" cy="54" rx="33" ry="30" fill="#FAFAFA"/>
    <ellipse cx="36" cy="52" rx="9" ry="11" transform="rotate(25 36 52)" fill="#1C1C22"/><ellipse cx="64" cy="52" rx="9" ry="11" transform="rotate(-25 64 52)" fill="#1C1C22"/>${ojos(37, 63, 51, "#fff", 3.5)}
    <ellipse cx="50" cy="64" rx="5" ry="3.5" fill="#1C1C22"/><path d="M42 71q8 6 16 0" fill="none" stroke="#1C1C22" stroke-width="3" stroke-linecap="round"/>` },
  slime: { nombre: "Slime tóxico", fondo: "#5B1247", svg: `
    <path d="M16 50c0-12 9-16 14-15 1-12 12-17 20-14 8-6 21-1 22 10 9 0 14 8 12 17v24q0 7-6 7t-6-7v-3q0-5-5-5t-5 5v13q0 7-6 7t-6-7V71q0-5-5-5t-5 5v5q0 7-6 7t-6-7v-3q0-4-3-4-9-2-9-19z" fill="#C6F432"/>
    <circle cx="50" cy="44" r="13" fill="#fff"/><circle cx="52" cy="45" r="7" fill="#5B1247"/><circle cx="55" cy="42" r="2.5" fill="#fff"/><path d="M36 60q14 7 28 0" fill="none" stroke="#5B1247" stroke-width="3.5" stroke-linecap="round"/><path d="M42 62.5l3 5 3-4z" fill="#fff"/>
    <circle cx="27" cy="46" r="3" fill="#8FB814"/><circle cx="73" cy="42" r="4" fill="#8FB814"/><circle cx="18" cy="22" r="4" fill="#C6F432"/><circle cx="82" cy="20" r="3" fill="#C6F432"/>` },

  dragon: { nombre: "Dragón de fuego", exclusivo: true, fondo: "radial-gradient(circle at 50% 30%,#FF8A00,#7A0A00)", svg: `
    <path d="M32 34Q17 27 17 8 31 15 42 27zM68 34Q83 27 83 8 69 15 58 27z" fill="#FFE29A"/><path d="M22 50L8 42l5 17-6 9 17 3zM78 50l14-8-5 17 6 9-17 3z" fill="#A3121F"/>
    <path d="M50 22c-18 0-29 11-29 27 0 13 9 18 11 28 2 8 9 12 18 12s16-4 18-12c2-10 11-15 11-28 0-16-11-27-29-27z" fill="#E0202F"/><path d="M50 22l7 12-7 13-7-13z" fill="#FFB52E"/>
    <path d="M28 46l17 7q-4 9-11 6-5-3-6-13zM72 46l-17 7q4 9 11 6 5-3 6-13z" fill="#FFF25C"/><path d="M37 50v9M63 50v9" stroke="#2A0508" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M42 70l3 4M58 70l-3 4" stroke="#5E0912" stroke-width="4" stroke-linecap="round"/><path d="M36 79q14 6 28 0l-4 7-4-5-6 5-6-5-4 5z" fill="#fff"/>` },
  ninja: { nombre: "Ninja sombra", exclusivo: true, fondo: "radial-gradient(circle at 50% 30%,#B13CFF,#1A0636)", svg: `
    <path d="M74 40l20-9-6 13 8 10-22-3z" fill="#FF2E63"/><circle cx="50" cy="52" r="33" fill="#17151F"/><path d="M19 41q31-12 62 0v9q-31-12-62 0z" fill="#FF2E63"/><path d="M50 31l8 7-8 7-8-7z" fill="#E9ECF5"/>
    <path d="M23 51q27-9 54 0-1 15-27 15T23 51z" fill="#F1BE94"/><path d="M29 53l16 4q-3 7-9 6-6-2-7-10zM71 53l-16 4q3 7 9 6 6-2 7-10z" fill="#fff"/>${ojos(39, 61, 58, "#7A1BFF", 3.5)}
    <path d="M27 50l18 5M73 50l-18 5" stroke="#17151F" stroke-width="4" stroke-linecap="round"/><path d="M30 74q20 8 40 0" fill="none" stroke="#35304A" stroke-width="3"/>` },
  astronauta: { nombre: "Astronauta", exclusivo: true, fondo: "radial-gradient(circle at 30% 25%,#3E6BFF,#050A2B 75%)", svg: `
    <circle cx="15" cy="30" r="2" fill="#fff"/><circle cx="84" cy="22" r="2.5" fill="#FFE66D"/><circle cx="88" cy="70" r="1.8" fill="#fff"/><path d="M22 100q0-19 28-19t28 19z" fill="#D7DEEE"/>
    <rect x="12" y="42" width="12" height="22" rx="5" fill="#FF7A1A"/><rect x="76" y="42" width="12" height="22" rx="5" fill="#FF7A1A"/><circle cx="50" cy="52" r="34" fill="#F5F8FF"/><rect x="24" y="34" width="52" height="37" rx="18" fill="#0C1240"/>
    <path d="M24 53a18 18 0 0 1 18-19h16a18 18 0 0 1 18 19q-26 12-52 0z" fill="#22D3EE"/><path d="M33 47q3-7 11-7" fill="none" stroke="#E6FDFF" stroke-width="5" stroke-linecap="round"/><path d="M62 62l3-5 3 5-3 4z" fill="#FFE66D"/><rect x="42" y="88" width="16" height="7" rx="3" fill="#39FF14"/>` },
  samurai: { nombre: "Samurái dorado", exclusivo: true, fondo: "radial-gradient(circle at 50% 30%,#2DD4A7,#032B25)", svg: `
    <path d="M50 30C31 30 20 21 21 6c8 9 18 12 29 13 11-1 21-4 29-13 1 15-10 24-29 24z" fill="#FFD23F"/><path d="M13 62q-2-37 37-38 39 1 37 38l-13 7V48H26v21z" fill="#A5182B"/><path d="M15 54l12 3M14 62l12 3M85 54l-12 3M86 62l-12 3" stroke="#FFD23F" stroke-width="3"/>
    <path d="M26 45h48v20q-3 22-24 25-21-3-24-25z" fill="#22222C"/><path d="M24 41q26-9 52 0v7q-26-8-52 0z" fill="#FFD23F"/><path d="M31 52l15 6q-4 5-9 3-5-2-6-9zM69 52l-15 6q4 5 9 3 5-2 6-9z" fill="#7DFFE0"/>
    <path d="M50 59l-4 9h8z" fill="#3A3A48"/><path d="M34 73q16-7 32 0l-3 8q-13-5-26 0z" fill="#A5182B"/><path d="M40 72v7M50 70v7M60 72v7" stroke="#F4F1E8" stroke-width="3"/><circle cx="50" cy="31" r="5" fill="#A5182B"/>` },
  rey: { nombre: "Rey calavera", exclusivo: true, fondo: "radial-gradient(circle at 50% 30%,#FFCE3A,#5C2A00)", svg: `
    <path d="M50 28c-19 0-30 11-30 27 0 10 5 16 12 20v14h36V75c7-4 12-10 12-20 0-16-11-27-30-27z" fill="#FFFDF5"/><path d="M26 54q11-8 20 1-2 13-11 12-9-2-9-13zM74 54q-11-8-20 1 2 13 11 12 9-2 9-13z" fill="#1F0D33"/>${ojos(36, 64, 59, "#C04DFF", 4)}
    <path d="M50 65l-4 8h8z" fill="#1F0D33"/><path d="M41 79v10M50 79v10M59 79v10" stroke="#1F0D33" stroke-width="3"/><path d="M20 40L15 13l19 12L50 7l16 18 19-12-5 27q-30-10-60 0z" fill="#FFC21A" stroke="#8A4B00" stroke-width="2" stroke-linejoin="round"/>
    <circle cx="50" cy="26" r="5" fill="#E0202F"/><circle cx="31" cy="31" r="3.5" fill="#22D3EE"/><circle cx="69" cy="31" r="3.5" fill="#22D3EE"/>` },
  lobo: { nombre: "Lobo neón", exclusivo: true, fondo: "radial-gradient(circle at 50% 30%,#00E5FF,#06123A)", svg: `
    <path d="M22 50L20 9 43 29H57L80 9 78 50l9 10-12 3 1 10-13 1-13 16-13-16-13-1 1-10-12-3z" fill="#3B4A78" stroke="#0A1230" stroke-width="2" stroke-linejoin="round"/><path d="M27 31l-1-11 10 9zM73 31l1-11-10 9z" fill="#FF4FD8"/>
    <path d="M50 34l8 21 10 9-8 9-10 15-10-15-8-9 10-9z" fill="#C9D6FF"/><path d="M27 47l17 8-11 5zM73 47l-17 8 11 5z" fill="#39FF14"/><path d="M43 70h14l-7 9z" fill="#0A1230"/><path d="M44 36l6-8 6 8-6 9z" fill="#00E5FF"/>` }
};
