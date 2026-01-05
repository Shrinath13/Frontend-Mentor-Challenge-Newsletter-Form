const form = document.getElementById("form-email");
const dismissBtn = document.getElementById("dismiss-btn");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const formDataEntries = new FormData(form).entries();
  const { email } = Object.fromEntries(formDataEntries);

    if (!email.includes("@") || !email.includes(".")) {
        document.getElementById("error-message").textContent =  "Valid email required";
        document.getElementById("email-address").style.color = "hsl(4, 100%, 67%)";
        document.getElementById("email-address").style.borderColor = "hsl(4, 100%, 67%)";
        document.getElementById("email-address").style.backgroundColor = "hsla(4,100%,67%,0.2)";
        return;
    }else{
       document.getElementById("user-email").textContent = email;
    document.getElementById("first-box").style.display = "none";
    document.getElementById("second-box").style.display = "block";
    }
    
});

dismissBtn.addEventListener("click", () => {
    // console.log("its working");
  document.getElementById("first-box").style.display = "flex";
  document.getElementById("second-box").style.display = "none";
});
