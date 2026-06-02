const faqButtons =
  document.querySelectorAll(".faq-btn");

faqButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const answer =
      button.nextElementSibling;

    if (
      answer.style.display === "block"
    ) {
      answer.style.display = "none";
    } else {
      answer.style.display = "block";
    }
  });
});

document
  .getElementById("getStarted")
  .addEventListener("click", () => {
    const email =
      document.getElementById("emailInput").value;

    if (email.trim() === "") {
      alert("Please enter your email.");
      return;
    }

    alert(`Welcome! Email: ${email}`);
  });