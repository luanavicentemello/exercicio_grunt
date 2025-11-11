function somar() {
  const n1 = Number(document.getElementById('num1').value);
  const n2 = Number(document.getElementById('num2').value);
  document.getElementById('resultado').innerText = `Resultado: ${n1 + n2}`;
}
