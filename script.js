let qrcode = new QRCode(document.getElementById("qrcode"), {
  width: 200,
  height: 200,
});

function generateQR() {
  const text = document.getElementById("textInput").value.trim();
  if (!text) {
    alert("Por favor, ingresa un texto.");
    return;
  }
  qrcode.clear();
  qrcode.makeCode(text);
}