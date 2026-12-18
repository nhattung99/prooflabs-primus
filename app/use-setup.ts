"use client";
import { useEffect, useState } from "react";

type Setup = {
  operatorIssue:string|null;
  sdkInstalled:boolean;
  sdkVersion:string|null;
  appIdConfigured:boolean;
  appSecretConfigured:boolean;
};

export function useSetup(enabled=true) {
  const [data,setData]=useState<Setup|null>(null);
  const [failed,setFailed]=useState(false);
  useEffect(()=>{
    if(!enabled)return;
    const controller=new AbortController();
    const timer=setTimeout(()=>controller.abort(),10000);
    let active=true;
    setData(null);
    setFailed(false);
    fetch("/api/setup",{signal:controller.signal,cache:"no-store"})
      .then(async response=>{
        if(!response.ok)throw Error();
        const value=await response.json();
        if(!["sdkInstalled","appIdConfigured","appSecretConfigured"].every(k=>typeof value?.[k]==="boolean"))throw Error();
        if(active)setData(value);
      })
      .catch(()=>{if(active)setFailed(true)})
      .finally(()=>clearTimeout(timer));
    return ()=>{active=false;clearTimeout(timer);controller.abort()};
  },[enabled]);
  return {data,pendingLabel:failed?"UNAVAILABLE":"CHECKING"};
}
