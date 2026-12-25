<h1 align="center">StaffLedger</h1>
<p align="center"><strong>Decentralized Employee Management and Testnet Payroll</strong></p>

<div align="center">

[![Solidity](https://img.shields.io/badge/Solidity-0.8.20-363636?logo=solidity)](https://soliditylang.org/)
[![Ethereum](https://img.shields.io/badge/Ethereum-Hoodi-627EEA?logo=ethereum)](https://hoodi.etherscan.io/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![ethers.js](https://img.shields.io/badge/ethers.js-v6-blue)](https://docs.ethers.org/v6/)
[![MetaMask](https://img.shields.io/badge/Wallet-MetaMask-F6851B)](https://metamask.io/)
[![Academic](https://img.shields.io/badge/Project-Academic%20Lab-18574C)](https://github.com/Adityaraj-Gupta-JI/StaffLedger-DApp)
[![Issues](https://img.shields.io/github/issues/Adityaraj-Gupta-JI/StaffLedger-DApp)](https://github.com/Adityaraj-Gupta-JI/StaffLedger-DApp/issues)
[![Live Demo](https://img.shields.io/badge/Live%20Demo-Cloudflare%20Pages-F38020?logo=cloudflare&logoColor=white)](https://staffledger.pages.dev/)

</div>

---

## About

StaffLedger is a browser-based decentralized application (DApp) developed for a Distributed Ledger Technology laboratory experiment. It demonstrates employee registration, retrieval of blockchain records, administrator-controlled operations and salary transfers using a Solidity smart contract, MetaMask and the Ethereum Hoodi test network. No conventional backend or database is required.

**Use test ETH only.** Employee information and transaction records on public testnets are public. Use fictional names and roles; never enter student identifiers, private keys or recovery phrases into the application.

## Table of contents

- [Problem statement](#problem-statement)
- [Solution and architecture](#solution-and-architecture)
- [Technology stack](#technology-stack)
- [Repository structure](#repository-structure)
- [Getting started](#getting-started)
- [Practical procedure](#practical-procedure)
- [Direct interaction in Remix](#direct-interaction-in-remix)
- [Execution evidence](#execution-evidence)
- [Troubleshooting](#troubleshooting)
- [Frontend deployment](#frontend-deployment)
- [Dependencies and limitations](#dependencies-and-limitations)
- [Future scope](#future-scope)
- [Author and references](#author-and-references)

## Problem statement

Conventional employee management systems depend on centralized storage and payment processing. This experiment explores how a smart contract can maintain employee records, enforce administrator authorization and execute auditable testnet transfers. The objective is to demonstrate the complete interaction between a web interface, a wallet and a distributed ledger, rather than replace a production payroll system.

## Solution and architecture

```mermaid
flowchart LR
    A[StaffLedger GUI] --> B[ethers.js]
    B --> C[MetaMask wallet]
    C --> D[Ethereum Hoodi]
    D --> E[EmployeeManager contract]
    E --> F[Employee records]
    E --> G[Recipient wallet]
    D --> H[Block explorer]
    I[Remix IDE] --> C
```

The deploying account becomes the administrator. Employee records are indexed by an incrementing identifier. Read operations retrieve stored records; write operations require a signed transaction. Salary payments forward the supplied test ETH to the registered recipient.

| Function | Purpose | Operation |
| --- | --- | --- |
| `admin()` | Read administrator address | Read |
| `employeeCount()` | Read total employee count | Read |
| `addEmployee(name, role, wallet, salaryInWei)` | Register employee | Admin transaction |
| `getEmployee(id)` | Retrieve employee record | Read |
| `payEmployee(id)` | Forward supplied ETH to recipient | Payable admin transaction |

## Technology stack

| Technology | Role |
| --- | --- |
| Solidity 0.8.20 | Smart contract implementation |
| HTML, CSS, JavaScript | Browser interface |
| ethers.js v6 | ABI encoding and blockchain interaction |
| MetaMask | Account management and transaction signing |
| Remix IDE | Compilation, deployment and direct contract interaction |
| Ethereum Hoodi | Public test network |
| Etherscan | Transaction inspection |
| Python HTTP server | Local static hosting |

## Repository structure

```text
StaffLedger-DApp/
├── .github/
├── assets/
│   ├── evidence/
│   └── screenshots/
├── contracts/EmployeeManager.sol
├── docs/TESTING.md
├── abi.js
├── app.js
├── config.js
├── index.html
├── style.css
└── README.md
```

## Getting started

### Prerequisites

- Desktop browser supporting the MetaMask extension (Chrome, Edge or compatible Chromium browser).
- MetaMask installed from https://metamask.io/ and an unlocked account.
- Git and Python 3 for local execution.
- Internet access for Remix, ethers.js, the faucet and blockchain RPC.
- Hoodi test ETH for deployment and transaction fees.

### Local installation

```powershell
git clone https://github.com/Adityaraj-Gupta-JI/StaffLedger-DApp.git
cd StaffLedger-DApp
python -m http.server 8000
```

Open http://localhost:8000 in the browser containing MetaMask. Keep the terminal running. On Windows, use `py -m http.server 8000` if `python` is unavailable. Do not open `index.html` directly using a `file://` URL. If port 8000 is occupied, use 8001 and open the matching URL.

No npm installation or backend configuration is required. Optional syntax checks (Node.js installed):

```powershell
node --check app.js
node --check abi.js
node --check config.js
```

## Practical procedure

### 1. Configure MetaMask and switch to Hoodi

1. Install MetaMask from its official website. Create or unlock a wallet and select the account that will deploy the contract.
2. Enable test networks in the network selector or settings if needed. Select Ethereum Hoodi.
3. If Hoodi is absent, add a custom network using the following values. Confirm the network details before saving.

| Field | Value |
| --- | --- |
| Network name | Ethereum Hoodi |
| RPC URL | `https://rpc.hoodi.ethpandaops.io` |
| Chain ID | `560048` |
| Currency symbol | ETH |
| Explorer | `https://hoodi.etherscan.io` |

4. Copy the account's public Ethereum address using the copy button. Keep the same account for deployment and GUI write operations.

### 2. Obtain test ETH using the Hoodi faucet

1. Open https://hoodi-faucet.pk910.de/.
2. Paste the public wallet address, complete any required verification and start mining.
3. Wait until the reward meets the faucet's displayed minimum claim amount. Stop mining and claim the reward.
4. Wait for the claim transaction to be confirmed. Open MetaMask on Hoodi and check the token balance.
5. Ensure the balance covers contract deployment, registration, salary and payment gas. The recorded experiment received 0.55 HodETH; this is an example, not a required amount.

The faucet's mining activity earns testnet rewards; it is not Ethereum consensus mining. Test ETH has no intended monetary value. Ignore fiat estimates shown by the wallet. Never buy real ETH for this experiment.

![Hoodi faucet mining](assets/screenshots/01-faucet-mining.webp)

*Figure 1 — Faucet mining session.*

![Confirmed faucet funding](assets/screenshots/02-faucet-reward.webp)

*Figure 2 — Confirmed Hoodi faucet reward and wallet balance.*

### 3. Compile the smart contract in Remix

1. Open https://remix.ethereum.org/ and use the official Remix interface in the same browser as MetaMask.
2. Open File Explorer and create `EmployeeManager.sol`.
3. Copy the complete contents of `contracts/EmployeeManager.sol` into the Remix file and save it. On Windows, the following command copies the source:

```powershell
Get-Content .\contracts\EmployeeManager.sol -Raw | Set-Clipboard
```

4. Open Solidity Compiler, select compiler `0.8.20`, and click Compile EmployeeManager.sol.
5. Wait for successful compilation.

### 4. Connect Remix to MetaMask

1. Open Deploy & Run Transactions.
2. Select **Browser Extension**, then **MetaMask** (older versions may call this Injected Provider).
3. Approve the connection request. Check that the account address matches the funded wallet and that Remix shows Ethereum Hoodi (560048).
4. Do not select Remix VM or WalletConnect for this Hoodi workflow. If a stale session exists, use Reset beside Environment and reconnect.

### 5. Deploy EmployeeManager

| Deployment field | Setting |
| --- | --- |
| Contract | EmployeeManager |
| Network | Ethereum Hoodi (560048) |
| Value | 0 Wei |
| Gas limit | Auto |
| Verify Contract on Explorers | Off (optional source verification) |
| Constructor arguments | None |

1. Click Deploy and review the MetaMask confirmation. Cancel if it says Ethereum Mainnet or any network other than Hoodi.
2. Confirm and wait for the transaction to be mined.
3. Open Deployed Contracts and copy the address next to EmployeeManager. This is the **contract address**, not the wallet address or transaction hash.
4. Expand the contract and call `admin()` and `employeeCount()`. The administrator should match your wallet; a fresh deployment should have zero employees.
5. Keep the contract address for the next step. A new account can deploy its own instance without changing the application source.

![Contract deployment and source verification](assets/screenshots/12-source-verification.webp)

*Figure 3 — Successful deployment and Sourcify source verification; Etherscan source verification was skipped.*

### 6. Connect StaffLedger GUI

1. Open http://localhost:8000 (or your published frontend).
2. Select **Hoodi** in the Network dropdown.
3. Paste the deployed contract address into **Deployed contract address**.
4. Click **Connect MetaMask** and approve access if prompted.
5. Check that the displayed account is marked **Admin**. If it is Read only, switch to the account that deployed the contract and reconnect.

![DApp connection](assets/screenshots/05-admin-connection.webp)

*Figure 4 — StaffLedger connected to the deployed contract.*

### 7. Register an employee

Use the following example inputs:

| GUI field | Input |
| --- | --- |
| Name | Alex Morgan |
| Role | Software Developer |
| Recipient wallet | Your public MetaMask address or a second account |
| Salary (test ETH) | `0.001` |

1. Click **Add employee**.
2. Review the MetaMask transaction: Hoodi network, correct contract, zero ETH value (registration only requires gas).
3. Confirm and wait until the GUI displays `Confirmed: 0x...`.
4. Record the transaction hash and employee ID. The GUI retrieves the new employee ID from the registration event when available.

### 8. Retrieve employee details

1. Enter the employee ID (normally `1` for the first registration in a fresh contract).
2. Click **Fetch employee**.
3. Verify the displayed name, role, wallet and salary against the registration inputs.
4. No transaction approval or gas payment is required for this read-only operation.

![Remix read-only verification](assets/screenshots/13-function-verification.png)

*Figure 5 — Remix read-only calls and employee count of one after registration.*

### 9. Execute salary payment

1. Enter the registered employee ID and fetch the record.
2. Click **Pay salary in test ETH**.
3. Review the browser confirmation showing the recipient and salary. Click OK.
4. Review MetaMask: network Hoodi, destination EmployeeManager, transaction value `0.001 ETH` plus gas for the example above.
5. Confirm and wait for a new confirmed transaction hash in the GUI.
6. Click **View transaction on explorer** before performing another operation.
7. Verify Success, sender, contract destination, value and internal transfer to the employee wallet. Inspect the SalaryPaid event if decoded, or the raw event logs.

If the administrator pays their own wallet, the salary returns to that wallet and its net balance decreases by gas fees. A second account makes the recipient balance change easier to demonstrate. Do not repeat a pending transaction until its status has been checked.

## Direct interaction in Remix

Use the same deployed contract and administrator account. In the Deployed Contracts tab, expand the corresponding functions.

| Function | Inputs | Remix Value |
| --- | --- | --- |
| `admin` | None | 0 Wei |
| `employeeCount` | None | 0 Wei |
| `addEmployee` | `Alex Morgan`, `Software Developer`, recipient address, `1000000000000000` | 0 Wei |
| `getEmployee` | Registered employee ID | 0 Wei |
| `payEmployee` | Registered employee ID | `1000000000000000` Wei |

Click the function's call or transact button as appropriate. Confirm write transactions in MetaMask. Reset Value to zero after payment. `0.001 ETH = 1000000000000000 Wei`. Registering again creates another employee ID; paying again sends another payment. The GUI and Remix share the same contract state.

## Execution evidence

The experiment recorded confirmed faucet funding, successful contract deployment, administrator connection, employee registration and on-chain retrieval. A salary payment of 0.001 test ETH was confirmed on Hoodi. The administrator and recipient were the same wallet, so the payment returned to the sender through the contract, with gas fees incurred.

| Check | Recorded result |
| --- | --- |
| Faucet funding | 0.55 HodETH confirmed |
| Compilation and deployment | Successful |
| Administrator connection | Successful |
| Employee registration and retrieval | Successful |
| Salary transfer | Confirmed: 0.001 test ETH |
| Salary transaction block | 4283674 |

[View confirmed salary transaction on Hoodi Etherscan](https://hoodi.etherscan.io/tx/0xa4911582adbe99e85f886179bf8511420e82f7647b046ed40f83fb6fef4f3f19)

![Hoodi explorer transaction verification](assets/screenshots/14-explorer-verification.webp)

*Figure 6 — Explorer reports Success and an internal transfer of 0.001 test ETH from the contract to the recipient.*

Additional screenshots may be stored locally for the academic report. Avoid publishing screenshots containing student identifiers or unrelated personal information.

## Troubleshooting

| Issue | Resolution |
| --- | --- |
| WalletConnect client disconnected | Reset Remix and select Browser Extension → MetaMask |
| Unsupported Hoodi network in WalletConnect | Use the browser extension provider directly |
| Ethereum Mainnet deployment prompt | Cancel; switch wallet and Remix to Hoodi |
| No contract bytecode | Copy the deployed contract address and check its network |
| Insufficient funds | Obtain more test ETH on the same network |
| Read only | Use the deploying account and reconnect |
| Employee not found | Check the employee ID and count |
| Execution reverted | Check admin, employee ID, active status and payment value |
| Transaction pending | Inspect its hash on the explorer before retrying |
| Wallet or network changed | Reconnect in the GUI |
| ethers.js failed to load | Check internet access and browser console |
| MetaMask not detected | Unlock extension, allow site access, reload the HTTP page |

## Frontend deployment

The frontend is static and can be hosted using GitHub Pages. Push the repository to GitHub, then open Settings → Pages → Build and deployment. Select Deploy from a branch, `main`, `/ (root)` and Save. If an existing Pages workflow is configured, use that workflow instead of creating a second deployment method. Check the Actions/Pages deployment result and open the published URL shown in Settings.

The conventional project URL is https://adityaraj-gupta-ji.github.io/StaffLedger-DApp/ once Pages is enabled. Hosting the GUI does not deploy the Solidity contract. Each user must connect their own wallet and supply a contract address on the selected testnet. Keep the default address blank in `config.js` for repeatable fresh deployments.

### Live deployment

StaffLedger is hosted on Cloudflare Pages and is publicly accessible at:

**[Launch StaffLedger](https://staffledger.pages.dev/)**

The hosted application communicates with Ethereum through MetaMask and ethers.js. No local HTTP server, conventional backend or database is required.

Users must connect a compatible wallet, select the appropriate test network and provide their deployed EmployeeManager contract address. Administrator-controlled operations require the account that deployed the contract.

The application is intended exclusively for academic demonstrations using testnet assets.

## Dependencies and limitations

- Public testnet availability, faucet limits, RPC access and wallet support affect execution.
- Employee data is public and persistent; the application is not a private employee database.
- Only the deploying administrator can register employees or initiate salary transfers.
- The contract accepts a payment at least as large as the recorded salary and forwards the entire supplied value. Use the exact salary amount.
- There is no automated payroll scheduling, duplicate-payment prevention, production security audit or legal payroll integration.
- Sepolia is an alternative network supported by the GUI (chain ID 11155111); it requires separate test ETH and a separate contract deployment.

## Future scope

Role-based access control, employee lifecycle management, payment history, privacy-preserving records and automated contract tests may be considered for future development. Production use would require a separate security and compliance review.

## Author and references

**Adityaraj Gupta** — [GitHub profile](https://github.com/Adityaraj-Gupta-JI)

Developed as a Distributed Ledger Technology laboratory experiment.

- [Solidity documentation](https://docs.soliditylang.org/)
- [Remix documentation](https://remix-ide.readthedocs.io/)
- [MetaMask support](https://support.metamask.io/)
- [ethers.js documentation](https://docs.ethers.org/v6/)
- [Hoodi faucet](https://hoodi-faucet.pk910.de/)
- [Hoodi block explorer](https://hoodi.etherscan.io/)

---

<p align="center">StaffLedger · Academic Blockchain Laboratory · Testnet Only</p>
