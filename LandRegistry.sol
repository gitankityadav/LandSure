// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract LandRegistry {

    struct Land {

        uint256 id;
        string fullName;
        string surveyNumber;
        string propertyType;
        string location;
        uint256 area;
        uint256 price;
        string ipfsHash;
        address payable owner;
        bool isRegistered;
        bool isVerified;
        bool isForSale;

    }

    uint256 public landCount = 0;

    mapping(uint256 => Land) public lands;

    address public government;

    event LandRegistered(
        uint256 indexed id,
        address indexed owner
    );

    event LandVerified(
        uint256 indexed id
    );

    event LandPurchased(
        uint256 indexed id,
        address indexed newOwner
    );

    event OwnershipTransferred(
        uint256 indexed id,
        address indexed oldOwner,
        address indexed newOwner
    );

    event LandDeleted(
        uint256 indexed id
    );

    constructor() {

        government = msg.sender;

    }

    function registerLand(

        string memory _fullName,
        string memory _surveyNumber,
        string memory _propertyType,
        string memory _location,
        uint256 _area,
        uint256 _price,
        string memory _ipfsHash

    ) public {

        landCount++;

        lands[landCount] = Land(

            landCount,
            _fullName,
            _surveyNumber,
            _propertyType,
            _location,
            _area,
            _price,
            _ipfsHash,
            payable(msg.sender),
            true,
            true,
            false

        );

        emit LandRegistered(
            landCount,
            msg.sender
        );

    }

    function verifyLand(
        uint256 _id
    ) public {

        require(
            msg.sender == government,
            "Only Government"
        );

        lands[_id].isVerified = true;

        emit LandVerified(_id);

    }

    function listLandForSale(
        uint256 _id
    ) public {

        require(
            msg.sender == lands[_id].owner,
            "Only owner"
        );

        lands[_id].isForSale = true;

    }

    function buyLand(
        uint256 _id
    ) public payable {

        Land storage land =
        lands[_id];

        require(
            land.isForSale,
            "Not for sale"
        );

        require(
            msg.value >= land.price,
            "Not enough ETH"
        );

        address payable oldOwner =
        land.owner;

        land.owner =
        payable(msg.sender);

        land.isForSale = false;

        oldOwner.transfer(msg.value);

        emit LandPurchased(
            _id,
            msg.sender
        );

    }

    function transferOwnership(

        uint256 _id,
        string memory _newOwnerName,
        address payable _newWallet

    ) public {

        Land storage land =
        lands[_id];

        require(
            msg.sender == land.owner,
            "Only owner"
        );

        address oldOwner =
        land.owner;

        land.fullName =
        _newOwnerName;

        land.owner =
        _newWallet;

        emit OwnershipTransferred(
            _id,
            oldOwner,
            _newWallet
        );

    }

    function deleteLand(
        uint256 _id
    ) public {

        require(
            msg.sender == lands[_id].owner ||
            msg.sender == government,
            "Not authorized"
        );

        lands[_id].isRegistered = false;

        emit LandDeleted(_id);

    }

    function getLand(
        uint256 _id
    ) public view returns(
        Land memory
    ){

        return lands[_id];

    }

}