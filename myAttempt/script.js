document.getElementById("input").addEventListener("click", function uniConvert (input) {
  const result = document.getElementById("result");

  if (typeof input !== 'string' || input.length === 0) {
    return null;
    result.textContent = "Invalid Input";
  }

  let res = input.charCodeAt(0);
  result.textContent = `The Unicode value of ${input} is: ${res}`;
  result.style.color = "white";
});
