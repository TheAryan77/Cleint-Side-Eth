
import { useConnect } from 'wagmi'


function WalletConnector(){

    const {connectors,connect} = useConnect();

    console.log(connectors);
    return connectors.map((connector) => (
  <button key={connector.id} onClick={() => connect({ connector })}>
    {connector.name}
  </button>
))

}
export default WalletConnector