// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/access/AccessControl.sol";
import "@openzeppelin/contracts/utils/Counters.sol";

/**
 * @title CAFR Business Verification NFT
 * @dev NFT-based business verification for SMEs
 * @notice Mints verification badges as NFTs upon successful KYC/verification
 */
contract CAFRBusinessNFT is ERC721, AccessControl {
    using Counters for Counters.Counter;
    
    // Counter for token IDs
    Counters.Counter private _tokenIds;
    
    // Business verification levels
    enum VerificationLevel {
        None,
        Basic,
        Verified,
        Premium,
        Enterprise
    }
    
    // Business info structure
    struct BusinessInfo {
        string businessName;
        string registrationNumber;
        string country;
        VerificationLevel level;
        uint256 verificationDate;
        uint256 expiryDate;
        bool active;
    }
    
    // Token ID to Business Info mapping
    mapping(uint256 => BusinessInfo) public businessInfo;
    
    // Business to Token ID mapping (one NFT per business)
    mapping(address => uint256) public businessToToken;
    
    // Base URI
    string private _baseTokenURI;
    
    // Events
    event BusinessVerified(
        address indexed business,
        uint256 indexed tokenId,
        VerificationLevel level,
        uint256 expiryDate
    );
    event BusinessUpdated(address indexed business, uint256 indexed tokenId);
    event VerificationRevoked(address indexed business, uint256 indexed tokenId);
    event BaseURIUpdated(string newURI);
    
    // Roles
    bytes32 public constant VERIFIER_ROLE = keccak256("VERIFIER_ROLE");
    bytes32 public constant ADMIN_ROLE = keccak256("ADMIN_ROLE");
    
    constructor(string memory baseURI) ERC721("CAFR Business Verification", "CAFR-BIZ") {
        _baseTokenURI = baseURI;
        _grantRole(DEFAULT_ADMIN_ROLE, msg.sender);
        _grantRole(VERIFIER_ROLE, msg.sender);
    }
    
    /**
     * @dev Mint verification NFT for a business
     */
    function mintVerificationNFT(
        address business,
        string memory businessName,
        string memory registrationNumber,
        string memory country,
        VerificationLevel level,
        uint256 validityDays
    ) external onlyRole(VERIFIER_ROLE) returns (uint256) {
        // Check if business already has NFT
        uint256 existingToken = businessToToken[business];
        require(existingToken == 0, "Business already verified");
        
        _tokenIds.increment();
        uint256 newTokenId = _tokenIds.current();
        
        // Mint NFT
        _safeMint(business, newTokenId);
        
        // Set business info
        uint256 verificationDate = block.timestamp;
        uint256 expiryDate = verificationDate + (validityDays * 1 days);
        
        businessInfo[newTokenId] = BusinessInfo({
            businessName: businessName,
            registrationNumber: registrationNumber,
            country: country,
            level: level,
            verificationDate: verificationDate,
            expiryDate: expiryDate,
            active: true
        });
        
        businessToToken[business] = newTokenId;
        
        emit BusinessVerified(business, newTokenId, level, expiryDate);
        
        return newTokenId;
    }
    
    /**
     * @dev Update business verification info
     */
    function updateBusinessInfo(
        uint256 tokenId,
        string memory businessName,
        string memory registrationNumber,
        VerificationLevel level,
        uint256 validityDays
    ) external onlyRole(VERIFIER_ROLE) {
        require(ownerOf(tokenId) != address(0), "NFT does not exist");
        
        BusinessInfo storage info = businessInfo[tokenId];
        info.businessName = businessName;
        info.registrationNumber = registrationNumber;
        info.level = level;
        info.expiryDate = block.timestamp + (validityDays * 1 days);
        
        emit BusinessUpdated(ownerOf(tokenId), tokenId);
    }
    
    /**
     * @dev Renew verification (extend expiry)
     */
    function renewVerification(uint256 tokenId, uint256 validityDays) 
        external onlyRole(VERIFIER_ROLE) 
    {
        require(ownerOf(tokenId) != address(0), "NFT does not exist");
        
        BusinessInfo storage info = businessInfo[tokenId];
        info.expiryDate = block.timestamp + (validityDays * 1 days);
        info.active = true;
        
        emit BusinessUpdated(ownerOf(tokenId), tokenId);
    }
    
    /**
     * @dev Revoke verification
     */
    function revokeVerification(uint256 tokenId) external onlyRole(VERIFIER_ROLE) {
        require(ownerOf(tokenId) != address(0), "NFT does not exist");
        
        BusinessInfo storage info = businessInfo[tokenId];
        info.active = false;
        
        emit VerificationRevoked(ownerOf(tokenId), tokenId);
    }
    
    /**
     * @dev Get business verification status
     */
    function getVerificationStatus(address business) external view returns (
        bool isVerified,
        VerificationLevel level,
        uint256 expiryDate
    ) {
        uint256 tokenId = businessToToken[business];
        if (tokenId == 0) {
            return (false, VerificationLevel.None, 0);
        }
        
        BusinessInfo storage info = businessInfo[tokenId];
        bool isActive = info.active && block.timestamp < info.expiryDate;
        
        return (isActive, info.level, info.expiryDate);
    }
    
    /**
     * @dev Check if verification is valid (not expired)
     */
    function isVerificationValid(uint256 tokenId) external view returns (bool) {
        BusinessInfo storage info = businessInfo[tokenId];
        return info.active && block.timestamp < info.expiryDate;
    }
    
    /**
     * @dev Get business info by token ID
     */
    function getBusinessInfo(uint256 tokenId) external view returns (BusinessInfo memory) {
        return businessInfo[tokenId];
    }
    
    /**
     * @dev Get token ID for a business
     */
    function getTokenByBusiness(address business) external view returns (uint256) {
        return businessToToken[business];
    }
    
    /**
     * @dev Override base URI
     */
    function _baseURI() internal view override(ERC721) returns (string memory) {
        return _baseTokenURI;
    }
    
    /**
     * @dev Update base URI (admin only)
     */
    function updateBaseURI(string memory newURI) external onlyRole(DEFAULT_ADMIN_ROLE) {
        _baseTokenURI = newURI;
        emit BaseURIUpdated(newURI);
    }
    
    /**
     * @dev Batch mint for multiple businesses
     */
    function batchMintVerification(
        address[] calldata businesses,
        string[] calldata businessNames,
        string[] calldata registrationNumbers,
        string[] calldata countries,
        VerificationLevel[] calldata levels,
        uint256 validityDays
    ) external onlyRole(VERIFIER_ROLE) {
        require(
            businesses.length == businessNames.length &&
            businesses.length == registrationNumbers.length &&
            businesses.length == countries.length &&
            businesses.length == levels.length,
            "Array length mismatch"
        );
        
        for (uint256 i = 0; i < businesses.length; i++) {
            mintVerificationNFT(
                businesses[i],
                businessNames[i],
                registrationNumbers[i],
                countries[i],
                levels[i],
                validityDays
            );
        }
    }
}
