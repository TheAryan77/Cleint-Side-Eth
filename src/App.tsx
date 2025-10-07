import { useAccount, WagmiProvider } from 'wagmi'
import { config } from './config'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import WalletConnector from './Connectors'
import { UserBalance } from './UserBalance'
import Accounts from './Account'
import { TotalBalance } from './TotalSupply'
import { useEffect, useState } from 'react'
import './App.css'
import { AllowUSDT } from './AllowUSDT'



const queryclient = new QueryClient()

function WalletSection() {
  const [isconnect, setisconnect] = useState(false)
  const { isConnected } = useAccount()

  useEffect(() => {
    setisconnect(isConnected)
  }, [isConnected])

  const Wallet = () => {
    if (isConnected) return <Accounts />
    return <WalletConnector />
  }

  return (
    <>
      <div>{isconnect ? "You're connected" : "You're not connected!"}</div>
      <Wallet />
    </>
  )
} 

function App() {
  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryclient}>
        <WalletSection />
        <TotalBalance />
        <UserBalance />
        <AllowUSDT/>
      </QueryClientProvider>
    </WagmiProvider>
  )
}

export default App
