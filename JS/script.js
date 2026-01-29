document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  const result = document.getElementById("result");
  const greeting = document.getElementById("greeting");
  const currentTimeEl = document.getElementById("currentTime");

  // ================= PROMPT WELCOME =================
  let userResponse = prompt("Welcome to AITECH Company! What is your name?");

  if (userResponse === null || userResponse.trim() === "") {
    userResponse = "Guest";
  }

  greeting.textContent = `Hi, ${userResponse} 👋 Welcome to AITECH!`;

  // ================= CURRENT TIME =================
  function getCurrentTime() {
    const now = new Date();
    return now.toLocaleString("id-ID", {
      dateStyle: "full",
      timeStyle: "medium",
    });
  }

  // ================= SUBMIT MESSAGE =================
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const birth = document.getElementById("birth").value;
    const message = document.getElementById("message").value;
    const gender = document.querySelector(
      'input[name="gender"]:checked'
    ).value;

    // tampilkan hasil form
    result.innerHTML = `
      <strong>Nama:</strong> ${name}<br>
      <strong>Tanggal Lahir:</strong> ${birth}<br>
      <strong>Jenis Kelamin:</strong> ${gender}<br>
      <strong>Pesan:</strong> ${message}
    `;

    // tampilkan current time
    currentTimeEl.innerHTML = `<strong>Current Time:</strong> ${getCurrentTime()}`;

    // update greeting di home sesuai input form
    greeting.textContent = `Hi, ${name} 👋`;

    form.reset();
  });
});
