document
   .getElementById("formContianer")
   .addEventListener("submit",function data(e) {
     e.preventDefault();
let name = document.getElementById("name").value;
     let email=document.getElementById("email").value;
     let password=document.getElementById("password").value;
     let number=document.getElementById("number").value;

     let formData ={
        name: name,
        email:email,
        password:password,
        number:number,
     };
     localStorage.setItem("userData",JSON.stringify(formData));
     window.location.href="./Login.html"
   });