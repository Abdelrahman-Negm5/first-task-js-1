function convertDollar(){
    var dollar = document.getElementById("dollar").value;
    var result = document.getElementById("result");
    if (dollar == ""){
        result.innerHTML = "please enter a value";
        return false;
    }else if (isNaN(dollar)){
        result.innerHTML = "please enter a number not text";
        return false;
    }else if (dollar < 0){
        result.innerHTML = "please enter a positive number";
        return false;
    }else if (dollar ==0){
        result.innerHTML = "please enter a number rather than zero";
        return false;
    }else{
        result.innerHTML = dollar *50 + "   " + "Egyptian pound";
        return false;
    }

}