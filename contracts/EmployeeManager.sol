// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract EmployeeManager {
    address public admin;

    struct Employee {
        uint256 id;
        string name;
        string role;
        address payable wallet;
        uint256 salaryInWei;
        bool isActive;
    }

    mapping(uint256 => Employee) public employees;
    uint256 public employeeCount;

    event EmployeeAdded(uint256 id, string name, address wallet);
    event SalaryPaid(uint256 id, address wallet, uint256 amount);

    modifier onlyAdmin() {
        require(msg.sender == admin, "Only admin can perform this action");
        _;
    }

    constructor() {
        admin = msg.sender;
    }

    // Add a new employee
    function addEmployee(
        string memory _name,
        string memory _role,
        address payable _wallet,
        uint256 _salaryInWei
    ) public onlyAdmin {
        employeeCount++;
        employees[employeeCount] = Employee(
            employeeCount,
            _name,
            _role,
            _wallet,
            _salaryInWei,
            true
        );
        emit EmployeeAdded(employeeCount, _name, _wallet);
    }

    // Pay employee in ETH (triggers real ETH transaction)
    function payEmployee(uint256 _id) public payable onlyAdmin {
        Employee memory emp = employees[_id];
        require(emp.isActive, "Employee does not exist or is inactive");
        require(msg.value >= emp.salaryInWei, "Insufficient ETH sent for salary");

        (bool sent, ) = emp.wallet.call{value: msg.value}("");
        require(sent, "Failed to send ETH");

        emit SalaryPaid(_id, emp.wallet, msg.value);
    }

    // Fetch employee details
    function getEmployee(uint256 _id) public view returns (Employee memory) {
        return employees[_id];
    }
}
