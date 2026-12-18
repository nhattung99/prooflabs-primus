const {spawnSync} = require("node:child_process");
const {readFileSync} = require("node:fs");
const {parseEnv} = require("node:util");
const {privateKeyToAccount} = require("viem/accounts");
function run(command,args,input) {
  const windowsCLI = process.platform === "win32" && command === "vercel";
  const result = spawnSync(windowsCLI ? "cmd.exe" : command,
    windowsCLI ? ["/d","/c","vercel.cmd",...args] : args,
    {env:{...process.env,NO_UPDATE_NOTIFIER:"1"},encoding:"utf8",input,stdio:input===undefined?"inherit":"pipe"});
  if(result.status!==0) throw Error(command+" "+args.slice(0,3).join(" ")+" failed");
}
async function deploy(){
  const project = JSON.parse(readFileSync(".vercel/project.json","utf8"));
  if(project.projectId!=="prj_Mc1Yy1kFnmpDrXUlZ1eLMVUsRDJb" || project.projectName!=="primus-prooflab")
    throw Error("Unexpected Vercel project");
  const sync=process.argv.includes("--sync-secrets");
  const env=sync?parseEnv(readFileSync(".env.local","utf8")):{};
  const keys=["PRIMUS_APP_ID","PRIMUS_APP_SECRET","PROOFLAB_TOKEN"];
  if(sync){
  if(!keys.every(k=>env[k]?.trim()) || env.PROOFLAB_TOKEN.trim().length<32)
    throw Error("Missing or invalid live settings");
  let valid=false;
  try {valid=privateKeyToAccount(env.PRIMUS_APP_SECRET).address.toLowerCase()===env.PRIMUS_APP_ID.toLowerCase()}catch{}
  if(!valid)throw Error("Check the Primus credential pair");
  }
  run("vercel",["whoami"]);
  run("git",["push","origin","main"]);
  // Keep production credentials independent from local development.
  if(sync) for(const key of keys){
    console.log("Configuring production:",key);
    run("vercel",["env","add",key,"production","--sensitive","--force","--yes"],env[key].trim());
  }
  run("vercel",["deploy","--prod","--yes"]);
  const url="https://primus-prooflab.vercel.app/api/live";
  const check=await fetch(url,{redirect:"error"});
  const status=await check.json();
  if(!check.ok || !status.configured)throw Error(status.issues?.join(" ") || "Production setup check failed");
  if((await fetch(url,{method:"POST",redirect:"error"})).status!==401)throw Error("Access check failed");
  console.log("Live configured, operator token required. https://primus-prooflab.vercel.app/playground");
}
deploy().catch(e=>{console.error(e.message);process.exitCode=1});
