# StaffLedger — Blockchain lab
A minimal employee registration, retrieval and test ETH salary DApp. No backend or build step. Use fictional data only.

## Fresh demo (repeat for every new account)
1. Install MetaMask, create/unlock an account, enable test networks and select Hoodi (560048) or Sepolia (11155111). Fund the selected account with test ETH from a faucet. A zero fiat display is not proof of zero test ETH: check the token balance on the selected network. Never buy mainnet ETH for this lab.
2. Open https://remix.ethereum.org/ in the same browser. Create EmployeeManager.sol and paste contracts/EmployeeManager.sol. Compile with Solidity 0.8.20.
3. Deploy & Run: choose Injected Provider / MetaMask (not Remix VM), approve connection, verify the funded account and network, select EmployeeManager, Value 0 Wei, estimated gas (3000000 cap if required). Deploy and approve. Wait for confirmation.
4. Under Deployed Contracts click the copy icon beside EmployeeManager. This is a new contract address, NOT the MetaMask account address.
5. From the repository root run `python -m http.server 8000` and open http://localhost:8000 (or use the GitHub Pages site). Select the same network, paste the contract address and Connect MetaMask. Keep the deploying account selected. The status shows the test ETH balance.
6. Enter Demo Employee, Developer, your own wallet address (or a second account), and 0.001 ETH. Click Add employee, confirm in MetaMask, wait for receipt. The employee ID is populated from the event.
7. Fetch employee. This is a read-only call. Click Pay salary, accept the confirmation and approve MetaMask. Wait for confirmed status and open the explorer link. A self-payment is valid but the sender's net balance decreases by gas; use a second account to demonstrate a recipient balance increase.
8. Save real screenshots: compile, deploy, connect, register, fetch, pay and explorer success. Record contract address, network and transaction hashes. Do not publish private keys or recovery phrases.

## Troubleshooting
- No bytecode / wallet address: copy the deployed contract from Remix; check matching network and successful deployment. Remix VM deployments cannot be accessed by a public MetaMask network.
- Read only: select the account that deployed the contract, or deploy a fresh contract from your current account.
- Insufficient funds: obtain test ETH for value plus gas. No frontend change can bypass this.
- Wrong network: switch MetaMask to the selected network, reconnect.
- Rejected transaction: retry and approve; do not claim success without a receipt.
- CDN error: check internet access. Use HTTP/HTTPS, not file://.

## Publish / update
For an existing clone, copy revised files into the repository root, then `git status`, `git add .`, `git commit -m "fix: simplify fresh wallet lab workflow"`, `git push origin main`. GitHub Settings > Pages > Deploy from a branch > main > /(root). Keep config.js address blank for fresh demos, or set a verified public contract address for read-only access by other accounts.

## Architecture and limitations
HTML/CSS/JS → ethers.js → MetaMask → Ethereum testnet → Solidity. 1 ETH = 10^18 Wei. The deploying account is admin. Original contract allows repeat payments and overpayment; this is a lab, not production payroll. Public records are not private. Live testing requires your funded wallet and approval.
