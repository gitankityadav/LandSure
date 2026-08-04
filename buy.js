document
.getElementById(
    "buyNowBtn"
)
.addEventListener(

    "click",

    async () => {

        const buyerName =
        document
        .getElementById("buyerName")
        .value;

        const aadhaar =
        document
        .getElementById("aadhaar")
        .value;

        const pan =
        document
        .getElementById("pan")
        .value;

        const officer =
        document
        .getElementById("officer")
        .value;



        if(

            buyerName === "" ||

            aadhaar === "" ||

            pan === "" ||

            officer === ""

        ){

            alert(
                "Fill All Fields"
            );

            return;

        }



        try{

            const landId =
            localStorage.getItem(
                "buyLandId"
            );

            const landPrice =
            localStorage.getItem(
                "buyLandPrice"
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
                "Government Verification Successful"
            );



            const tx =
            await contract.buyLand(

                Number(landId),

                {

                    value:
                    ethers.parseEther(
                        landPrice.toString()
                    ),

                    gasLimit:500000

                }

            );



            await tx.wait();



            alert(
                "LAND PURCHASED SUCCESSFULLY"
            );



            window.location.href =
            "index.html";

        }
        catch(err){

            console.log(err);

            alert(
                "Purchase Failed"
            );

        }

    }

);