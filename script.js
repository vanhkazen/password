function generatePassword() {
  const length = parseInt(document.getElementById("length").value);
  const includeNumbers = document.getElementById("numbers").checked;
  const includeLower = document.getElementById("lowercase").checked;
  const includeUpper = document.getElementById("uppercase").checked;
  const includeSymbols = document.getElementById("symbols").checked;
  const output = document.getElementById("output");
  const copyButton = document.getElementById("copyButton");

  if (isNaN(length) || length < 1 || length > 16) {
    output.innerText = "Nhập số ký tự từ 1 đến 16!";
    copyButton.classList.add("hidden");
    return;
  }

  let charset = "";
  if (includeNumbers) charset += "0123456789";
  if (includeLower) charset += "abcdefghijklmnopqrstuvwxyz";
  if (includeUpper) charset += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  if (includeSymbols) charset += "!@#$%^&*";

  if (charset.length === 0) {
    output.innerText = "Chọn ít nhất 1 loại ký tự!";
    copyButton.classList.add("hidden");
    return;
  }

  output.innerText = "Đang tạo mật khẩu...";
  output.classList.add("loading");
  copyButton.classList.add("hidden");

  setTimeout(() => {
    let password = "";
    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * charset.length);
      password += charset[randomIndex];
    }
    output.innerText = password;
    output.classList.remove("loading");
    copyButton.classList.remove("hidden");
  }, 1000);
}

function copyPassword() {
  const output = document.getElementById("output");
  const text = output.innerText;

  if (
    !text ||
    text === 'Nhấn "Tạo Password"' ||
    text.includes("Đang tạo") ||
    text.includes("Chọn ít nhất") ||
    text.includes("Nhập số ký tự")
  ) {
    output.innerText = "Không có gì để sao chép!";
    return;
  }

  navigator.clipboard.writeText(text)
    .then(() => {
      const oldText = output.innerText;
      output.innerText = "Đã sao chép!";
      setTimeout(() => {
        output.innerText = oldText;
      }, 1500);
    })
    .catch(() => {
      output.innerText = "Sao chép thất bại!";
    });
}