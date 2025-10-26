// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "./CoffeeTips.sol";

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
