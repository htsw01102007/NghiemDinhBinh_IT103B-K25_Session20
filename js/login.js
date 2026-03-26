function login() {
    event.preventDefault();
    console.log("đã gọi hàm đăng nhập");
    let email=document.getElementById("email").value.trim();
    let password=document.getElementById("password").value.trim();
    let result = user.filter((item)=item.email==email&&item.password==password);
    if (result.lenght==0) {
        document.querySelector(".error-login").style.display="block";
    }else{
        document.querySelector(".error-login").style.display="none";
        alert("yeahhhhhh")
    }
}