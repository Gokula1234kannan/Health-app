
pragma solidity ^0.8.20;

contract HealthRecord {

    struct Record {
        string userId;
        string userName;
        string disease;
        string treatment;
        uint256 timestamp;
    }

 
    mapping(address => Record[]) private userRecords;

 
    function storeRecord(
        string memory _userId,
        string memory _userName,
        string memory _disease,
        string memory _treatment
    ) public {
        userRecords[msg.sender].push(
            Record({
                userId: _userId,
                userName: _userName,
                disease: _disease,
                treatment: _treatment,
                timestamp: block.timestamp
            })
        );
    }

    
    function getRecords(address _user) public view returns (Record[] memory) {
        return userRecords[_user];
    }
}
