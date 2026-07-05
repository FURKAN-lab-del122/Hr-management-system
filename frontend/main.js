    function login() {
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;   
    let message = document.getElementById("message");        

    

    if (username==="furkan" && password ==="12345") {
        message.style.color = "green";
        message.innerText = "Başarıyla giriş yaptınız";
    
        window.location.href = "Employee.html";

    } else {
        message.style.color = "red";
        message.innerText = "Hatalı kullanıcı adı veya şifre";
    }    
      
}






