function postAnnouncement() {
  // Get the text from the input box
  var message = document.getElementById("messageInput").value.trim();

  // Check if the user typed something
  if (message === "") {
    alert("Please type a message first!");
    return;
  }

  // Put the text into the outputBox
  var outputBox = document.getElementById("outputBox");
  outputBox.innerText = message;
  outputBox.classList.remove("empty");

  // Trigger the pop animation
  outputBox.classList.remove("pop");
  void outputBox.offsetWidth; // reflow trick to restart animation
  outputBox.classList.add("pop");

  // Clear the input box after posting
  document.getElementById("messageInput").value = "";
}

// Also allow pressing Enter to post
document.getElementById("messageInput").addEventListener("keydown", function (e) {
  if (e.key === "Enter") postAnnouncement();
});