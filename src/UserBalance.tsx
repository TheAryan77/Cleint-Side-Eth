import { useReadContract } from 'wagmi'


export function UserBalance() {
  const { data } = useReadContract({
    address: '0xdac17f958d2ee523a2206206994597c13d831ec7',
    abi: [
      {
        "constant": true,
        "inputs": [
            {
                "name": "_owner",
                "type": "address"
            }
        ],
        "name": "balanceOf",
        "outputs": [
            {
                "name": "balance",
                "type": "uint256"
            }
        ],
        "payable": false,
        "stateMutability": "view",
        "type": "function"
    },
    ],
    functionName: 'balanceOf',
    args: ["0xeD77fF7e09805fff0b60ed4aAbF95c69e5835E10"]
  })

  return (
    <div>
        Balance  - {JSON.stringify(data?.toString())}
    </div>
  )
}