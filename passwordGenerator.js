const characters = [
  'a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z',
  'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z',
  '0', '1', '2', '3', '4', '5', '6', '7', '8', '9',
  '!', '@', '#', '$', '%', '^', '&', '*', '(', ')', '_', '+', '-', '=', '[', ']', '{', '}', ';', ':', '<', '>', ',', '.', '?'
]
let passwordButton = document.getElementById("passw-btn")
let passOneEl = document.getElementById("passone")
let passTwoEl = document.getElementById("passtwo")
let passwordLength = 15


function getRandomPassword() {
  let password = ""
  for (let i = 0; i < passwordLength; i++) {
    let randomIndex = Math.floor(Math.random() * characters.length)
    password += characters[randomIndex]
  } return password
}
passwordButton.addEventListener("click", function()  {
  passOneEl.textContent = getRandomPassword()
  passTwoEl.textContent = getRandomPassword() 
})


function copyPassword(id) {
  let passwordEl = document.getElementById(id)
  let passwordText = passwordEl.textContent
  if (passwordText === "") {
    return
  }

  navigator.clipboard.writeText(passwordText).then(() => {
    alert("Password copied to clipboard: " + passwordText)
  }).catch(err => {
    console.error("Failed to copy: ", err)
  });
}
