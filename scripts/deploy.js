import hre from 'hardhat';

async function main() {
  const initialCount = 0;

  console.log('Deploying Counter contract...');

  const Counter = await hre.ethers.getContractFactory('Counter');
  const counter = await Counter.deploy(initialCount);

  await counter.waitForDeployment();

  const address = await counter.getAddress();
  console.log(`Counter deployed to: ${address}`);
  console.log(`Initial count: ${initialCount}`);

  // Output for easy copy-paste to frontend
  console.log('\nAdd this to your .env file:');
  console.log(`CONTRACT_ADDRESS=${address}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
