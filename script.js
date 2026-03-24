function scrollToForm() {
  document.getElementById("form").scrollIntoView({
    behavior: "smooth"
  });
}

// Form Submit
document.getElementById("leadForm").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Thank you! We will contact you soon.");
});