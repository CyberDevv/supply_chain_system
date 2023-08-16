const hre = require('hardhat');
const axios = require('axios').default;

require('dotenv').config();

async function main() {
   const SupplyChain = await hre.ethers.deployContract('SupplyChain');

   await SupplyChain.waitForDeployment();

   const contractAbi = hre.artifacts.readArtifactSync('SupplyChain').abi;
    const contractAddress = SupplyChain.target;

   console.log('Deployed to:', contractAddress);

   //  save contract abi and address to db
   await axios
      .post(`${process.env.BASE_URL}/contract`, {
         name: 'SupplyChain',
         abi: contractAbi,
         address: contractAddress,
      })
      .then(function (response) {
         console.log(response.data);
      })
      .catch(function (error) {
         console.log(error.response.data);
      });
}

main().catch((error) => {
   console.error(error);
   process.exitCode = 1;
});
