import type { DeployFunction } from 'hardhat-deploy/types.js'
import type { Address } from 'viem'
import {parseUnits} from 'viem'

const func: DeployFunction = async function (hre) {
  const { network, viem } = hre

  let oracleAddress: Address = '0x100c8e61aB3BeA812A42976199Fc3daFbcDD7272'
  let usdcAddress: Address = '0x2eE9A7d22482905e7bb5E0aD832Be0DdB4d5582f'

  await viem.deploy('TokenPriceOracle', [
    oracleAddress,
    usdcAddress,
    [0n, 3170979198377n, 1585489599188n, 792744799594n, 317097919838n],
    100000000000000000000000000n,
    21n,
  ])
}

func.id = 'price-oracle'
func.tags = ['ethregistrar', 'TokenPriceOracle', 'DummyOracle']
func.dependencies = ['registry']

export default func