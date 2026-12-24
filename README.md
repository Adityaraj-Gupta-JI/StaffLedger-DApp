# StaffLedger — Employee Management DApp
Academic Solidity / MetaMask lab. Hoodi by default; Sepolia optional. Test ETH only.

## Run
1. Open https://remix.ethereum.org and compile `contracts/EmployeeManager.sol` using Solidity 0.8.20.
2. If already deployed, recover the contract address from MetaMask deployment activity or Remix Deployed Contracts. Otherwise deploy with MetaMask on Hoodi, value 0 Wei, estimated gas (3,000,000 cap if needed). Confirm and copy the contract address, not the wallet.
3. Run `python -m http.server 8000` from this directory and open http://localhost:8000.
4. Enter the contract address, select the matching network and connect the deploying account. The app checks bytecode and admin.
5. Register fictional employee details with a second wallet and 0.001 test ETH. Wait for confirmation. Fetch the actual ID (first employee is 1). Pay salary, confirm in MetaMask and check explorer receipt and recipient balance.
6. Set address and chainId in config.js for public deployment. Never commit seed phrases or private keys.

## Publish
Create an empty GitHub repository named StaffLedger-DApp. Run `git init -b main`, `git add .`, `git commit -m "feat: complete employee management dapp"`, `git remote add origin https://github.com/YOUR_USERNAME/StaffLedger-DApp.git`, `git push -u origin main`. In Settings > Pages select Deploy from a branch, main, /(root). Open the generated HTTPS URL and repeat the connection test.

## Architecture
Browser -> ethers.js v6 -> MetaMask -> Ethereum testnet -> EmployeeManager. Reads use eth_call; writes are signed transactions. Salary is stored in Wei (1 ETH = 10^18 Wei). Contract source and ABI are recovered from supplied assignment. No backend or database required.

## Limitations
Original contract preserved for compatibility; it allows overpayment and repeat payments, and lacks input validation on-chain. UI sends exact salary and validates inputs, but this is not production payroll. All records are public. CDN internet access required. No live wallet or deployment was verified in this workspace. See docs/TESTING.md.
