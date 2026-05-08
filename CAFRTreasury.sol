// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import "@openzeppelin/contracts/access/AccessControl.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";

/**
 * @title CAFR Multisig Treasury
 * @dev Multi-signature treasury for community funds
 * @notice Requires multiple signers to approve transactions
 */
contract CAFRTreasury is AccessControl, ReentrancyGuard {
    using SafeERC20 for IERC20;
    
    // Constants
    uint256 public constant MAX_SIGNERS = 50;
    uint256 public constant TIMELOCK_DELAY = 48 hours;
    
    // Signer management
    struct Signer {
        address addr;
        bool isActive;
        string name;
    }
    
    Signer[] public signers;
    mapping(address => bool) public isSigner;
    
    // Transaction request
    struct TxRequest {
        address to;
        uint256 value;
        address token;
        bytes data;
        string description;
        address proposer;
        uint256 timestamp;
        uint256 approvalCount;
        bool isExecuted;
        bool isCancelled;
        mapping(address => bool) approvals;
    }
    
    // Transaction requests
    TxRequest[] public txRequests;
    
    // Required approvals for execution
    uint256 public requiredApprovals = 3;
    
    // Timelock for emergency cancels
    uint256 public emergencyTimelock;
    bool public emergencyActive;
    
    // Events
    event SignerAdded(address indexed signer, string name);
    event SignerRemoved(address indexed signer);
    event TxRequested(
        uint256 indexed txId,
        address indexed proposer,
        address to,
        uint256 value,
        address token
    );
    event TxApproved(uint256 indexed txId, address indexed signer);
    event TxExecuted(uint256 indexed txId);
    event TxCancelled(uint256 indexed txId);
    event RequiredApprovalsUpdated(uint256 newRequired);
    event EmergencyTriggered(uint256 timelock);
    event EmergencyCancelled();
    
    // Roles
    bytes32 public constant ADMIN_ROLE = keccak256("ADMIN_ROLE");
    bytes32 public constant FINANCE_ROLE = keccak256("FINANCE_ROLE");
    
    constructor(address[] memory _initialSigners, string[] memory _names) {
        require(_initialSigners.length >= 3, "Need at least 3 signers");
        require(_initialSigners.length == _names.length, "Names required");
        
        _grantRole(DEFAULT_ADMIN_ROLE, msg.sender);
        _grantRole(FINANCE_ROLE, msg.sender);
        _grantRole(ADMIN_ROLE, msg.sender);
        
        // Add initial signers
        for (uint256 i = 0; i < _initialSigners.length; i++) {
            _addSigner(_initialSigners[i], _names[i]);
        }
    }
    
    function _addSigner(address _addr, string memory _name) internal {
        require(!isSigner[_addr], "Already a signer");
        require(signers.length < MAX_SIGNERS, "Max signers reached");
        
        signers.push(Signer({
            addr: _addr,
            isActive: true,
            name: _name
        }));
        isSigner[_addr] = true;
        
        emit SignerAdded(_addr, _name);
    }
    
    /**
     * @dev Add a new signer (admin or multisig approval)
     */
    function addSigner(address _addr, string memory _name) 
        external 
        onlyRole(ADMIN_ROLE) 
    {
        _addSigner(_addr, _name);
    }
    
    /**
     * @dev Remove a signer
     */
    function removeSigner(address _addr) external onlyRole(ADMIN_ROLE) {
        require(isSigner[_addr], "Not a signer");
        require(signers.length > 3, "Cannot remove last signers");
        
        // Mark as inactive (don't remove from array to preserve indexes)
        for (uint256 i = 0; i < signers.length; i++) {
            if (signers[i].addr == _addr) {
                signers[i].isActive = false;
                break;
            }
        }
        isSigner[_addr] = false;
        
        emit SignerRemoved(_addr);
    }
    
    /**
     * @dev Request a new transaction
     */
    function requestTx(
        address _to,
        uint256 _value,
        address _token,
        bytes memory _data,
        string memory _description
    ) external nonReentrant returns (uint256 txId) {
        require(isSigner[msg.sender], "Not a signer");
        
        txId = txRequests.length;
        
        TxRequest storage newTx = txRequests.push();
        newTx.to = _to;
        newTx.value = _value;
        newTx.token = _token;
        newTx.data = _data;
        newTx.description = _description;
        newTx.proposer = msg.sender;
        newTx.timestamp = block.timestamp;
        newTx.approvalCount = 1;
        newTx.isExecuted = false;
        newTx.isCancelled = false;
        newTx.approvals[msg.sender] = true;
        
        emit TxRequested(txId, msg.sender, _to, _value, _token);
    }
    
    /**
     * @dev Approve a transaction request
     */
    function approveTx(uint256 _txId) external {
        require(isSigner[msg.sender], "Not a signer");
        require(_txId < txRequests.length, "Invalid tx");
        
        TxRequest storage tx = txRequests[_txId];
        require(!tx.isExecuted, "Already executed");
        require(!tx.isCancelled, "Cancelled");
        require(!tx.approvals[msg.sender], "Already approved");
        
        tx.approvals[msg.sender] = true;
        tx.approvalCount++;
        
        emit TxApproved(_txId, msg.sender);
    }
    
    /**
     * @dev Execute an approved transaction
     */
    function executeTx(uint256 _txId) external nonReentrant {
        require(_txId < txRequests.length, "Invalid tx");
        
        TxRequest storage tx = txRequests[_txId];
        require(!tx.isExecuted, "Already executed");
        require(!tx.isCancelled, "Cancelled");
        require(tx.approvalCount >= requiredApprovals, "Not enough approvals");
        require(isSigner[msg.sender], "Not a signer");
        
        tx.isExecuted = true;
        
        // Execute the transaction
        if (tx.value > 0) {
            payable(tx.to).transfer(tx.value);
        } else if (tx.token != address(0)) {
            SafeERC20.safeTransfer(IERC20(tx.token), tx.to, tx.value);
        } else if (tx.data.length > 0) {
            (bool success, ) = tx.to.call{value: 0}(tx.data);
            require(success, "Execution failed");
        }
        
        emit TxExecuted(_txId);
    }
    
    /**
     * @dev Cancel a transaction request
     */
    function cancelTx(uint256 _txId) external {
        require(_txId < txRequests.length, "Invalid tx");
        
        TxRequest storage tx = txRequests[_txId];
        require(!tx.isExecuted, "Already executed");
        require(tx.proposer == msg.sender || hasRole(ADMIN_ROLE, msg.sender), "Not authorized");
        
        tx.isCancelled = true;
        
        emit TxCancelled(_txId);
    }
    
    /**
     * @dev Update required approvals count
     */
    function updateRequiredApprovals(uint256 _newRequired) external onlyRole(ADMIN_ROLE) {
        require(_newRequired >= 2 && _newRequired <= signers.length, "Invalid count");
        requiredApprovals = _newRequired;
        emit RequiredApprovalsUpdated(_newRequired);
    }
    
    /**
     * @dev Trigger emergency timelock
     */
    function triggerEmergency() external onlyRole(ADMIN_ROLE) {
        require(!emergencyActive, "Already active");
        emergencyTimelock = block.timestamp + TIMELOCK_DELAY;
        emergencyActive = true;
        emit EmergencyTriggered(emergencyTimelock);
    }
    
    /**
     * @dev Cancel emergency
     */
    function cancelEmergency() external onlyRole(ADMIN_ROLE) {
        require(emergencyActive, "Not active");
        emergencyActive = false;
        emergencyTimelock = 0;
        emit EmergencyCancelled();
    }
    
    /**
     * @dev Get signer count
     */
    function getSignerCount() external view returns (uint256) {
        return signers.length;
    }
    
    /**
     * @dev Get active signer count
     */
    function getActiveSignerCount() external view returns (uint256) {
        uint256 count = 0;
        for (uint256 i = 0; i < signers.length; i++) {
            if (signers[i].isActive) count++;
        }
        return count;
    }
    
    /**
     * @dev Get transaction count
     */
    function getTxCount() external view returns (uint256) {
        return txRequests.length;
    }
    
    /**
     * @dev Check if address has approved a tx
     */
    function hasApproved(uint256 _txId, address _signer) external view returns (bool) {
        return txRequests[_txId].approvals[_signer];
    }
    
    /**
     * @dev Get pending transactions
     */
    function getPendingTxs() external view returns (uint256[] memory) {
        uint256 count = 0;
        for (uint256 i = 0; i < txRequests.length; i++) {
            if (!txRequests[i].isExecuted && !txRequests[i].isCancelled) {
                count++;
            }
        }
        
        uint256[] memory pending = new uint256[](count);
        uint256 index = 0;
        for (uint256 i = 0; i < txRequests.length; i++) {
            if (!txRequests[i].isExecuted && !txRequests[i].isCancelled) {
                pending[index] = i;
                index++;
            }
        }
        return pending;
    }
    
    /**
     * @dev Receive ETH
     */
    receive() external payable {}
}
