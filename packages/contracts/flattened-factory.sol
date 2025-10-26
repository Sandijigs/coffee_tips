[dotenv@17.2.3] injecting env (5) from .env -- tip: 🔐 prevent committing .env to code: https://dotenvx.com/precommit
// Sources flattened with hardhat v2.26.3 https://hardhat.org

// SPDX-License-Identifier: MIT

// File @openzeppelin/contracts/utils/Context.sol@v5.4.0

// Original license: SPDX_License_Identifier: MIT
// OpenZeppelin Contracts (last updated v5.0.1) (utils/Context.sol)

pragma solidity ^0.8.20;

/**
 * @dev Provides information about the current execution context, including the
 * sender of the transaction and its data. While these are generally available
 * via msg.sender and msg.data, they should not be accessed in such a direct
 * manner, since when dealing with meta-transactions the account sending and
 * paying for execution may not be the actual sender (as far as an application
 * is concerned).
 *
 * This contract is only required for intermediate, library-like contracts.
 */
abstract contract Context {
    function _msgSender() internal view virtual returns (address) {
        return msg.sender;
    }

    function _msgData() internal view virtual returns (bytes calldata) {
        return msg.data;
    }

    function _contextSuffixLength() internal view virtual returns (uint256) {
        return 0;
    }
}


// File @openzeppelin/contracts/access/Ownable.sol@v5.4.0

// Original license: SPDX_License_Identifier: MIT
// OpenZeppelin Contracts (last updated v5.0.0) (access/Ownable.sol)

pragma solidity ^0.8.20;

/**
 * @dev Contract module which provides a basic access control mechanism, where
 * there is an account (an owner) that can be granted exclusive access to
 * specific functions.
 *
 * The initial owner is set to the address provided by the deployer. This can
 * later be changed with {transferOwnership}.
 *
 * This module is used through inheritance. It will make available the modifier
 * `onlyOwner`, which can be applied to your functions to restrict their use to
 * the owner.
 */
abstract contract Ownable is Context {
    address private _owner;

    /**
     * @dev The caller account is not authorized to perform an operation.
     */
    error OwnableUnauthorizedAccount(address account);

    /**
     * @dev The owner is not a valid owner account. (eg. `address(0)`)
     */
    error OwnableInvalidOwner(address owner);

    event OwnershipTransferred(address indexed previousOwner, address indexed newOwner);

    /**
     * @dev Initializes the contract setting the address provided by the deployer as the initial owner.
     */
    constructor(address initialOwner) {
        if (initialOwner == address(0)) {
            revert OwnableInvalidOwner(address(0));
        }
        _transferOwnership(initialOwner);
    }

    /**
     * @dev Throws if called by any account other than the owner.
     */
    modifier onlyOwner() {
        _checkOwner();
        _;
    }

    /**
     * @dev Returns the address of the current owner.
     */
    function owner() public view virtual returns (address) {
        return _owner;
    }

    /**
     * @dev Throws if the sender is not the owner.
     */
    function _checkOwner() internal view virtual {
        if (owner() != _msgSender()) {
            revert OwnableUnauthorizedAccount(_msgSender());
        }
    }

    /**
     * @dev Leaves the contract without owner. It will not be possible to call
     * `onlyOwner` functions. Can only be called by the current owner.
     *
     * NOTE: Renouncing ownership will leave the contract without an owner,
     * thereby disabling any functionality that is only available to the owner.
     */
    function renounceOwnership() public virtual onlyOwner {
        _transferOwnership(address(0));
    }

    /**
     * @dev Transfers ownership of the contract to a new account (`newOwner`).
     * Can only be called by the current owner.
     */
    function transferOwnership(address newOwner) public virtual onlyOwner {
        if (newOwner == address(0)) {
            revert OwnableInvalidOwner(address(0));
        }
        _transferOwnership(newOwner);
    }

    /**
     * @dev Transfers ownership of the contract to a new account (`newOwner`).
     * Internal function without access restriction.
     */
    function _transferOwnership(address newOwner) internal virtual {
        address oldOwner = _owner;
        _owner = newOwner;
        emit OwnershipTransferred(oldOwner, newOwner);
    }
}


// File @openzeppelin/contracts/utils/ReentrancyGuard.sol@v5.4.0

// Original license: SPDX_License_Identifier: MIT
// OpenZeppelin Contracts (last updated v5.1.0) (utils/ReentrancyGuard.sol)

pragma solidity ^0.8.20;

/**
 * @dev Contract module that helps prevent reentrant calls to a function.
 *
 * Inheriting from `ReentrancyGuard` will make the {nonReentrant} modifier
 * available, which can be applied to functions to make sure there are no nested
 * (reentrant) calls to them.
 *
 * Note that because there is a single `nonReentrant` guard, functions marked as
 * `nonReentrant` may not call one another. This can be worked around by making
 * those functions `private`, and then adding `external` `nonReentrant` entry
 * points to them.
 *
 * TIP: If EIP-1153 (transient storage) is available on the chain you're deploying at,
 * consider using {ReentrancyGuardTransient} instead.
 *
 * TIP: If you would like to learn more about reentrancy and alternative ways
 * to protect against it, check out our blog post
 * https://blog.openzeppelin.com/reentrancy-after-istanbul/[Reentrancy After Istanbul].
 */
abstract contract ReentrancyGuard {
    // Booleans are more expensive than uint256 or any type that takes up a full
    // word because each write operation emits an extra SLOAD to first read the
    // slot's contents, replace the bits taken up by the boolean, and then write
    // back. This is the compiler's defense against contract upgrades and
    // pointer aliasing, and it cannot be disabled.

    // The values being non-zero value makes deployment a bit more expensive,
    // but in exchange the refund on every call to nonReentrant will be lower in
    // amount. Since refunds are capped to a percentage of the total
    // transaction's gas, it is best to keep them low in cases like this one, to
    // increase the likelihood of the full refund coming into effect.
    uint256 private constant NOT_ENTERED = 1;
    uint256 private constant ENTERED = 2;

    uint256 private _status;

    /**
     * @dev Unauthorized reentrant call.
     */
    error ReentrancyGuardReentrantCall();

    constructor() {
        _status = NOT_ENTERED;
    }

    /**
     * @dev Prevents a contract from calling itself, directly or indirectly.
     * Calling a `nonReentrant` function from another `nonReentrant`
     * function is not supported. It is possible to prevent this from happening
     * by making the `nonReentrant` function external, and making it call a
     * `private` function that does the actual work.
     */
    modifier nonReentrant() {
        _nonReentrantBefore();
        _;
        _nonReentrantAfter();
    }

    function _nonReentrantBefore() private {
        // On the first call to nonReentrant, _status will be NOT_ENTERED
        if (_status == ENTERED) {
            revert ReentrancyGuardReentrantCall();
        }

        // Any calls to nonReentrant after this point will fail
        _status = ENTERED;
    }

    function _nonReentrantAfter() private {
        // By storing the original value once again, a refund is triggered (see
        // https://eips.ethereum.org/EIPS/eip-2200)
        _status = NOT_ENTERED;
    }

    /**
     * @dev Returns true if the reentrancy guard is currently set to "entered", which indicates there is a
     * `nonReentrant` function in the call stack.
     */
    function _reentrancyGuardEntered() internal view returns (bool) {
        return _status == ENTERED;
    }
}


// File contracts/CoffeeTips.sol

// Original license: SPDX_License_Identifier: MIT
pragma solidity ^0.8.24;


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


// File contracts/CoffeeTipsFactory.sol

// Original license: SPDX_License_Identifier: MIT
pragma solidity ^0.8.24;

/**
 * @title CoffeeTipsFactory
 * @notice Factory contract for deploying individual CoffeeTips contracts
 * @dev Allows creators to deploy their own tip jar contracts with unique addresses
 */
contract CoffeeTipsFactory {
    /*//////////////////////////////////////////////////////////////
                                STORAGE
    //////////////////////////////////////////////////////////////*/

    /// @notice Mapping from creator address to their tip jar contract
    mapping(address => address) public creatorTipJars;

    /// @notice Array of all deployed tip jar contracts
    address[] public allTipJars;

    /// @notice Mapping to check if an address is a valid tip jar
    mapping(address => bool) public isTipJar;

    /*//////////////////////////////////////////////////////////////
                                 EVENTS
    //////////////////////////////////////////////////////////////*/

    /// @notice Emitted when a new tip jar is created
    event TipJarCreated(
        address indexed creator,
        address indexed tipJar,
        uint256 timestamp
    );

    /*//////////////////////////////////////////////////////////////
                                 ERRORS
    //////////////////////////////////////////////////////////////*/

    /// @notice Thrown when creator already has a tip jar
    error TipJarAlreadyExists();

    /// @notice Thrown when creator address is zero
    error InvalidCreator();

    /*//////////////////////////////////////////////////////////////
                            CORE FUNCTIONS
    //////////////////////////////////////////////////////////////*/

    /**
     * @notice Create a new tip jar for the caller
     * @return tipJar Address of the newly created tip jar contract
     */
    function createTipJar() external returns (address tipJar) {
        if (creatorTipJars[msg.sender] != address(0)) revert TipJarAlreadyExists();

        // Deploy new CoffeeTips contract
        CoffeeTips newTipJar = new CoffeeTips(msg.sender);
        tipJar = address(newTipJar);

        // Store references
        creatorTipJars[msg.sender] = tipJar;
        allTipJars.push(tipJar);
        isTipJar[tipJar] = true;

        emit TipJarCreated(msg.sender, tipJar, block.timestamp);

        return tipJar;
    }

    /**
     * @notice Create a tip jar for a specific creator address
     * @param creator Address of the creator
     * @return tipJar Address of the newly created tip jar contract
     * @dev Useful for creating tip jars on behalf of others
     */
    function createTipJarFor(address creator) external returns (address tipJar) {
        if (creator == address(0)) revert InvalidCreator();
        if (creatorTipJars[creator] != address(0)) revert TipJarAlreadyExists();

        // Deploy new CoffeeTips contract
        CoffeeTips newTipJar = new CoffeeTips(creator);
        tipJar = address(newTipJar);

        // Store references
        creatorTipJars[creator] = tipJar;
        allTipJars.push(tipJar);
        isTipJar[tipJar] = true;

        emit TipJarCreated(creator, tipJar, block.timestamp);

        return tipJar;
    }

    /*//////////////////////////////////////////////////////////////
                            VIEW FUNCTIONS
    //////////////////////////////////////////////////////////////*/

    /**
     * @notice Get the tip jar address for a creator
     * @param creator Address of the creator
     * @return Address of the creator's tip jar (zero address if none exists)
     */
    function getTipJar(address creator) external view returns (address) {
        return creatorTipJars[creator];
    }

    /**
     * @notice Get total number of tip jars created
     * @return Total count of tip jars
     */
    function getTotalTipJars() external view returns (uint256) {
        return allTipJars.length;
    }

    /**
     * @notice Get a paginated list of tip jar addresses
     * @param startIndex Starting index (inclusive)
     * @param endIndex Ending index (exclusive)
     * @return Array of tip jar addresses
     */
    function getTipJars(uint256 startIndex, uint256 endIndex)
        external
        view
        returns (address[] memory)
    {
        require(startIndex < allTipJars.length, "Invalid start index");
        require(endIndex <= allTipJars.length, "Invalid end index");
        require(startIndex < endIndex, "Invalid range");

        uint256 length = endIndex - startIndex;
        address[] memory result = new address[](length);

        for (uint256 i = 0; i < length; i++) {
            result[i] = allTipJars[startIndex + i];
        }

        return result;
    }

    /**
     * @notice Check if a creator has a tip jar
     * @param creator Address of the creator
     * @return True if the creator has a tip jar
     */
    function hasTipJar(address creator) external view returns (bool) {
        return creatorTipJars[creator] != address(0);
    }
}
