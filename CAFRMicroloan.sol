// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import "@openzeppelin/contracts/access/AccessControl.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";

/**
 * @title CAFR Microloan Contract
 * @dev Collateral-backed microloans for SMEs
 * @notice Stake CAFR as collateral to borrow stablecoins or other tokens
 */
contract CAFRmikroloan is AccessControl, ReentrancyGuard {
    using SafeERC20 for IERC20;
    
    // Constants
    uint256 public constant LIQUIDATION_BONUS = 1000; // 10% liquidation bonus
    uint256 public constant MAX_LOAN_TERM = 365 days;
    
    // Interface to CAFR token
    IERC20 public cafRToken;
    IERC20 public stableToken;
    
    // Loan info
    struct Loan {
        address borrower;
        uint256 collateralAmount;
        uint256 principal;           // Amount borrowed
        uint256 interestRate;        // Basis points annual
        uint256 term;                // Duration in seconds
        uint256 startTime;
        uint256 amountRepaid;
        bool active;
    }
    
    // Loan book
    Loan[] public loans;
    
    // User loans mapping
    mapping(address => uint256[]) public userLoans;
    
    // Collateral factor: how much can borrow per CAFR staked (in terms of stablecoin)
    uint256 public collateralFactor = 3000; // 30% LTV (e.g., 1000 CAFR = 300 stablecoin)
    
    // Min/max loan amounts
    uint256 public minLoanAmount = 100 * 10**18;  // 100 stablecoin
    uint256 public maxLoanAmount = 100000 * 10**18; // 100k stablecoin
    
    // Active loans count
    uint256 public activeLoansCount;
    
    // Events
    event LoanRequested(address indexed borrower, uint256 indexed loanId, uint256 principal);
    event LoanIssued(address indexed borrower, uint256 indexed loanId, uint256 principal);
    event LoanRepaid(address indexed borrower, uint256 indexed loanId, uint256 amount);
    event LoanLiquidated(address indexed borrower, uint256 indexed loanId, uint256 collateralSeized);
    event CollateralFactorUpdated(uint256 newFactor);
    event LoanLimitsUpdated(uint256 minAmount, uint256 maxAmount);
    
    // Roles
    bytes32 public constant LOAN_MANAGER_ROLE = keccak256("LOAN_MANAGER_ROLE");
    
    constructor(address _cafrToken, address _stableToken) {
        require(_cafrToken != address(0), "Invalid CAFR address");
        require(_stableToken != address(0), "Invalid stablecoin address");
        
        cafRToken = IERC20(_cafrToken);
        stableToken = IERC20(_stableToken);
        
        _grantRole(DEFAULT_ADMIN_ROLE, msg.sender);
        _grantRole(LOAN_MANAGER_ROLE, msg.sender);
    }
    
    /**
     * @dev Request a loan (creates pending loan, requires collateral stake)
     */
    function requestLoan(
        uint256 collateralAmount,
        uint256 principal,
        uint256 interestRate,
        uint256 termDays
    ) external nonReentrant returns (uint256 loanId) {
        require(principal >= minLoanAmount, "Below minimum loan");
        require(principal <= maxLoanAmount, "Above maximum loan");
        require(termDays * 1 days <= MAX_LOAN_TERM, "Term too long");
        
        // Calculate required collateral
        uint256 requiredCollateral = (principal * 10000) / collateralFactor;
        require(collateralAmount >= requiredCollateral, "Insufficient collateral");
        
        // Transfer collateral from borrower
        cafRToken.safeTransferFrom(msg.sender, address(this), collateralAmount);
        
        // Create loan
        loanId = loans.length;
        loans.push(Loan({
            borrower: msg.sender,
            collateralAmount: collateralAmount,
            principal: principal,
            interestRate: interestRate,
            term: termDays * 1 days,
            startTime: 0,  // Not started yet
            amountRepaid: 0,
            active: false  // Pending activation
        }));
        
        userLoans[msg.sender].push(loanId);
        
        emit LoanRequested(msg.sender, loanId, principal);
    }
    
    /**
     * @dev Issue loan to borrower (called by loan manager)
     */
    function issueLoan(uint256 loanId) external onlyRole(LOAN_MANAGER_ROLE) nonReentrant {
        require(loanId < loans.length, "Invalid loan");
        Loan storage loan = loans[loanId];
        require(!loan.active, "Already active");
        
        // Mark as active and issue stablecoin
        loan.active = true;
        loan.startTime = block.timestamp;
        
        stableToken.safeTransfer(loan.borrower, loan.principal);
        activeLoansCount++;
        
        emit LoanIssued(loan.borrower, loanId, loan.principal);
    }
    
    /**
     * @dev Repay loan
     */
    function repayLoan(uint256 loanId, uint256 amount) external nonReentrant {
        require(loanId < loans.length, "Invalid loan");
        Loan storage loan = loans[loanId];
        require(loan.active, "Loan not active");
        require(msg.sender == loan.borrower, "Not borrower");
        
        // Calculate total due
        uint256 totalDue = calculateTotalDue(loanId);
        require(amount <= totalDue - loan.amountRepaid, "Exceeds remaining balance");
        
        // Transfer repayment
        stableToken.safeTransferFrom(msg.sender, address(this), amount);
        loan.amountRepaid += amount;
        
        // If fully repaid, return collateral
        if (loan.amountRepaid >= totalDue) {
            loan.active = false;
            cafRToken.safeTransfer(loan.borrower, loan.collateralAmount);
            activeLoansCount--;
        }
        
        emit LoanRepaid(msg.sender, loanId, amount);
    }
    
    /**
     * @dev Liquidate overdue loan
     */
    function liquidateLoan(uint256 loanId) external onlyRole(LOAN_MANAGER_ROLE) nonReentrant {
        require(loanId < loans.length, "Invalid loan");
        Loan storage loan = loans[loanId];
        require(loan.active, "Loan not active");
        
        // Check if overdue
        uint256 dueDate = loan.startTime + loan.term;
        require(block.timestamp > dueDate, "Not overdue");
        
        // Calculate liquidation amount (collateral + bonus)
        uint256 liquidationAmount = loan.collateralAmount + 
            (loan.collateralAmount * LIQUIDATION_BONUS) / 10000;
        
        loan.active = false;
        activeLoansCount--;
        
        // Transfer collateral to liquidator
        cafRToken.safeTransfer(msg.sender, liquidationAmount);
        
        emit LoanLiquidated(loan.borrower, loanId, liquidationAmount);
    }
    
    /**
     * @dev Calculate total due for a loan
     */
    function calculateTotalDue(uint256 loanId) public view returns (uint256) {
        Loan storage loan = loans[loanId];
        if (!loan.active) return loan.principal; // Simplified for inactive loans
        
        uint256 daysElapsed = (block.timestamp - loan.startTime) / 1 days;
        uint256 interest = (loan.principal * loan.interestRate * daysElapsed) / (365 * 10000);
        
        return loan.principal + interest;
    }
    
    /**
     * @dev Update collateral factor
     */
    function updateCollateralFactor(uint256 newFactor) external onlyRole(DEFAULT_ADMIN_ROLE) {
        require(newFactor > 0 && newFactor <= 10000, "Invalid factor");
        collateralFactor = newFactor;
        emit CollateralFactorUpdated(newFactor);
    }
    
    /**
     * @dev Update loan limits
     */
    function updateLoanLimits(uint256 minAmount, uint256 maxAmount) 
        external onlyRole(DEFAULT_ADMIN_ROLE) 
    {
        require(minAmount < maxAmount, "Invalid limits");
        minLoanAmount = minAmount;
        maxLoanAmount = maxAmount;
        emit LoanLimitsUpdated(minAmount, maxAmount);
    }
    
    /**
     * @dev Get user active loans
     */
    function getUserActiveLoans(address user) external view returns (uint256[] memory) {
        return userLoans[user];
    }
    
    /**
     * @dev Get loan count
     */
    function getLoanCount() external view returns (uint256) {
        return loans.length;
    }
    
    /**
     * @dev Check if loan is overdue
     */
    function isLoanOverdue(uint256 loanId) external view returns (bool) {
        Loan storage loan = loans[loanId];
        if (!loan.active) return false;
        uint256 dueDate = loan.startTime + loan.term;
        return block.timestamp > dueDate;
    }
}
