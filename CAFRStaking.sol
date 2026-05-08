// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import "@openzeppelin/contracts/access/AccessControl.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";

/**
 * @title CAFR Staking Contract
 * @dev Stake CAFR tokens to earn rewards
 * @notice Supports multiple staking pools with different lock periods
 */
contract CAFRStaking is AccessControl, ReentrancyGuard {
    using SafeERC20 for IERC20;
    
    // Constants
    uint256 public constant SECONDS_PER_DAY = 86400;
    uint256 public constant BASIS_POINTS = 10000;
    
    // Interface to CAFR token
    IERC20 public cafRToken;
    
    // Staking pool info
    struct Pool {
        string name;
        uint256 annualRewardRate;      // APY in basis points (e.g., 1500 = 15%)
        uint256 minStakeAmount;
        uint256 maxStakeAmount;
        uint256 lockPeriodDays;
        uint256 totalStaked;
        bool active;
    }
    
    // User stake info
    struct UserStake {
        uint256 poolId;
        uint256 amount;
        uint256 startTime;
        uint256 lastRewardTime;
        uint256 pendingRewards;
    }
    
    // Pool list
    Pool[] public pools;
    
    // User stakes by address
    mapping(address => UserStake[]) public userStakes;
    
    // Pool stats
    mapping(uint256 => uint256) public poolTotalRewardsClaimed;
    
    // Events
    event PoolCreated(uint256 indexed poolId, string name, uint256 apy, uint256 lockDays);
    event PoolUpdated(uint256 indexed poolId);
    event Staked(address indexed user, uint256 indexed poolId, uint256 amount);
    event Unstaked(address indexed user, uint256 indexed poolId, uint256 amount, uint256 rewards);
    event RewardClaimed(address indexed user, uint256 indexed poolId, uint256 reward);
    event EmergencyWithdraw(address indexed user, uint256 indexed poolId, uint256 amount);
    
    // Roles
    bytes32 public constant POOL_MANAGER_ROLE = keccak256("POOL_MANAGER_ROLE");
    
    constructor(address _cafrToken) {
        require(_cafrToken != address(0), "Invalid token address");
        cafRToken = IERC20(_cafrToken);
        _grantRole(DEFAULT_ADMIN_ROLE, msg.sender);
        _grantRole(POOL_MANAGER_ROLE, msg.sender);
        
        // Create default pools
        _createDefaultPools();
    }
    
    function _createDefaultPools() internal {
        // Pool 0: Flexible (no lock)
        pools.push(Pool({
            name: "Flexible Staking",
            annualRewardRate: 500, // 5% APY
            minStakeAmount: 1000 * 10**18,
            maxStakeAmount: 1_000_000_000 * 10**18,
            lockPeriodDays: 0,
            totalStaked: 0,
            active: true
        }));
        
        // Pool 1: 30 days lock
        pools.push(Pool({
            name: "30-Day Staking",
            annualRewardRate: 1000, // 10% APY
            minStakeAmount: 1000 * 10**18,
            maxStakeAmount: 5_000_000_000 * 10**18,
            lockPeriodDays: 30,
            totalStaked: 0,
            active: true
        }));
        
        // Pool 2: 90 days lock
        pools.push(Pool({
            name: "90-Day Staking",
            annualRewardRate: 1500, // 15% APY
            minStakeAmount: 1000 * 10**18,
            maxStakeAmount: 10_000_000_000 * 10**18,
            lockPeriodDays: 90,
            totalStaked: 0,
            active: true
        }));
        
        // Pool 3: 180 days lock
        pools.push(Pool({
            name: "180-Day Staking",
            annualRewardRate: 2500, // 25% APY
            minStakeAmount: 1000 * 10**18,
            maxStakeAmount: 50_000_000_000 * 10**18,
            lockPeriodDays: 180,
            totalStaked: 0,
            active: true
        }));
        
        // Pool 4: 365 days lock
        pools.push(Pool({
            name: "1-Year Staking",
            annualRewardRate: 4000, // 40% APY
            minStakeAmount: 1000 * 10**18,
            maxStakeAmount: 100_000_000_000 * 10**18,
            lockPeriodDays: 365,
            totalStaked: 0,
            active: true
        }));
    }
    
    /**
     * @dev Stake tokens into a pool
     */
    function stake(uint256 poolId, uint256 amount) external nonReentrant {
        require(poolId < pools.length, "Invalid pool");
        Pool storage pool = pools[poolId];
        require(pool.active, "Pool not active");
        require(amount >= pool.minStakeAmount, "Below minimum stake");
        require(amount <= pool.maxStakeAmount, "Above maximum stake");
        
        // Check if user already has a stake in this pool
        UserStake[] storage stakes = userStakes[msg.sender];
        for (uint256 i = 0; i < stakes.length; i++) {
            require(stakes[i].poolId != poolId, "Already staked in this pool");
        }
        
        // Transfer tokens from user
        cafRToken.safeTransferFrom(msg.sender, address(this), amount);
        
        // Create new stake
        stakes.push(UserStake({
            poolId: poolId,
            amount: amount,
            startTime: block.timestamp,
            lastRewardTime: block.timestamp,
            pendingRewards: 0
        }));
        
        pool.totalStaked += amount;
        
        emit Staked(msg.sender, poolId, amount);
    }
    
    /**
     * @dev Unstake tokens from a pool (after lock period)
     */
    function unstake(uint256 poolId) external nonReentrant {
        UserStake[] storage stakes = userStakes[msg.sender];
        
        int256 stakeIndex = -1;
        for (uint256 i = 0; i < stakes.length; i++) {
            if (stakes[i].poolId == poolId) {
                stakeIndex = int256(i);
                break;
            }
        }
        require(stakeIndex >= 0, "No stake found");
        
        UserStake storage userStake = stakes[uint256(stakeIndex)];
        Pool storage pool = pools[poolId];
        
        // Check lock period
        uint256 lockEnd = userStake.startTime + (pool.lockPeriodDays * SECONDS_PER_DAY);
        require(block.timestamp >= lockEnd, "Lock period not ended");
        
        // Calculate rewards
        uint256 rewards = calculateRewards(msg.sender, poolId);
        uint256 totalWithdraw = userStake.amount + rewards;
        
        // Update pool stats
        pool.totalStaked -= userStake.amount;
        poolTotalRewardsClaimed[poolId] += rewards;
        
        // Remove stake
        stakes[uint256(stakeIndex)] = stakes[stakes.length - 1];
        stakes.pop();
        
        // Transfer tokens
        cafRToken.safeTransfer(msg.sender, totalWithdraw);
        
        emit Unstaked(msg.sender, poolId, userStake.amount, rewards);
    }
    
    /**
     * @dev Claim pending rewards
     */
    function claimRewards(uint256 poolId) external nonReentrant {
        UserStake[] storage stakes = userStakes[msg.sender];
        
        int256 stakeIndex = -1;
        for (uint256 i = 0; i < stakes.length; i++) {
            if (stakes[i].poolId == poolId) {
                stakeIndex = int256(i);
                break;
            }
        }
        require(stakeIndex >= 0, "No stake found");
        
        UserStake storage userStake = stakes[uint256(stakeIndex)];
        uint256 rewards = calculateRewards(msg.sender, poolId);
        
        require(rewards > 0, "No rewards to claim");
        
        // Update last reward time
        userStake.lastRewardTime = block.timestamp;
        userStake.pendingRewards = 0;
        
        // Transfer rewards
        cafRToken.safeTransfer(msg.sender, rewards);
        
        poolTotalRewardsClaimed[poolId] += rewards;
        
        emit RewardClaimed(msg.sender, poolId, rewards);
    }
    
    /**
     * @dev Calculate pending rewards for a user in a pool
     */
    function calculateRewards(address user, uint256 poolId) public view returns (uint256) {
        UserStake[] storage stakes = userStakes[user];
        
        int256 stakeIndex = -1;
        for (uint256 i = 0; i < stakes.length; i++) {
            if (stakes[i].poolId == poolId) {
                stakeIndex = int256(i);
                break;
            }
        }
        if (stakeIndex < 0) return 0;
        
        UserStake storage userStake = stakes[uint256(stakeIndex)];
        Pool storage pool = pools[poolId];
        
        uint256 daysStaked = (block.timestamp - userStake.lastRewardTime) / SECONDS_PER_DAY;
        uint256 rewardRate = (pool.annualRewardRate * daysStaked) / 365;
        uint256 rewards = (userStake.amount * rewardRate) / BASIS_POINTS;
        
        return rewards + userStake.pendingRewards;
    }
    
    /**
     * @dev Emergency withdraw (no rewards)
     */
    function emergencyWithdraw(uint256 poolId) external nonReentrant {
        UserStake[] storage stakes = userStakes[msg.sender];
        
        int256 stakeIndex = -1;
        for (uint256 i = 0; i < stakes.length; i++) {
            if (stakes[i].poolId == poolId) {
                stakeIndex = int256(i);
                break;
            }
        }
        require(stakeIndex >= 0, "No stake found");
        
        UserStake storage userStake = stakes[uint256(stakeIndex)];
        Pool storage pool = pools[poolId];
        
        pool.totalStaked -= userStake.amount;
        
        // Remove stake
        stakes[uint256(stakeIndex)] = stakes[stakes.length - 1];
        stakes.pop();
        
        // Transfer only principal
        cafRToken.safeTransfer(msg.sender, userStake.amount);
        
        emit EmergencyWithdraw(msg.sender, poolId, userStake.amount);
    }
    
    /**
     * @dev Create a new staking pool
     */
    function createPool(
        string memory name,
        uint256 annualRewardRate,
        uint256 minStakeAmount,
        uint256 maxStakeAmount,
        uint256 lockPeriodDays
    ) external onlyRole(POOL_MANAGER_ROLE) {
        pools.push(Pool({
            name: name,
            annualRewardRate: annualRewardRate,
            minStakeAmount: minStakeAmount,
            maxStakeAmount: maxStakeAmount,
            lockPeriodDays: lockPeriodDays,
            totalStaked: 0,
            active: true
        }));
        
        emit PoolCreated(pools.length - 1, name, annualRewardRate, lockPeriodDays);
    }
    
    /**
     * @dev Update a staking pool
     */
    function updatePool(
        uint256 poolId,
        uint256 annualRewardRate,
        uint256 minStakeAmount,
        uint256 maxStakeAmount,
        uint256 lockPeriodDays,
        bool active
    ) external onlyRole(POOL_MANAGER_ROLE) {
        require(poolId < pools.length, "Invalid pool");
        Pool storage pool = pools[poolId];
        
        pool.annualRewardRate = annualRewardRate;
        pool.minStakeAmount = minStakeAmount;
        pool.maxStakeAmount = maxStakeAmount;
        pool.lockPeriodDays = lockPeriodDays;
        pool.active = active;
        
        emit PoolUpdated(poolId);
    }
    
    /**
     * @dev Get pool count
     */
    function getPoolCount() external view returns (uint256) {
        return pools.length;
    }
    
    /**
     * @dev Get user stake count
     */
    function getUserStakeCount(address user) external view returns (uint256) {
        return userStakes[user].length;
    }
    
    /**
     * @dev Get user stake info
     */
    function getUserStake(address user, uint256 poolId) external view returns (
        uint256 amount,
        uint256 startTime,
        uint256 pendingRewards,
        uint256 lockEndTime
    ) {
        UserStake[] storage stakes = userStakes[user];
        
        for (uint256 i = 0; i < stakes.length; i++) {
            if (stakes[i].poolId == poolId) {
                Pool storage pool = pools[poolId];
                return (
                    stakes[i].amount,
                    stakes[i].startTime,
                    calculateRewards(user, poolId),
                    stakes[i].startTime + (pool.lockPeriodDays * SECONDS_PER_DAY)
                );
            }
        }
    }
}
