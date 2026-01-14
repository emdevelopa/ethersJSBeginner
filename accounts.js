require("dotenv").config();
const { ethers } = require("ethers");

const url = `https://eth-mainnet.g.alchemy.com/v2/${process.env.Alchemy_API_KEY}`;
const provider = new ethers.JsonRpcProvider(url);

const Address = "0x4838B106FCe9647Bdf1E7877BF73cE8B0BAD5f97";

async function main() {
    balance = await provider.getBalance(Address); 
    

    console.log("balancce", balance);
    
}

main();