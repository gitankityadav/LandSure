document
.getElementById(
    "submitVerification"
)
.addEventListener(

    "click",

    async () => {

        const fullName =
        document
        .getElementById("fullName")
        .value;

        const aadhaar =
        document
        .getElementById("aadhaar")
        .value;

        const pan =
        document
        .getElementById("pan")
        .value;

        const location =
        document
        .getElementById("location")
        .value;

        const area =
        document
        .getElementById("area")
        .value;

        const price =
        document
        .getElementById("price")
        .value;

        const officer =
        document
        .getElementById("officer")
        .value;



        // VALIDATION
        if(

            fullName === "" ||

            aadhaar === "" ||

            pan === "" ||

            location === "" ||

            area === "" ||

            price === "" ||

            officer === ""

        ){

            alert(
                "Fill All Fields"
            );

            return;

        }



        if(!window.ethereum){

            alert(
                "Install MetaMask"
            );

            return;

        }



        try{

            alert(
                "Government Verification Successful"
            );



            const provider =
            new ethers.BrowserProvider(
                window.ethereum
            );

            const signer =
            await provider.getSigner();

            const contract =
            new ethers.Contract(

                CONTRACT_ADDRESS,
                CONTRACT_ABI,
                signer

            );



            alert(
                "Confirm Transaction In MetaMask"
            );


            // GET FILE
const deedFile =
document.getElementById(
    "deedFile"
).files[0];

if(!deedFile){

    alert(
        "Upload Land Deed"
    );

    return;

}



// CREATE LOCAL URL
const reader =
new FileReader();

reader.onload = function(e){

    localStorage.setItem(

        "deed_" + fullName,

        e.target.result

    );

};

reader.readAsDataURL(
    deedFile
);
            const tx =
            await contract.registerLand(

                fullName,

                "SURVEY-" +
                Math.floor(
                    Math.random() * 10000
                ),

                "Residential",

                location,

                Number(area),

                Number(price),

                "IPFS-DEED",

                {
                    gasLimit: 500000
                }

            );



            console.log(
                "TX:",
                tx
            );



            // WAIT FOR BLOCKCHAIN
            await tx.wait();



            console.log(
                "LAND REGISTERED"
            );



            alert(
                "LAND REGISTERED SUCCESSFULLY"
            );



            // SAVE FLAG
            localStorage.setItem(
                "landRegistered",
                "true"
            );



            // SMALL DELAY
            setTimeout(() => {

                window.location.href =
                "index.html";

            }, 1500);

        }
        catch(err){

            console.log(err);

            alert(
                "Registration Failed"
            );

        }

    }

);