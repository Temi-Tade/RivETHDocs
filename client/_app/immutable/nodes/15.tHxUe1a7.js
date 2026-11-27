import{a,t as n,f as p}from"../chunks/DginHe8H.js";import"../chunks/ChV6IBue.js";import{c as x,s as e,n as r,f as E,r as H}from"../chunks/Ccf7r3Aq.js";import{C}from"../chunks/BQUq8eBW.js";import{D as T,a as F,b as l,c as S}from"../chunks/B4nhpcSi.js";import{D}from"../chunks/C32CUVk8.js";import{I as A}from"../chunks/ByfbHY5u.js";var B=p(`Automated <code>.riveth</code> workflows currently execute against local Hardhat development accounts
			and are not yet configured for injected browser wallets (MetaMask / Frame).`,1),M=p(`<p>Added in <strong>v1.7.0</strong>, RivETH supports declarative automated scripting using <code>.riveth</code> files. Instead of clicking through the same deployment, minting, and approval
			steps manually after every recompile, you can encode repeatable test sequences in a single workflow
			file.</p> <!> <!> <p>Each <code>.riveth</code> file starts with the <code>RivETH =&gt; workflow&lt;=</code> header
			followed by one or more <code>Run</code> blocks delimited by <code>&lt;=</code>:</p> <!> <!> <p>Sample workflows are included inside the <code>tests/</code> directory of the RivETH
			repository (including <code>ERC20.riveth</code>, <code>Raffle.riveth</code>, <code>WrappedETH.riveth</code>, and <code>AppStore.riveth</code>):</p> <!> <!> <p>By setting <code>caller:</code> to different pre-funded Hardhat addresses across steps, a
			single workflow can simulate multi-user token approvals, transfers, and permission checks in
			seconds—and every transaction still appears in <strong>RivETHScan</strong> and your Hardhat terminal
			logs.</p> <!>`,1),P=p("<section><!> <!></section>");function K(y){const b=`RivETH => workflow<=

Run deploy =>
function: _
params: "My Token", "MTK"
<=

Run Mint =>
function: mintTokens
params: 0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266, 200
caller:
value:
<=

Run ApproveSpender =>
function: approve
params: 0x70997970C51812dc3A010C7d01b50e0d17dc79C8, 100
caller: 0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266
value:
<=

Run CheckBalance =>
function: balanceOf
params: 0x70997970C51812dc3A010C7d01b50e0d17dc79C8
caller:
value:
<=`,k=[{header:"RivETH => workflow<=",icon:"ph:play-bold",details:"Header declaration required at the top of every <code>.riveth</code> script file."},{header:"Run <StepName> => ... <=",icon:"ph:steps-bold",details:"Defines a named execution step. Use <code>Run deploy</code> with <code>function: _</code> to pass constructor parameters."},{header:"function: & params:",icon:"ph:function-bold",details:"Specifies the contract function name (or <code>_</code> for deployment) and comma-separated arguments."},{header:"caller: & value:",icon:"ph:user-switch-bold",details:"Optionally override the <code>msg.sender</code> Hardhat account address and ETH value attached to the step. Leave blank to use defaults."}];var s=P(),f=x(s);T(f,{children:(c,R)=>{r();var d=n("Automated Workflows (.riveth)");a(c,d)},$$slots:{default:!0}});var _=e(f,2);F(_,{children:(c,R)=>{var d=M(),u=e(E(d),2);A(u,{type:"warning",title:"Beta Feature & Wallet Scope",children:(o,i)=>{r();var t=B();r(2),a(o,t)},$$slots:{default:!0}});var h=e(u,2);l(h,{icon:"ph:file-text-bold",children:(o,i)=>{r();var t=n("1. Workflow File Anatomy");a(o,t)}});var m=e(h,4);D(m,{get items(){return k}});var v=e(m,2);l(v,{icon:"ph:code-bold",children:(o,i)=>{r();var t=n("2. Example: ERC20.riveth");a(o,t)}});var g=e(v,4);C(g,{title:"tests/ERC20.riveth",code:b});var w=e(g,2);l(w,{icon:"ph:lightning-bold",children:(o,i)=>{r();var t=n("3. Multi-Caller Testing");a(o,t)}});var $=e(w,4);S($,{}),a(c,d)}}),H(s),a(y,s)}export{K as component};
