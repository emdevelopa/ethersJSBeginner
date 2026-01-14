require("dotenv").config();
const { ethers } = require("ethers");

const { promptForKey } = require("./helper/prompt");

// Setup connection
const url = process.env.tenderly_RPC_URL;
const provider = new ethers.JsonRpcProvider(url);
const receiver = "0xd3C3F1b61469697240e4D93CD270A8c992A9894D";

async function main() {
  const privateKey = await promptForKey();

  // setup wallet
  const wallet = new ethers.Wallet(privateKey, provider);

  console.log("the wallet", wallet);

  // get balances
  const balance = await provider.getBalance(wallet.address);
  const receiverBalance = await provider.getBalance(receiver);

  // log balance
  console.log(`\n sender balance before: ${ethers.formatUnits(balance, 18)}`);
  console.log(
    `receiver balance before: ${ethers.formatUnits(receiverBalance, 18)}\n`
  );

  // create transaction
  const transaction = await wallet.sendTransaction({
    to: receiver,
    value: ethers.parseUnits("1", 18),
  });

  // wait transaction
  const receipt = await transaction.wait();
  console.log("transaction receipt", receipt);

  // get balances
  const balanceAfter = await provider.getBalance(wallet.address);
  const receiverBalanceAfter = await provider.getBalance(receiver);

  // log balance
  console.log(
    `\n sender balance before: ${ethers.formatUnits(balanceAfter, 18)}`
  );
  console.log(
    `receiver balance before: ${ethers.formatUnits(receiverBalanceAfter, 18)}\n`
  );
}

main();
