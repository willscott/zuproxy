import { ConnectButton } from '@rainbow-me/rainbowkit';
import type { NextPage } from 'next';
import Head from 'next/head';
import styles from '../styles/Home.module.css';
import { useSignMessage, useAccount, useEnsName } from 'wagmi';
import { useZupass } from '../components/ZupassProvider';
import { useSource } from '../components/SourceProvider';
import RouteList from '../components/RouteList';


const Home: NextPage = () => {
  const { signMessageAsync } = useSignMessage()
  const { address } = useAccount()
  const { setNeedAuth, isVerified } = useZupass();
  const ensName = useEnsName({address})
  const { source: srcip } = useSource()

  return (
    <div className={styles.container}>
      <Head>
        <title>zuproxy</title>
        <link href="/favicon.ico" rel="icon" />
      </Head>

      <main className={styles.main}>
        <h1 className={styles.title}>Choose your route</h1>
        <RouteList />
        <h1 className={styles.title}>Provision a (zu)proxy</h1>
        <div className='flex'>
        <div className='h-40 items-center justify-between rounded-md border border-input bg-background px-3 py-2 ring-offset-background'>
          <h2 className={styles.subtitle}>Provision by Wallet</h2>
        <ConnectButton />
        {address && <button 
        className="w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
        onClick={() => {
            signMessageAsync({ message: 'zuproxy provision:' + ensName.data }).then((signature) => {
              console.log('signature', signature);
              console.log('message', 'zuproxy provision:' + ensName.data);
              console.log('address', address);
              fetch('/api/zuproxy?method=ens&src=' + srcip + '&name=' + ensName.data, {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                  name: ensName.data,
                  address: address,
                  signature: signature,
                }),
              }).then((res) => {
                if (res.status === 200) {
                  console.log('Provisioned');
                } else {
                  console.log('Error provisioning');
                }
              })
            });
            return false;
          }}>
            Provision
          </button>}
          </div>
        <div className='h-40 items-center justify-between rounded-md border border-input bg-background px-3 py-2 ring-offset-background'>
          <h2 className={styles.subtitle}>Provision by zuPass</h2>
            {isVerified ? (<div>{isVerified}
              <button className="w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed" onClick={
                () => {
                fetch('/api/zuproxy?method=zupass&src=' + srcip + '&name=' + isVerified, {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                },
                body: JSON.stringify({}),
              }).then((res) => {
                if (res.status === 200) {
                  console.log('Provisioned');
                } else {
                  console.log('Error provisioning');
                }
              });
            return false;
          }}>
            Provision</button>
            </div>) : (<button className="w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
            onClick={()=>{
              setNeedAuth(true);
            }}>Connect</button>)}
          </div>
        </div>


        
      </main>
    </div>  
  );
};

export default Home;
