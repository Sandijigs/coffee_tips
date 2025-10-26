// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title CoffeeTips
 * @notice A production-ready smart contract for receiving and managing on-chain coffee tips
 * @dev Implements secure ETH tipping with metadata storage, pagination, and comprehensive statistics
 * @author Onchain Coffee Tips Team
 */
contract CoffeeTips is ReentrancyGuard, Ownable {
    /*//////////////////////////////////////////////////////////////
                                 ERRORS
    //////////////////////////////////////////////////////////////*/

    /// @notice Thrown when tip amount is below minimum required
    error TipTooSmall();

    /// @notice Thrown when message exceeds maximum character limit
    error MessageTooLong();

    /// @notice Thrown when there is no balance to withdraw
    error NoBalanceToWithdraw();

    /// @notice Thrown when ETH transfer fails
    error TransferFailed();

    /// @notice Thrown when invalid pagination indices are provided
    error InvalidIndices();

    /// @notice Thrown when beneficiary address is zero address
    error InvalidBeneficiary();

    /*//////////////////////////////////////////////////////////////
                                CONSTANTS
    //////////////////////////////////////////////////////////////*/

    /// @notice Minimum tip amount in wei (0.001 ETH)
    uint256 public constant MIN_TIP_AMOUNT = 0.001 ether;

    /// @notice Maximum message length in characters
    uint256 public constant MAX_MESSAGE_LENGTH = 280;

    /// @notice Maximum number of tips to return in a single query
    uint256 public constant MAX_TIPS_PER_QUERY = 50;

    /*//////////////////////////////////////////////////////////////
                                STORAGE
    //////////////////////////////////////////////////////////////*/

    /// @notice Struct to store tip information
    struct Tip {
        address tipper;
        uint256 amount;
        string message;
        uint256 timestamp;
        uint256 season;
    }

    /// @notice Array storing all tips received
    Tip[] private tips;

    /// @notice Creator's current withdrawable balance
    uint256 private creatorBalance;

    /// @notice Current season/period for tip collection
    uint256 public currentSeason;

    /// @notice Optional beneficiary address that can receive withdrawals
    address public beneficiary;

    /// @notice Mapping to track total tips per tipper
    mapping(address => uint256) public tipperTotals;

    /// @notice Mapping to track tip count per tipper
    mapping(address => uint256) public tipperCounts;

    /// @notice Array to track unique tippers for leaderboard
    address[] private uniqueTippers;

    /// @notice Mapping to check if address has tipped before
    mapping(address => bool) private hasTipped;

    /*//////////////////////////////////////////////////////////////
                                 EVENTS
    //////////////////////////////////////////////////////////////*/

    /// @notice Emitted when a tip is received
    event TipReceived(
        address indexed tipper,
        uint256 amount,
        string message,
        uint256 timestamp,
        uint256 indexed season,
        uint256 tipIndex
    );

    /// @notice Emitted when creator withdraws balance
    event Withdrawal(
        address indexed creator,
        address indexed recipient,
        uint256 amount,
        uint256 timestamp
    );

    /// @notice Emitted when a new season begins
    event NewSeason(uint256 indexed season, uint256 timestamp);

    /// @notice Emitted when beneficiary is set or updated
    event BeneficiarySet(address indexed oldBeneficiary, address indexed newBeneficiary);

    /*//////////////////////////////////////////////////////////////
                              CONSTRUCTOR
    //////////////////////////////////////////////////////////////*/

    /**
     * @notice Initializes the contract with the creator's address
     * @param _creator The address of the content creator receiving tips
     * @dev The creator is set as the contract owner
     */
    constructor(address _creator) Ownable(_creator) {
        currentSeason = 1;
        emit NewSeason(1, block.timestamp);
    }

    /*//////////////////////////////////////////////////////////////
                            CORE FUNCTIONS
    //////////////////////////////////////////////////////////////*/

    /**
     * @notice Send a tip to the creator with an optional message
     * @param message Optional message to accompany the tip (max 280 characters)
     * @dev Requires minimum tip amount of 0.001 ETH
     */
    function sendTip(string calldata message) external payable {
        if (msg.value < MIN_TIP_AMOUNT) revert TipTooSmall();
        if (bytes(message).length > MAX_MESSAGE_LENGTH) revert MessageTooLong();

        // Update creator balance
        creatorBalance += msg.value;

        // Track tipper statistics
        if (!hasTipped[msg.sender]) {
            uniqueTippers.push(msg.sender);
            hasTipped[msg.sender] = true;
        }
        tipperTotals[msg.sender] += msg.value;
        tipperCounts[msg.sender] += 1;

        // Store tip
        tips.push(Tip({
            tipper: msg.sender,
            amount: msg.value,
            message: message,
            timestamp: block.timestamp,
            season: currentSeason
        }));

        emit TipReceived(
            msg.sender,
            msg.value,
            message,
            block.timestamp,
            currentSeason,
            tips.length - 1
        );
    }

    /**
     * @notice Withdraw accumulated balance to creator or beneficiary
     * @dev Protected by ReentrancyGuard, only callable by owner
     */
    function withdrawBalance() external onlyOwner nonReentrant {
        uint256 amount = creatorBalance;
        if (amount == 0) revert NoBalanceToWithdraw();

        // Reset balance before transfer (CEI pattern)
        creatorBalance = 0;

        // Determine recipient (beneficiary or owner)
        address recipient = beneficiary != address(0) ? beneficiary : owner();

        // Transfer ETH
        (bool success, ) = payable(recipient).call{value: amount}("");
        if (!success) revert TransferFailed();

        emit Withdrawal(owner(), recipient, amount, block.timestamp);
    }

    /*//////////////////////////////////////////////////////////////
                            VIEW FUNCTIONS
    //////////////////////////////////////////////////////////////*/

    /**
     * @notice Get a paginated list of tips
     * @param startIndex Starting index (inclusive)
     * @param endIndex Ending index (exclusive)
     * @return Array of Tip structs within the specified range
     * @dev Returns tips in chronological order. Use getTotalTips() to determine valid ranges
     */
    function getTips(uint256 startIndex, uint256 endIndex)
        external
        view
        returns (Tip[] memory)
    {
        if (startIndex >= tips.length) revert InvalidIndices();
        if (endIndex > tips.length) revert InvalidIndices();
        if (startIndex >= endIndex) revert InvalidIndices();
        if (endIndex - startIndex > MAX_TIPS_PER_QUERY) revert InvalidIndices();

        uint256 length = endIndex - startIndex;
        Tip[] memory result = new Tip[](length);

        for (uint256 i = 0; i < length; i++) {
            result[i] = tips[startIndex + i];
        }

        return result;
    }

    /**
     * @notice Get the most recent tips (up to 50)
     * @param count Number of recent tips to retrieve (max 50)
     * @return Array of the most recent Tip structs
     */
    function getRecentTips(uint256 count) external view returns (Tip[] memory) {
        if (count > MAX_TIPS_PER_QUERY) count = MAX_TIPS_PER_QUERY;
        if (count > tips.length) count = tips.length;
        if (count == 0) return new Tip[](0);

        Tip[] memory result = new Tip[](count);
        uint256 startIndex = tips.length - count;

        for (uint256 i = 0; i < count; i++) {
            result[i] = tips[startIndex + i];
        }

        return result;
    }

    /**
     * @notice Get creator's current withdrawable balance
     * @return Current balance in wei
     */
    function getCreatorBalance() external view returns (uint256) {
        return creatorBalance;
    }

    /**
     * @notice Get total number of tips received
     * @return Total tip count
     */
    function getTotalTips() external view returns (uint256) {
        return tips.length;
    }

    /**
     * @notice Get comprehensive statistics about tips
     * @return totalAmount Total ETH received across all tips
     * @return averageTip Average tip amount in wei
     * @return tipCount Total number of tips
     * @return uniqueTipperCount Number of unique tippers
     */
    function getTipStats() external view returns (
        uint256 totalAmount,
        uint256 averageTip,
        uint256 tipCount,
        uint256 uniqueTipperCount
    ) {
        tipCount = tips.length;
        uniqueTipperCount = uniqueTippers.length;

        if (tipCount == 0) {
            return (0, 0, 0, 0);
        }

        for (uint256 i = 0; i < tipCount; i++) {
            totalAmount += tips[i].amount;
        }

        averageTip = totalAmount / tipCount;

        return (totalAmount, averageTip, tipCount, uniqueTipperCount);
    }

    /**
     * @notice Get leaderboard of top tippers
     * @param limit Maximum number of tippers to return
     * @return topTippers Array of tipper addresses sorted by total amount
     * @return amounts Array of corresponding total tip amounts
     * @dev Returns data sorted in descending order by amount
     */
    function getTopTippers(uint256 limit)
        external
        view
        returns (address[] memory topTippers, uint256[] memory amounts)
    {
        uint256 tipperCount = uniqueTippers.length;
        if (limit > tipperCount) limit = tipperCount;
        if (limit == 0) return (new address[](0), new uint256[](0));

        // Create arrays for sorting
        address[] memory allTippers = new address[](tipperCount);
        uint256[] memory allAmounts = new uint256[](tipperCount);

        for (uint256 i = 0; i < tipperCount; i++) {
            allTippers[i] = uniqueTippers[i];
            allAmounts[i] = tipperTotals[uniqueTippers[i]];
        }

        // Simple bubble sort for small datasets
        for (uint256 i = 0; i < tipperCount - 1; i++) {
            for (uint256 j = 0; j < tipperCount - i - 1; j++) {
                if (allAmounts[j] < allAmounts[j + 1]) {
                    // Swap amounts
                    uint256 tempAmount = allAmounts[j];
                    allAmounts[j] = allAmounts[j + 1];
                    allAmounts[j + 1] = tempAmount;

                    // Swap addresses
                    address tempAddress = allTippers[j];
                    allTippers[j] = allTippers[j + 1];
                    allTippers[j + 1] = tempAddress;
                }
            }
        }

        // Return top N
        topTippers = new address[](limit);
        amounts = new uint256[](limit);

        for (uint256 i = 0; i < limit; i++) {
            topTippers[i] = allTippers[i];
            amounts[i] = allAmounts[i];
        }

        return (topTippers, amounts);
    }

    /**
     * @notice Get statistics for a specific tipper
     * @param tipper Address of the tipper
     * @return totalAmount Total amount tipped by this address
     * @return tipCount Number of tips from this address
     */
    function getTipperStats(address tipper)
        external
        view
        returns (uint256 totalAmount, uint256 tipCount)
    {
        return (tipperTotals[tipper], tipperCounts[tipper]);
    }

    /**
     * @notice Get tips for the current season
     * @return seasonTips Array of tips from current season
     * @return seasonTotal Total ETH in current season
     */
    function getCurrentSeasonStats()
        external
        view
        returns (Tip[] memory seasonTips, uint256 seasonTotal)
    {
        // Count tips in current season
        uint256 count = 0;
        for (uint256 i = 0; i < tips.length; i++) {
            if (tips[i].season == currentSeason) {
                count++;
            }
        }

        // Create array of current season tips
        seasonTips = new Tip[](count);
        uint256 index = 0;

        for (uint256 i = 0; i < tips.length; i++) {
            if (tips[i].season == currentSeason) {
                seasonTips[index] = tips[i];
                seasonTotal += tips[i].amount;
                index++;
            }
        }

        return (seasonTips, seasonTotal);
    }

    /*//////////////////////////////////////////////////////////////
                           ADMIN FUNCTIONS
    //////////////////////////////////////////////////////////////*/

    /**
     * @notice Start a new tip collection season
     * @dev Only callable by owner. Useful for organizing tips by time periods
     */
    function startNewSeason() external onlyOwner {
        currentSeason++;
        emit NewSeason(currentSeason, block.timestamp);
    }

    /**
     * @notice Set a beneficiary address to receive withdrawals instead of owner
     * @param _beneficiary Address of the beneficiary (use zero address to disable)
     * @dev Only callable by owner. Useful for delegating tip collection
     */
    function setBeneficiary(address _beneficiary) external onlyOwner {
        address oldBeneficiary = beneficiary;
        beneficiary = _beneficiary;
        emit BeneficiarySet(oldBeneficiary, _beneficiary);
    }

    /*//////////////////////////////////////////////////////////////
                        EMERGENCY FUNCTIONS
    //////////////////////////////////////////////////////////////*/

    /**
     * @notice Emergency function to recover stuck ETH (should never be needed)
     * @dev Only callable by owner, only works if there's excess ETH beyond creator balance
     */
    function emergencyWithdraw() external onlyOwner nonReentrant {
        uint256 contractBalance = address(this).balance;
        uint256 excess = contractBalance > creatorBalance ? contractBalance - creatorBalance : 0;

        if (excess > 0) {
            (bool success, ) = payable(owner()).call{value: excess}("");
            if (!success) revert TransferFailed();
        }
    }

    /**
     * @notice Fallback function to accept direct ETH transfers
     * @dev Direct transfers will create a tip with empty message
     */
    receive() external payable {
        if (msg.value < MIN_TIP_AMOUNT) revert TipTooSmall();

        creatorBalance += msg.value;

        if (!hasTipped[msg.sender]) {
            uniqueTippers.push(msg.sender);
            hasTipped[msg.sender] = true;
        }
        tipperTotals[msg.sender] += msg.value;
        tipperCounts[msg.sender] += 1;

        tips.push(Tip({
            tipper: msg.sender,
            amount: msg.value,
            message: "",
            timestamp: block.timestamp,
            season: currentSeason
        }));

        emit TipReceived(
            msg.sender,
            msg.value,
            "",
            block.timestamp,
            currentSeason,
            tips.length - 1
        );
    }
}
