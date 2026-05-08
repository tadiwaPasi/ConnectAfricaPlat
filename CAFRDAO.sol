// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import "@openzeppelin/contracts/access/AccessControl.sol";
import "@openzeppelin/contracts/utils/math/SafeMath.sol";

/**
 * @title CAFR DAO Governance
 * @dev Decentralized governance for Connect Africa ecosystem
 * @notice Token holders can create proposals and vote on changes
 */
contract CAFRDAO is AccessControl {
    using SafeMath for uint256;
    using SafeERC20 for IERC20;
    
    // Constants
    uint256 public constant VOTING_PERIOD = 7 days;
    uint256 public constant QUORUM_THRESHOLD = 500; // 5% of total supply
    uint256 public constant PROPOSAL_THRESHOLD = 100000000 * 10**18; // 100M CAFR to create proposal
    
    // Interface to CAFR token
    IERC20 public cafRToken;
    
    // Proposal states
    enum ProposalState {
        Pending,
        Active,
        Queued,
        Defeated,
        Succeeded,
        Executed,
        Cancelled,
        Expired
    }
    
    // Proposal structure
    struct Proposal {
        string title;
        string description;
        address proposer;
        address target;
        uint256 value;
        bytes data;
        ProposalState state;
        uint256 votesFor;
        uint256 votesAgainst;
        uint256 startTime;
        uint256 endTime;
        uint256 quorumVotes;
        bool isCancelled;
    }
    
    // Proposals
    Proposal[] public proposals;
    
    // Vote tracking
    mapping(uint256 => mapping(address => bool)) public hasVoted;
    mapping(uint256 => mapping(address => uint256)) public voterStake; // Stake used for voting
    
    // Proposal creation tracking
    mapping(address => uint256) public proposalsCreated;
    
    // Timelock for execution
    mapping(address => bool) public isExecutor;
    
    // Events
    event ProposalCreated(
        uint256 indexed proposalId,
        address indexed proposer,
        string title,
        address target
    );
    event VoteCast(
        address indexed voter,
        uint256 indexed proposalId,
        bool support,
        uint256 weight
    );
    event ProposalExecuted(uint256 indexed proposalId);
    event ProposalCancelled(uint256 indexed proposalId);
    event ProposalQueued(uint256 indexed proposalId);
    event ExecutorUpdated(address indexed executor, bool status);
    event VotingPeriodUpdated(uint256 newPeriod);
    event QuorumThresholdUpdated(uint256 newThreshold);
    
    // Roles
    bytes32 public constant EXECUTOR_ROLE = keccak256("EXECUTOR_ROLE");
    
    constructor(address _cafrToken) {
        require(_cafrToken != address(0), "Invalid CAFR address");
        cafRToken = IERC20(_cafrToken);
        _grantRole(DEFAULT_ADMIN_ROLE, msg.sender);
        _grantRole(EXECUTOR_ROLE, msg.sender);
    }
    
    /**
     * @dev Create a new governance proposal
     */
    function createProposal(
        string memory title,
        string memory description,
        address target,
        uint256 value,
        bytes memory data
    ) external returns (uint256 proposalId) {
        // Check token balance
        uint256 balance = cafRToken.balanceOf(msg.sender);
        require(balance >= PROPOSAL_THRESHOLD, "Below proposal threshold");
        
        // Create proposal
        proposalId = proposals.length;
        
        proposals.push(Proposal({
            title: title,
            description: description,
            proposer: msg.sender,
            target: target,
            value: value,
            data: data,
            state: ProposalState.Pending,
            votesFor: 0,
            votesAgainst: 0,
            startTime: 0,
            endTime: 0,
            quorumVotes: 0,
            isCancelled: false
        }));
        
        proposalsCreated[msg.sender]++;
        
        emit ProposalCreated(proposalId, msg.sender, title, target);
        
        // Queue for voting after brief delay
        proposals[proposalId].state = ProposalState.Queued;
        emit ProposalQueued(proposalId);
    }
    
    /**
     * @dev Activate proposal for voting (after queuing delay)
     */
    function activateProposal(uint256 proposalId) external onlyRole(DEFAULT_ADMIN_ROLE) {
        require(proposalId < proposals.length, "Invalid proposal");
        Proposal storage proposal = proposals[proposalId];
        require(proposal.state == ProposalState.Queued, "Not queued");
        
        proposal.state = ProposalState.Active;
        proposal.startTime = block.timestamp;
        proposal.endTime = block.timestamp + VOTING_PERIOD;
        
        // Calculate required quorum
        uint256 totalSupply = cafRToken.totalSupply();
        proposal.quorumVotes = (totalSupply * QUORUM_THRESHOLD) / 10000;
    }
    
    /**
     * @dev Cast vote on a proposal
     */
    function castVote(uint256 proposalId, bool support) external {
        require(proposalId < proposals.length, "Invalid proposal");
        Proposal storage proposal = proposals[proposalId];
        require(proposal.state == ProposalState.Active, "Not active");
        require(block.timestamp <= proposal.endTime, "Voting ended");
        require(!hasVoted[proposalId][msg.sender], "Already voted");
        
        // Get voter's CAFR balance (voting weight)
        uint256 weight = cafRToken.balanceOf(msg.sender);
        require(weight > 0, "No voting power");
        
        // Record vote
        hasVoted[proposalId][msg.sender] = true;
        voterStake[proposalId][msg.sender] = weight;
        
        if (support) {
            proposal.votesFor = proposal.votesFor.add(weight);
        } else {
            proposal.votesAgainst = proposal.votesAgainst.add(weight);
        }
        
        emit VoteCast(msg.sender, proposalId, support, weight);
    }
    
    /**
     * @dev Execute a passed proposal
     */
    function executeProposal(uint256 proposalId) external payable onlyRole(EXECUTOR_ROLE) {
        require(proposalId < proposals.length, "Invalid proposal");
        Proposal storage proposal = proposals[proposalId];
        
        // Check if voting period ended
        require(block.timestamp > proposal.endTime, "Voting not ended");
        require(proposal.state == ProposalState.Active, "Not active");
        
        // Check if passed
        uint256 totalVotes = proposal.votesFor.add(proposal.votesAgainst);
        require(totalVotes >= proposal.quorumVotes, "Quorum not reached");
        require(proposal.votesFor > proposal.votesAgainst, "Proposal defeated");
        
        // Execute
        proposal.state = ProposalState.Executed;
        
        if (proposal.target != address(0)) {
            (bool success, ) = proposal.target.call{value: proposal.value}(proposal.data);
            require(success, "Execution failed");
        }
        
        emit ProposalExecuted(proposalId);
    }
    
    /**
     * @dev Cancel a proposal
     */
    function cancelProposal(uint256 proposalId) external {
        require(proposalId < proposals.length, "Invalid proposal");
        Proposal storage proposal = proposals[proposalId];
        require(!proposal.isCancelled, "Already cancelled");
        require(proposal.state == ProposalState.Pending || proposal.state == ProposalState.Active, "Cannot cancel");
        
        // Only proposer or admin can cancel
        require(msg.sender == proposal.proposer || hasRole(DEFAULT_ADMIN_ROLE, msg.sender), "Not authorized");
        
        proposal.isCancelled = true;
        proposal.state = ProposalState.Cancelled;
        
        emit ProposalCancelled(proposalId);
    }
    
    /**
     * @dev Expire a proposal (if not executed within grace period)
     */
    function expireProposal(uint256 proposalId) external onlyRole(DEFAULT_ADMIN_ROLE) {
        require(proposalId < proposals.length, "Invalid proposal");
        Proposal storage proposal = proposals[proposalId];
        require(proposal.state == ProposalState.Executed, "Not executed");
        
        proposal.state = ProposalState.Expired;
    }
    
    /**
     * @dev Update voting period
     */
    function updateVotingPeriod(uint256 newPeriod) external onlyRole(DEFAULT_ADMIN_ROLE) {
        require(newPeriod > 0, "Invalid period");
        VOTING_PERIOD = newPeriod;
        emit VotingPeriodUpdated(newPeriod);
    }
    
    /**
     * @dev Update quorum threshold
     */
    function updateQuorumThreshold(uint256 newThreshold) external onlyRole(DEFAULT_ADMIN_ROLE) {
        require(newThreshold > 0 && newThreshold <= 10000, "Invalid threshold");
        QUORUM_THRESHOLD = newThreshold;
        emit QuorumThresholdUpdated(newThreshold);
    }
    
    /**
     * @dev Add/remove executor
     */
    function setExecutor(address executor, bool status) external onlyRole(DEFAULT_ADMIN_ROLE) {
        isExecutor[executor] = status;
        if (status) {
            grantRole(EXECUTOR_ROLE, executor);
        } else {
            revokeRole(EXECUTOR_ROLE, executor);
        }
        emit ExecutorUpdated(executor, status);
    }
    
    /**
     * @dev Get proposal count
     */
    function getProposalCount() external view returns (uint256) {
        return proposals.length;
    }
    
    /**
     * @dev Get proposal details
     */
    function getProposal(uint256 proposalId) external view returns (Proposal memory) {
        return proposals[proposalId];
    }
    
    /**
     * @dev Get proposal state
     */
    function getProposalState(uint256 proposalId) external view returns (ProposalState) {
        return proposals[proposalId].state;
    }
    
    /**
     * @dev Check if user has voted
     */
    function hasUserVoted(uint256 proposalId, address user) external view returns (bool) {
        return hasVoted[proposalId][user];
    }
    
    /**
     * @dev Get voting results
     */
    function getVotingResults(uint256 proposalId) external view returns (
        uint256 votesFor,
        uint256 votesAgainst,
        uint256 totalVotes,
        uint256 quorumRequired,
        uint256 quorumReached
    ) {
        Proposal storage proposal = proposals[proposalId];
        totalVotes = proposal.votesFor.add(proposal.votesAgainst);
        uint256 quorumReachedPct = proposal.quorumVotes > 0 
            ? (totalVotes.mul(10000)).div(proposal.quorumVotes) 
            : 0;
        
        return (
            proposal.votesFor,
            proposal.votesAgainst,
            totalVotes,
            proposal.quorumVotes,
            quorumReachedPct
        );
    }
}
