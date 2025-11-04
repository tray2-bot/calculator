function autoCalculate() {
  const expression = document.getElementById("expression").value;
  const resultDiv = document.getElementById("equal");
  const stepsDiv = document.getElementById("steps");

  if (expression.trim() === "") {
    stepsDiv.textContent = "";
    resultDiv.textContent = "equal";
    return;
  }
}
