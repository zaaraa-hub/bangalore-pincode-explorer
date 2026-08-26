const form = document.querySelector("#searchForm");
const input = document.querySelector("#pincode");
const result = document.querySelector("#result");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const pincode = input.value.trim();
  result.textContent = "Searching...";
  try {
    const response = await fetch(`http://localhost:3000/api/pincode/${pincode}`);
    const data = await response.json();
    if (!response.ok) throw new Error(data.error);
    if (!data.areas.length) {
      result.textContent = `No area found for ${pincode}.`;
      return;
    }
    result.innerHTML = `<strong>${data.pincode}</strong><ul>${data.areas.map(a => `<li>${a}</li>`).join("")}</ul>`;
  } catch (error) {
    result.textContent = error.message || "Unable to reach the API.";
  }
});
