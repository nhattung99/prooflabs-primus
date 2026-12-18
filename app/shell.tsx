"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, BookOpen, ChevronDown, FileCheck2, FlaskConical, LayoutDashboard, Menu, PanelLeftClose, PanelLeftOpen, Search, Settings2, X } from "lucide-react";
import { defaults, SETTINGS_KEY } from "../lib/workspace";
import { WalletControl } from "./wallet-control";

const nav=[{label:"Home",href:"/",icon:LayoutDashboard},{label:"Playground",href:"/playground",icon:FlaskConical},{label:"Inspector",href:"/inspector",icon:FileCheck2},{label:"Learn",href:"/learn",icon:BookOpen}];

export function Shell({children}:{children:React.ReactNode}) {
  const path=usePathname();
  const [projectName,setProjectName]=useState(defaults.projectName);
  const [chainId,setChainId]=useState(defaults.chainId);
  const [collapsed,setCollapsed]=useState(false);
  const [mobileOpen,setMobileOpen]=useState(false);
  const [profileOpen,setProfileOpen]=useState(false);

  useEffect(()=>{
    const load=()=>{try{const value=JSON.parse(localStorage.getItem(SETTINGS_KEY)||"{}");setProjectName(typeof value.projectName==="string"&&value.projectName.trim()?value.projectName:defaults.projectName);setChainId([84532,11155111].includes(Number(value.chainId))?Number(value.chainId):defaults.chainId)}catch{setProjectName(defaults.projectName);setChainId(defaults.chainId)}};
    load();window.addEventListener("storage",load);window.addEventListener("prooflab-settings-saved",load);
    return()=>{window.removeEventListener("storage",load);window.removeEventListener("prooflab-settings-saved",load)}
  },[]);
  useEffect(()=>{setMobileOpen(false);setProfileOpen(false)},[path]);

  const toggleSidebar=()=>{if(window.matchMedia("(max-width: 760px)").matches)setMobileOpen(value=>!value);else setCollapsed(value=>!value)};
  const activeTitle=path==="/"?"Home":path.startsWith("/history/")?"Run details":path.startsWith("/documentation/")?"Documentation":path.slice(1).replace(/^./,s=>s.toUpperCase());
  const learnRoute=path==="/learn"||["/templates","/learning","/documentation"].some(route=>path===route||path.startsWith(route+"/"));
  const playgroundRoute=path==="/playground"||path.startsWith("/history");

  return <div className={`app-shell${collapsed?" sidebar-collapsed":""}${mobileOpen?" mobile-menu-open":""}`}>
    {mobileOpen&&<button className="mobile-scrim" aria-label="Close navigation" onClick={()=>setMobileOpen(false)}/>}
    <aside className="sidebar" aria-label="Main navigation">
      <div className="sidebar-brand-row">
        <Link href="/" className="brand" aria-label="Primus ProofLab overview"><span className="brand-mark">P<span>.</span></span><span className="brand-copy"><b>PRIMUS PROOFLAB</b><small>DEVELOPER LABORATORY</small></span></Link>
        <button className="sidebar-collapse" onClick={()=>setCollapsed(value=>!value)} aria-label={collapsed?"Expand sidebar":"Collapse sidebar"} title={collapsed?"Expand sidebar":"Collapse sidebar"}>{collapsed?<PanelLeftOpen size={16}/>:<PanelLeftClose size={16}/>}</button>
      </div>
      <div className="workspace"><span className="workspace-icon">PL</span><span className="workspace-copy"><small>WORKSPACE</small><b>{projectName}</b></span><ChevronDown size={15} className="workspace-chevron"/></div>
      <div className="nav-label">WORKSPACE</div>
      <nav aria-label="Workspace">{nav.map(item=>{const Icon=item.icon;const active=path===item.href||(item.href!=="/"&&path.startsWith(item.href+"/"))||(item.label==="Playground"&&path.startsWith("/history"))||(item.label==="Learn"&&learnRoute);return <Link className={`nav-item ${active?"active":""}`} href={item.href} key={item.href} title={item.label}><Icon size={17}/><span className="nav-copy">{item.label}</span>{item.href==="/playground"&&<span className="nav-key">⌘ K</span>}</Link>})}</nav>
      <div className="sidebar-bottom"><div className="user-row"><div className="avatar">D</div><span><b>Developer</b><small>Local workspace</small></span></div></div>
    </aside>
    <main className="main-area"><header className="topbar"><div className="topbar-leading"><button className="topbar-toggle" onClick={toggleSidebar} aria-label={mobileOpen?"Close navigation":collapsed?"Expand navigation":"Collapse navigation"} aria-expanded={mobileOpen||!collapsed} title={mobileOpen?"Close navigation":"Toggle navigation"}>{mobileOpen?<X size={17}/>:<Menu size={17}/>}</button><GlobalSearch/></div><div className="top-actions"><WalletControl/><div className="profile-menu-wrap"><button className="avatar top-avatar" onClick={()=>setProfileOpen(value=>!value)} aria-label="Open workspace menu" aria-expanded={profileOpen}>D</button>{profileOpen&&<div className="profile-menu"><b>{projectName}</b><span>Community project · {chainId===84532?"Base Sepolia":"Ethereum Sepolia"}</span><Link href="/settings" onClick={()=>setProfileOpen(false)}><Settings2 size={15}/> Settings</Link></div>}</div></div></header>{(learnRoute||playgroundRoute)&&<nav className="route-tabs" aria-label={learnRoute?"Learn sections":"Playground sections"}>{(learnRoute?[{label:"Library",href:"/learn"},{label:"Templates",href:"/templates"},{label:"Learning lab",href:"/learning"},{label:"Documentation",href:"/documentation"}]:[{label:"Build",href:"/playground"},{label:"Runs",href:"/history"}]).map(item=><Link href={item.href} className={(path===item.href||path.startsWith(item.href+"/"))?"active":""} key={item.href}>{item.label}</Link>)}</nav>}<div className="content" key={path}>{children}</div><footer className="project-footer"><a href="https://github.com/nhattung99/prooflabs-primus" target="_blank" rel="noopener noreferrer">GitHub · nhattung99/prooflabs-primus ↗</a></footer></main>
  </div>
}

function GlobalSearch(){
  const [value,setValue]=useState("");const [open,setOpen]=useState(false);const input=useRef<HTMLInputElement>(null);
  const pages=[{name:"Home",href:"/"},{name:"Playground",href:"/playground"},{name:"Inspector",href:"/inspector"},{name:"Learn",href:"/learn"},{name:"Templates",href:"/templates"},{name:"Learning lab",href:"/learning"},{name:"History",href:"/history"},{name:"Documentation",href:"/documentation"},{name:"Settings",href:"/settings"}];
  const matches=pages.filter(p=>[p.name,p.href,p.href==="/history"?"Runs":"",p.href==="/"?"Dashboard":""].some(label=>label.toLowerCase().includes(value.trim().toLowerCase())));
  useEffect(()=>{const key=(event:KeyboardEvent)=>{if((event.metaKey||event.ctrlKey)&&event.key.toLowerCase()==="k"){event.preventDefault();input.current?.focus()}if(event.key==="Escape"){setOpen(false);setValue("")}};window.addEventListener("keydown",key);return()=>window.removeEventListener("keydown",key)},[]);
  return <div className="global-search" onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setOpen(false)}}><Search size={16}/><input ref={input} value={value} onChange={e=>{setValue(e.target.value);setOpen(true)}} onFocus={()=>setOpen(true)}  onKeyDown={e=>{if(e.key==="Enter"&&matches[0])location.assign(matches[0].href)}} placeholder="Search ProofLab…" aria-label="Search ProofLab routes"/><kbd>⌘ K</kbd>{open&&value&&<div className="search-results">{matches.length?matches.map(p=><Link key={p.href} href={p.href} onMouseDown={e=>e.preventDefault()} onClick={()=>{setOpen(false);setValue("")}}>{p.name}<ArrowRight size={13}/></Link>):<span>No matching pages</span>}</div>}</div>
}
