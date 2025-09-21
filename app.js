function checkPalindrome() {
  var text = document.getElementById("text-input").value;

  // change to lowercase for easy checking
  var simpleText = text.toLowerCase();

  // reverse the text
  var reversedText = simpleText.split("").reverse().join("");


  var result = document.getElementById("result");

  if (text === "") {
    result.textContent = "Please enter a word.";
    result.className = "error";
  } else if (simpleText === reversedText) {
    result.textContent = text + " is a Palindrome!";
    result.className = "success";
  } else {
    result.textContent = text + " is not a Palindrome!";
    result.className = "error";
  }
}