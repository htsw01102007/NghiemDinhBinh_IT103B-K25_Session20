let user = JSON.parse(localStorage.getItem("user")) || [];

function register() {
    event.preventDefault();
    let username = document.getElementById("username").value.trim();
    console.log(username);
    if (username.length==0) {
        showErrorName("tên không được để trống!","block");
        return;
    }
    if (username <3) {
        showErrorName("tên phải nhiều hơn 2 ký tự!","block");
        return;
    }
    document.querySelector(".error-name").style.display = "none";

    let email = document.getElementById("email").value.trim();
    if (!validateEmail(email)) {
        showErrorEmail("email không hợp lệ","block");
        return;
    } else {
        showErrorEmail("","none");
    }

    for (let i = 0; i < user.length; i++) {
        if (user[i].email==email) {
            showErrorEmail("email đã tồn tại!", "block")
        }
        
    }
    showErrorEmail("","none");

    let password = document.getElementById("password").value.trim();
    if (password.length<8) {
        document.querySelector(".error-password").style.display="block"
    }else{
        document.querySelector(".error-password").style.display="none"
    }
    // KTRA MK CS TRÙNG KHỚP KOO
    let confirmPassword = document.getElementById("confirmPassword").value.trim();
    if (password!==confirmPassword) {
        document.querySelector(".error-confirm-password").style.display="block";
    } else{
        document.querySelector(".error-confirm-password").style.display="none";
    }

    let newUser = {
        id: Math.floor(Math.random()*99999)+ new Date().getMilliseconds(),
        name: username,
        email: email,
        password: password
    }
    user.push(newUser);
    localStorage.setItem("user", JSON.stringify(user));
    document.location.href="login.html"
}

// viết hàm show lỗi khi đăng ký với thuộc tính name
function showErrorName(errorName,display) {
    document.querySelector(".error-name").textContent = errorName;
    document.querySelector(".error-name").style.display=display
}

function showErrorEmail(errorName,display) {
    document.querySelector(".error-email").textContent = errorName;
    document.querySelector(".error-email").style.display=display
}

function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(String(email).toLowerCase());
}
