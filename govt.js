function loginGovt(){

    const name =
    document.getElementById("govtName").value

    const password =
    document.getElementById("govtPassword").value

    const govtId =
    document.getElementById("govtId").value

    const dept =
    document.getElementById("govtDept").value

    if(
        !name ||
        !password ||
        !govtId ||
        !dept
    ){

        alert("Please fill all fields")

        return
    }

    if(
        password === "admin123"
    ){

        alert("You entered Govt Site")

        localStorage.setItem(
            "govtLoggedIn",
            "true"
        )

        window.location.href =
        "index.html"

    }

    else{

        alert(
            "Invalid Government Credentials"
        )

    }

}