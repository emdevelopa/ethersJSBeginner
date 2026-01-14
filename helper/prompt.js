var prompt = require("prompt");

var schema = {
  properties: {
    privateKey: {
      message: "Enter Private Key",
      required: true,
      hidden: true,
    },
  },
};

async function promptForKey() {
  prompt.start();

  const res = await prompt.get(schema);
  return res.privateKey;
}

module.exports = { promptForKey };
