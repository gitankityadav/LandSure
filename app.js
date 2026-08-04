console.log("APP LOADED");
const themeToggle =
document.getElementById(
    "themeToggle"
);

themeToggle.addEventListener(

    "click",

    () => {

        document.body.classList.toggle(
            "light-mode"
        );

        if(

            document.body.classList.contains(
                "light-mode"
            )

        ){

            themeToggle.innerText =
            "☀ LIGHT MODE";

        }

        else{

            themeToggle.innerText =
            "🌙 DARK MODE";

        }

    }

);
function showToast(message, type="info"){

    const container =
    document.getElementById(
        "toastContainer"
    );

    const toast =
    document.createElement("div");

    toast.className =
    `toast ${type}`;

    toast.innerText =
    message;

    container.appendChild(
        toast
    );

    setTimeout(() => {

        toast.remove();

    }, 3000);

}
// =========================
// ELEMENTS
// =========================

const connectBtn =
document.getElementById("connectBtn");

const walletAddress =
document.getElementById("walletAddress");

const registerBtn =
document.getElementById("registerBtn");

const disconnectBtn =
document.getElementById("disconnectBtn");

// =========================
// CONNECT WALLET
// =========================

async function connectWallet(){

    if(!window.ethereum){

        alert("MetaMask Not Installed");

        return;

    }

    try{

        const accounts =
        await window.ethereum.request({

            method:"eth_requestAccounts"

        });

        const userAddress =
        accounts[0];

        walletAddress.innerText =
        userAddress.slice(0,6)
        + "..."
        + userAddress.slice(-4);

        connectBtn.innerText =
        "CONNECTED";

        connectBtn.style.background =
        "green";

        showToast(
"Wallet Connected",
"success"
);

        await loadLands();

    }
    catch(error){

        console.log(error);

        showToast(
"Connection Failed",
"error"
);

    }

}

// =========================
// LOAD LANDS
// =========================

async function loadLands(){

    try{

        const provider =
        new ethers.BrowserProvider(window.ethereum);

        const signer =
        await provider.getSigner();

        const contract =
        new ethers.Contract(

            CONTRACT_ADDRESS,
            CONTRACT_ABI,
            signer

        );

        const total =
        await contract.landCount();

        console.log(
            "TOTAL LANDS:",
            total.toString()
        );

        const cardsGrid =
        document.querySelector(".cards-grid");

        const marketGrid =
        document.querySelector(".market-grid");

        cardsGrid.innerHTML = "";

        marketGrid.innerHTML = "";

        if(Number(total) === 0){

            cardsGrid.innerHTML = `

                <h2 style="
                    color:white;
                    margin-top:30px;
                    text-align:center;
                ">
                    NO LANDS REGISTERED
                </h2>

            `;

            return;

        }

        for(let i = 1; i <= Number(total); i++){

            try{

                const land =
                await contract.getLand(i);

                console.log(
                    "LAND:",
                    land
                );

                if(

                    !land ||

                    !land.isRegistered ||

                    land.owner ===
                    "0x0000000000000000000000000000000000000000"

                ){

                    continue;

                }

                // =========================
                // OWNERSHIP CARD
                // =========================

                const newCard =
                document.createElement("div");

                newCard.className =
                "land-card";

                newCard.innerHTML = `

                    <div class="card-top">

                        <span class="badge nft">
                            NFT
                        </span>

                        <span class="badge verified">

                            ${
                                land.isForSale
                                ? "FOR SALE"
                                : "VERIFIED"
                            }

                        </span>

                    </div>

                    <h3>
                        ${land.location}
                    </h3>

                    <div class="details">

                        <p>
                            <strong>Owner:</strong>
                            ${land.fullName}
                        </p>

                        <p>
                            <strong>Survey:</strong>
                            ${land.surveyNumber}
                        </p>

                        <p>
                            <strong>Type:</strong>
                            ${land.propertyType}
                        </p>

                        <p>
                            <strong>Area:</strong>
                            ${Number(land.area)} sq ft
                        </p>

                        <p>
                            <strong>Value:</strong>
                            ${Number(land.price)} ETH
                        </p>

                    </div>

                    <button
                        class="card-btn"
                        onclick="transferLand(${Number(land.id)})"
                    >
                        TRANSFER
                    </button>

                    <button
                        class="card-btn"
                        onclick="listForSale(${Number(land.id)})"
                    >
                        LIST FOR SALE
                    </button>

                    <button
                        class="card-btn primary"
                        onclick="openBuyVerification(${Number(land.id)}, ${Number(land.price)})"
                    >
                        BUY NOW
                    </button>

                    <button
                        class="card-btn"
                        onclick="deleteLand(${Number(land.id)})"
                    >
                        DELETE
                    </button>

                    <button
                        class="card-btn primary"
                        onclick="viewDeed()"
                    >
                        VIEW DEED
                    </button>

                `;

                cardsGrid.appendChild(
                    newCard
                );

                // =========================
                // MARKETPLACE
                // =========================

                if(land.isForSale){

                    const marketCard =
                    document.createElement("div");

                    marketCard.className =
                    "market-card";

                    marketCard.innerHTML = `

                        <span class="sale-badge">
                            FOR SALE
                        </span>

                        <h3>
                            ${land.location}
                        </h3>

                        <p>
                            <strong>Owner:</strong>
                            ${land.fullName}
                        </p>

                        <p>
                            <strong>Type:</strong>
                            ${land.propertyType}
                        </p>

                        <p>
                            <strong>Govt Status:</strong>
                            VERIFIED
                        </p>

                        <div class="price">
                            ${Number(land.price)} ETH
                        </div>

                        <button
                            class="buy-btn"
                            onclick="openBuyVerification(${Number(land.id)}, ${Number(land.price)})"
                        >
                            BUY NOW
                        </button>

                        <button
                            class="card-btn primary"
                            onclick="viewDeed()"
                        >
                            VIEW DEED
                        </button>

                    `;

                    marketGrid.appendChild(
                        marketCard
                    );

                }

            }
            catch(singleError){

                console.log(
                    "LAND LOAD ERROR:",
                    singleError
                );

            }

        }

    }
    catch(err){

        console.log(
            "LOAD ERROR:",
            err
        );

    }

}

// =========================
// BUY PAGE
// =========================

window.openBuyVerification = function(id, price){

    localStorage.setItem(
        "buyLandId",
        id
    );

    localStorage.setItem(
        "buyLandPrice",
        price
    );

    window.location.href =
    "buy.html";

}

// =========================
// VIEW DEED
// =========================

window.viewDeed = function(){

    window.open(
        "deed.png",
        "_blank"
    );

}

// =========================
// TRANSFER
// =========================

window.transferLand = async function(id){

    const newOwnerName =
    prompt("Enter New Owner Name");

    if(!newOwnerName) return;

    const newWallet =
    prompt("Enter New Wallet Address");

    if(!newWallet) return;

    try{

        const provider =
        new ethers.BrowserProvider(window.ethereum);

        const signer =
        await provider.getSigner();

        const contract =
        new ethers.Contract(

            CONTRACT_ADDRESS,
            CONTRACT_ABI,
            signer

        );

        const tx =
        await contract.transferOwnership(

            Number(id),

            newOwnerName,

            newWallet,

            {
                gasLimit: 500000
            }

        );

        await tx.wait();

        showToast(
"Ownership Transferred",
"success"
);

        await loadLands();

    }
    catch(error){

        console.log(error);

        showToast(
"Transfer Failed",
"error"
);

    }

}

// =========================
// LIST FOR SALE
// =========================

window.listForSale = async function(id){

    try{

        const provider =
        new ethers.BrowserProvider(window.ethereum);

        const signer =
        await provider.getSigner();

        const contract =
        new ethers.Contract(

            CONTRACT_ADDRESS,
            CONTRACT_ABI,
            signer

        );

        const tx =
        await contract.listLandForSale(

            Number(id),

            {
                gasLimit: 500000
            }

        );

        await tx.wait();

        showToast(
"Land Listed Successfully",
"success"
);

        await loadLands();

    }
    catch(err){

        console.log(err);

        showToast(
"Listing Failed",
"error"
);

    }

}

// =========================
// DELETE LAND
// =========================

window.deleteLand = async function(id){

    try{

        const provider =
        new ethers.BrowserProvider(window.ethereum);

        const signer =
        await provider.getSigner();

        const contract =
        new ethers.Contract(

            CONTRACT_ADDRESS,
            CONTRACT_ABI,
            signer

        );

        const tx =
        await contract.deleteLand(

            Number(id),

            {
                gasLimit: 500000
            }

        );

        await tx.wait();

        showToast(
"Land Deleted",
"success"
);

        await loadLands();

    }
    catch(err){

        console.log(err);

        showToast(
"Delete Failed",
"error"
);

    }

}

// =========================
// BUTTON EVENTS
// =========================

connectBtn.addEventListener(
    "click",
    connectWallet
);

// =========================
// DISCONNECT
// =========================

if(disconnectBtn){

    disconnectBtn.addEventListener(

        "click",

        () => {

            walletAddress.innerText =
            "NOT CONNECTED";

            connectBtn.innerText =
            "LINK WALLET";

            connectBtn.style.background =
            "";

            localStorage.clear();

            alert(
                "Wallet Disconnected"
            );

            location.reload();

        }

    );

}

// =========================
// REGISTER PAGE
// =========================

registerBtn.addEventListener(

    "click",

    () => {

        window.location.href =
        "register.html";

    }

);

// =========================
// AUTO CONNECT
// =========================

window.addEventListener(

    "load",

    async () => {

        if(window.ethereum){

            try{

                const accounts =
                await window.ethereum.request({

                    method: "eth_accounts"

                });

                if(accounts.length > 0){

                    walletAddress.innerText =
                    accounts[0].slice(0,6)
                    + "..."
                    + accounts[0].slice(-4);

                    connectBtn.innerText =
                    "CONNECTED";

                    connectBtn.style.background =
                    "green";

                    await loadLands();

                }

            }
            catch(err){

                console.log(err);

            }

        }

    }

);