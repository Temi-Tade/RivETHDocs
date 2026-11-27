import{a as o,t as l,f as g}from"../chunks/BsBib2KC.js";import{r as E}from"../chunks/DhEvcHNV.js";import{p as H,q as O,w as f,n as e,O as r,l as k,x as v,z as S}from"../chunks/CjrzjpNk.js";import{s as R}from"../chunks/BvUZ9uqH.js";import{i as B}from"../chunks/BbRJizEB.js";import{C}from"../chunks/CTipEcyA.js";import{D as M,a as q,b,c as z}from"../chunks/HFFKNOdE.js";var A=g(`<!> <p>RivETH supports complex multi-contract architectures—such as proxies, DEXs, lending pools, and
			DAO governance—through <strong>Multi-Tab Orchestration</strong>.</p> <ol class="my-4 list-decimal space-y-2 pl-6 text-slate-700 dark:text-slate-300"><li>Open a dedicated browser tab for each smart contract you are testing.</li> <li>Each tab operates as an independent dashboard for its loaded contract.</li> <li>Because every tab connects to the same local Hardhat RPC (<code>127.0.0.1:8545</code>),
				contracts can call each other on-chain without interference.</li></ol> <!> <p>Deploy <code>Counter</code> in Tab 1, copy its deployed contract address from the RivETH UI,
			and pass it into <code>Caller.callIncrement</code> in Tab 2. See the <a>Interacting guide</a> for parameter formatting details.</p> <!> <!> <p>Calling <code>callIncrement</code> increments <code>count</code> inside the <code>Counter</code> contract in real time. Switch back to Tab 1 and click <code>count</code> to verify the updated state.</p> <!>`,1),L=g("<section><!> <!></section>");function K(_,x){H(x,!1);const y=`// Tab 1: Deploy Counter first
contract Counter {
    uint256 public count;

    function increment() external {
        count++;
    }
}`,$=`// Tab 2: Pass the deployed Counter address to callIncrement()
import { Counter } from "./Counter.sol";

contract Caller {
    function callIncrement(address _counter) external {
        Counter(_counter).increment();
    }
}`;B();var n=L(),d=f(n);M(d,{children:(c,D)=>{r();var a=l("Cross-Contract Calls");o(c,a)},$$slots:{default:!0}});var T=e(d,2);q(T,{children:(c,D)=>{var a=A(),p=k(a);b(p,{icon:"ph:browsers-bold",children:(t,w)=>{r();var i=l("Multi-Tab Orchestration");o(t,i)}});var m=e(p,6);b(m,{icon:"ph:git-merge-bold",children:(t,w)=>{r();var i=l("Example: Interactive Cross-Contract Testing");o(t,i)}});var s=e(m,2),I=e(f(s),5);r(),v(s);var u=e(s,2);C(u,{title:"Counter.sol",code:y});var h=e(u,2);C(h,{title:"Caller.sol",code:$});var P=e(h,4);z(P,{}),S(t=>R(I,"href",t),[()=>E("/docs/interacting")]),o(c,a)}}),v(n),o(_,n),O()}export{K as component};
