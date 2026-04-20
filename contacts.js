// === DONNÉES ===

const contacts = [
  { nom: "Alice Martin",   email: "alice@example.com",  telephone: "06 11 22 33 44", entreprise: "TechCorp"   },
  { nom: "Bob Dupont",     email: "bob@example.com",    telephone: "06 55 66 77 88", entreprise: "Innovate SA" },
  { nom: "Claire Bernard", email: "claire@example.com", telephone: "07 99 00 11 22", entreprise: "DataLab"     },
];

// === LOGIQUE ===

function afficherContacts(contacts) {
  contacts.forEach((c, i) => {
    console.log(`\n--- Contact ${i + 1} ---`);
    console.log(`Nom        : ${c.nom}`);
    console.log(`Email      : ${c.email}`);
    console.log(`Téléphone  : ${c.telephone}`);
    console.log(`Entreprise : ${c.entreprise}`);
  });
}

function validerEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

function rechercherParEmail(email) {
  return contacts.find(c => c.email === email) || null;
}

afficherContacts(contacts);
console.log(validerEmail("bob@example.com"));  // true
console.log(validerEmail("email-invalide"));    // false
