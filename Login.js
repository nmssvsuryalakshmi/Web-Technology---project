document.getElementById("formContianer")
   .addEventListener("submit",function data(e) {
     e.preventDefault();
     let email=document.getElementById("email").value;
     let password=document.getElementById("password").value;
     console.log(email);
     console.log(password);
     let userData=JSON.parse(localStorage.getItem("userData"))
       console.log(userData);
     if (userData.email==email && userData.password==password) {
        window.location.href="../Home/Home.html";
     } else {
        alert("Please Enter a vaild Credential!!");
        window.location.reload()
     }
   });