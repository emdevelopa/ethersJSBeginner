require("dotenv").config();
const { ethers } = require("ethers");

const url = `https://eth-mainnet.g.alchemy.com/v2/${process.env.Alchemy_API_KEY}`;
const provider = new ethers.JsonRpcProvider(url);

const ERC20_ABI = [
  "function name() view returns (string)",
  "function symbol() view returns (string)",
  "function decimals() view returns (uint8)",
  "function totalSupply() view returns (uint256)",
  "function balanceOf(address) view returns (uint256)",
];
const ERC20_Address = "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48";

const contract = new ethers.Contract(ERC20_Address, ERC20_ABI, provider);

async function main() {
  // get contract name
  const name = await contract.name();
  console.log("Contract name:", name);

  const symbol = await contract.symbol();
  console.log("symbol: ", symbol);

  const decimals = await contract.decimals();
  console.log("decimals", decimals);

  const totalSupply = await contract.totalSupply();
  console.log("totalSupply", totalSupply);

  const user_address = "0xffA69C0080582098aF595156240214b742735a5e";
  const balance = await contract.balanceOf(user_address);
  console.log("balance:", ethers.formatUnits(balance, decimals));
}

main();
