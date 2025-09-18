function validate() {

    var user = document.getElementById("user").value;
    var email = document.getElementById("email").value;
    var password = document.getElementById("password").value;
    var confirmpassword = document.getElementById("confirmpassword").value;
    var result = document.getElementById("result");



    if (user == "" && email == "" && password == "" && confirmpassword == "") {
        result.innerHTML = ("Enter Data In Form");
        return false;
    } else if (user.length < 5 && user.length < 15) {
        result.innerHTML = ("Enter 5-15 caracter in username");
        return false;
    } else if (email.indexOf("@") == -1 || email.indexof(".com") == -1) {
        result.innerHTML = ("Enter Valid email");
        return false;
    } else if (password.length < 8) {
        result.innerHTML = ("Enter 8 caracter pass");
        return false;
    } else if (password != confirmpassword) {
        result.innerHTML = ("Matched pass");
        return false;
    }


}