// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Burnable.sol";
import "@openzeppelin/contracts/security/Pausable.sol";
import "@openzeppelin/contracts/access/AccessControl.sol";

/**
 * @title CAFR Token
 * @dev BEP-20 Token for Connect Africa Ecosystem
 * @notice 1 Trillion Supply with 5% tax on transfers
 * - 1% Burn
 * - 2% Staking Rewards
 * - 2% Liquidity Pool
 */
contract CAFRToken is ERC20, ERC20Burnable, Pausable, AccessControl {
    
    // Constants
    uint256 public constant TOTAL_SUPPLY = 1_000_000_000_000 * 10**18; // 1 Trillion
    uint256 public constant TAX_RATE = 500; // 5% = 500 basis points
    uint256 public constant BURN_RATE = 200; // 1% of tax = 200 basis points
    uint256 public constant STAKING_RATE = 400; // 2% of tax = 400 basis points
    uint256 public constant LP_RATE = 400; // 2% of tax = 400 basis points
    
    // Anti-whale protection
    uint256 public maxTxAmount = TOTAL_SUPPLY / 1000; // 0.1% of supply per tx
    uint256 public maxWalletAmount = TOTAL_SUPPLY / 100; // 1% of supply per wallet
    
    // Addresses
    address public stakingWallet;
    address public liquidityWallet;
    address public burnWallet = address(0x000000000000000000000000000000000000dEaD);
    
    // Roles
    bytes32 public constant MINTER_ROLE = keccak256("MINTER_ROLE");
    bytes32 public constant TAX_MANAGER_ROLE = keccak256("TAX_MANAGER_ROLE");
    
    // Tax tracking
    uint256 public totalBurned;
    uint256 public totalStakingRewards;
    uint256 public totalLPRewards;
    
    // Exclude from tax
    mapping(address => bool) public excludedFromTax;
    
    // Events
    event TaxCollected(address indexed from, uint256 burnAmount, uint256 stakingAmount, uint256 lpAmount);
    event AntiWhaleLimitUpdated(uint256 newMaxTx, uint256 newMaxWallet);
    event StakingWalletUpdated(address indexed newWallet);
    event LiquidityWalletUpdated(address indexed newWallet);
    
    constructor(
        address _stakingWallet,
        address _liquidityWallet
    ) ERC20("Connect Africa", "CAFR") {
        require(_stakingWallet != address(0), "Invalid staking wallet");
        require(_liquidityWallet != address(0), "Invalid liquidity wallet");
        
        stakingWallet = _stakingWallet;
        liquidityWallet = _liquidityWallet;
        
        _grantRole(DEFAULT_ADMIN_ROLE, msg.sender);
        _grantRole(MINTER_ROLE, msg.sender);
        _grantRole(TAX_MANAGER_ROLE, msg.sender);
        
        // Mint total supply to deployer
        _mint(msg.sender, TOTAL_SUPPLY);
        
        // Exclude contracts from tax
        excludedFromTax[address(this)] = true;
        excludedFromTax[msg.sender] = true;
        excludedFromTax[stakingWallet] = true;
        excludedFromTax[liquidityWallet] = true;
    }
    
    /**
     * @dev Override to apply tax on transfers
     */
    function _transfer(
        address from,
        address to,
        uint256 amount
    ) internal override(ERC20) whenNotPaused {
        if (excludedFromTax[from] || excludedFromTax[to]) {
            super._transfer(from, to, amount);
            return;
        }
        
        // Anti-whale check
        require(amount <= maxTxAmount, "Exceeds max transaction amount");
        require(balanceOf(to) + amount <= maxWalletAmount, "Exceeds max wallet hold amount");
        
        // Calculate tax
        uint256 taxAmount = (amount * TAX_RATE) / 10000;
        uint256 burnAmount = (taxAmount * BURN_RATE) / 10000;
        uint256 stakingAmount = (taxAmount * STAKING_RATE) / 10000;
        uint256 lpAmount = (taxAmount * LP_RATE) / 10000;
        
        // Transfer net amount
        uint256 netAmount = amount - taxAmount;
        super._transfer(from, to, netAmount);
        
        // Process tax
        if (taxAmount > 0) {
            super._transfer(from, burnWallet, burnAmount);
            super._transfer(from, stakingWallet, stakingAmount);
            super._transfer(from, liquidityWallet, lpAmount);
            
            totalBurned += burnAmount;
            totalStakingRewards += stakingAmount;
            totalLPRewards += lpAmount;
            
            emit TaxCollected(from, burnAmount, stakingAmount, lpAmount);
        }
    }
    
    /**
     * @dev Mint new tokens (restricted)
     */
    function mint(address to, uint256 amount) external onlyRole(MINTER_ROLE) {
        _mint(to, amount);
    }
    
    /**
     * @dev Pause token transfers
     */
    function pause() external onlyRole(DEFAULT_ADMIN_ROLE) {
        _pause();
    }
    
    /**
     * @dev Unpause token transfers
     */
    function unpause() external onlyRole(DEFAULT_ADMIN_ROLE) {
        _unpause();
    }
    
    /**
     * @dev Update anti-whale limits
     */
    function updateAntiWhaleLimits(uint256 _maxTx, uint256 _maxWallet) 
        external onlyRole(TAX_MANAGER_ROLE) 
    {
        maxTxAmount = _maxTx;
        maxWalletAmount = _maxWallet;
        emit AntiWhaleLimitUpdated(_maxTx, _maxWallet);
    }
    
    /**
     * @dev Update staking wallet
     */
    function updateStakingWallet(address _wallet) external onlyRole(DEFAULT_ADMIN_ROLE) {
        require(_wallet != address(0), "Invalid wallet");
        stakingWallet = _wallet;
        emit StakingWalletUpdated(_wallet);
    }
    
    /**
     * @dev Update liquidity wallet
     */
    function updateLiquidityWallet(address _wallet) external onlyRole(DEFAULT_ADMIN_ROLE) {
        require(_wallet != address(0), "Invalid wallet");
        liquidityWallet = _wallet;
        emit LiquidityWalletUpdated(_wallet);
    }
    
    /**
     * @dev Exclude/include address from tax
     */
    function setExcludedFromTax(address _addr, bool _excluded) external onlyRole(DEFAULT_ADMIN_ROLE) {
        excludedFromTax[_addr] = _excluded;
    }
    
    /**
     * @dev Get tax breakdown for an amount
     */
    function getTaxBreakdown(uint256 amount) external view returns (
        uint256 netAmount,
        uint256 burnAmount,
        uint256 stakingAmount,
        uint256 lpAmount
    ) {
        uint256 taxAmount = (amount * TAX_RATE) / 10000;
        netAmount = amount - taxAmount;
        burnAmount = (taxAmount * BURN_RATE) / 10000;
        stakingAmount = (taxAmount * STAKING_RATE) / 10000;
        lpAmount = (taxAmount * LP_RATE) / 10000;
    }
}
