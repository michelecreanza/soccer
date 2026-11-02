const qrForm = document.querySelector("#qrForm");
const qrDataInput = document.querySelector("#qrData");
const qrSizeInput = document.querySelector("#qrSize");
const qrImage = document.querySelector("#qrImage");
const downloadLink = document.querySelector("#downloadLink");
const qrStatus = document.querySelector("#status");

function makeQrUrl(data, size) {
  const endpoint = new URL("https://api.qrserver.com/v1/create-qr-code/");
  endpoint.searchParams.set("data", data);
  endpoint.searchParams.set("size", `${size}x${size}`);
  return endpoint.toString();
}

qrForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const destination = qrDataInput.value.trim();
  let parsedUrl;
  try {
    parsedUrl = new URL(destination);
  } catch {
    qrStatus.textContent = "Enter a valid web address beginning with https:// or http://.";
    return;
  }

  if (!["http:", "https:"].includes(parsedUrl.protocol)) {
    qrStatus.textContent = "Only http:// and https:// addresses can be encoded.";
    return;
  }

  const size = Math.min(1000, Math.max(100, Number(qrSizeInput.value) || 200));
  qrSizeInput.value = String(size);
  const imageUrl = makeQrUrl(parsedUrl.toString(), size);
  qrImage.alt = `QR code for ${parsedUrl.toString()}`;
  qrImage.src = imageUrl;
  downloadLink.href = imageUrl;
  qrStatus.textContent = "QR code updated.";
});
