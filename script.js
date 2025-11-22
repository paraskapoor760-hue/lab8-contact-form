document.addEventListener("DOMContentLoaded", function () {

    const firebaseProjectUrl = "https://comp-lab8-paras-default-rtdb.firebaseio.com";

    const form = document.getElementById("contactForm");

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const nameValue = document.getElementById("name").value;
        const emailValue = document.getElementById("email").value;
        const messageValue = document.getElementById("message").value;

        const data = {
            name: nameValue,
            email: emailValue,
            message: messageValue
        };

        fetch(firebaseProjectUrl + "/messages.json", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        })
        .then(response => {
            alert("Thanks for your message. We will get back to you soon!");
            form.reset();
        })
        .catch(error => {
            console.error("Error:", error);
            alert("There was an error. Check the console.");
        });

    });

});
