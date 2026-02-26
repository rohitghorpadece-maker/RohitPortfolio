const form = document.getElementById("feedbackForm");
const successMsg = document.getElementById("successMsg");
const feedbackList = document.getElementById("feedbackList");

function loadFeedback() {
    const data = JSON.parse(localStorage.getItem("rohitFeedback")) || [];
    feedbackList.innerHTML = "";

    data.forEach((item, index) => {
        const li = document.createElement("li");
        li.innerHTML = item.name + " (" + item.email + ") : " + item.message +
        ' <button onclick="deleteFeedback(' + index + ')">Delete</button>';
        feedbackList.appendChild(li);
    });
}

function deleteFeedback(index) {
    const data = JSON.parse(localStorage.getItem("rohitFeedback")) || [];
    data.splice(index, 1);
    localStorage.setItem("rohitFeedback", JSON.stringify(data));
    loadFeedback();
}

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name === "") {
        alert("Name cannot be empty");
        return;
    }

    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!email.match(emailPattern)) {
        alert("Enter a valid email");
        return;
    }

    const data = JSON.parse(localStorage.getItem("rohitFeedback")) || [];
    data.push({ name, email, message });
    localStorage.setItem("rohitFeedback", JSON.stringify(data));

    successMsg.textContent = "Feedback submitted successfully!";
    form.reset();
    loadFeedback();
});

loadFeedback();
