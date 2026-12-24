# Lab verification checklist
Actual status: JavaScript syntax checked; live tests pending operator execution.

| Test | Expected | Evidence filename |
|---|---|---|
| Compile in Remix | No errors | 01-compile.png |
| Deploy/recover | Contract address and successful receipt | 02-deploy.png |
| Connect | Correct network and admin | 03-connect.png |
| Register | Confirmed transaction | 04-register.png |
| Fetch | Correct name, role, wallet, salary | 05-fetch.png |
| Pay | Confirmed transaction and recipient balance increase | 06-pay.png |
| Explorer | Success and SalaryPaid event | 07-explorer.png |
| Wrong network/address | Connection rejected | 08-negative.png |
| Non-admin | Write buttons disabled | 09-readonly.png |
| Published frontend | HTTPS page connects | 10-hosted.png |

Save genuine screenshots in assets/evidence/. Never use mockups as transaction evidence. A frontend preview is not proof of blockchain execution.
