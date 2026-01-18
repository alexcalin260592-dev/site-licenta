document.getElementById("year").textContent = new Date().getFullYear();

const form = document.getElementById("contactForm");
const note = document.getElementById("formNote");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const data = new FormData(form);
  const payload = Object.fromEntries(data.entries());

  const subject = encodeURIComponent(`Cerere ofertă: ${payload.type} - ${payload.topic}`);
  const body = encodeURIComponent(
`Nume: ${payload.name}
Email: ${payload.email}
Tip lucrare: ${payload.type}
Domeniu/temă: ${payload.topic}
Deadline: ${payload.deadline || "-"}
Mesaj:
${payload.message}`
  );

  window.location.href = `mailto:alex_calin26@yahoo.com?subject=${subject}&body=${body}`;
  note.textContent = "Se deschide clientul tău de email cu mesajul precompletat.";
});
