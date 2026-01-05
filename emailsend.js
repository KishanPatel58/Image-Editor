const uname = document.getElementById("Name")
const uemail = document.getElementById("Email")
const message = document.getElementById("Message")

document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const username = uname.value
    const emails = uemail.value
    const usermessage = message.value
    var templateParams = {
        from_name: username,
        from_email: emails,
        message: usermessage,
    };

    emailjs.send('service_2849nyj', 'template_8g2r6oz', templateParams).then(
        (response) => {
            alert('Email Send SUCCESSFULLY! ✅', response.status, response.text);
            uname.value = ""
            uemail.value = ""
            message.value = ""
        },
        (error) => {
            alert('FAILED...', error);
        },
    );
});
