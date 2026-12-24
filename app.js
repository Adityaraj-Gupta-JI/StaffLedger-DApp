'use strict';
const $ = id => document.getElementById(id);
const explorers = {'560048':'https://hoodi.etherscan.io','11155111':'https://sepolia.etherscan.io'};
let contract, provider, account, admin, busy = false, epoch = 0;
$('address').value = CONFIG.address; $('network').value = CONFIG.chainId;
function status(message){ $('status').textContent = message; }
function buttons(){ $('connect').disabled=busy; $('add').disabled=busy||!contract||!admin; $('fetch').disabled=busy||!contract; $('pay').disabled=busy||!contract||!admin; }
function reset(){ epoch++; contract=null; provider=null; account=null; admin=false; $('wallet').textContent='Not connected'; $('details').textContent='No employee loaded.'; buttons(); }
function invalidate(){reset(); status('Configuration or wallet changed. Reconnect.');}
for(const id of ['address','network']) $(id).addEventListener('change',invalidate);
if(window.ethereum){window.ethereum.on('accountsChanged',invalidate);window.ethereum.on('chainChanged',invalidate);}
async function run(fn){if(busy)return;busy=true;buttons();$('proof').hidden=true;try{await fn();}catch(e){status(e.shortMessage||e.message||String(e));}finally{busy=false;buttons();}}
async function connect(){reset();const version=epoch;if(!window.ethereum)throw Error('Install MetaMask and open via HTTP or HTTPS.');if(typeof ethers==='undefined')throw Error('ethers.js failed to load. Check internet access.');const chain=$('network').value;const address=ethers.getAddress($('address').value.trim());await window.ethereum.request({method:'eth_requestAccounts'});const p=new ethers.BrowserProvider(window.ethereum);if(String((await p.getNetwork()).chainId)!==chain)throw Error('Switch MetaMask to the selected testnet and reconnect.');if(await p.getCode(address)==='0x')throw Error('No contract bytecode at this address. Copy the deployed contract, not your wallet.');const signer=await p.getSigner();const who=await signer.getAddress();const c=new ethers.Contract(address,ABI,signer);const owner=await c.admin();const count=await c.employeeCount();if(version!==epoch)throw Error('Wallet changed; reconnect.');provider=p;contract=c;account=who;admin=owner.toLowerCase()===who.toLowerCase();$('wallet').textContent=who+' · '+(admin?'Admin':'Read only');status('Connected. Employee count: '+count);}
function id(){const value=$('id').value;if(!/^[1-9]\d*$/.test(value))throw Error('Enter a positive integer ID.');return BigInt(value);}
async function ready(write=false){if(!contract)throw Error('Connect first.');if(write&&!admin)throw Error('Only the deploying admin can write.');if(String((await provider.getNetwork()).chainId)!==$('network').value)throw Error('Wrong network. Reconnect.');return contract;}
async function employee(c,i){const e=await c.getEmployee(i);if(!e.isActive||e.id!==i)throw Error('Employee not found or inactive.');return e;}
function display(e){$('details').textContent=`ID: ${e.id}\nName: ${e.name}\nRole: ${e.role}\nWallet: ${e.wallet}\nSalary: ${ethers.formatEther(e.salaryInWei)} ETH`;}
async function receipt(tx,chain){status('Submitted; waiting for confirmation: '+tx.hash);$('proof').href=explorers[chain]+'/tx/'+tx.hash;$('proof').hidden=false;const r=await tx.wait();if(!r||r.status!==1)throw Error('Transaction not confirmed successfully.');status('Confirmed: '+tx.hash);}
$('connect').onclick=()=>run(connect);
$('add').onclick=()=>run(async()=>{const c=await ready(true),chain=$('network').value;const name=$('name').value.trim(),role=$('role').value.trim(),wallet=ethers.getAddress($('recipient').value.trim()),salary=ethers.parseEther($('salary').value.trim());if(!name||!role||wallet===ethers.ZeroAddress||salary<=0n)throw Error('Enter name, role, nonzero wallet and positive salary.');status('Approve registration in MetaMask.');await receipt(await c.addEmployee(name,role,wallet,salary),chain);});
$('fetch').onclick=()=>run(async()=>{ $('details').textContent='Loading…';try{display(await employee(await ready(),id()));status('Employee retrieved without a write transaction.');}catch(e){$('details').textContent='No employee loaded.';throw e;}});
$('pay').onclick=()=>run(async()=>{const c=await ready(true),chain=$('network').value,i=id(),version=epoch;const e=await employee(c,i);display(e);if(!confirm(`Pay ${ethers.formatEther(e.salaryInWei)} test ETH to ${e.wallet} for employee ${i}?`)){status('Payment cancelled.');return;}if(version!==epoch)throw Error('Wallet changed; reconnect.');status('Approve salary payment in MetaMask.');await receipt(await c.payEmployee(i,{value:e.salaryInWei}),chain);});
buttons();
