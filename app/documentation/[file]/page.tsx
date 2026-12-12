import { readFile } from "node:fs/promises";
import path from "node:path";
import { notFound } from "next/navigation";
import { LabPage } from "../../views";
const files=["PRIMUS_RESEARCH.md","SDK_COMPATIBILITY.md","WORKFLOW_REFERENCE.md","ARCHITECTURE.md","SECURITY.md","DEVELOPER_GUIDE.md","DEPLOYMENT.md","TEST_REPORT.md"];
export function generateStaticParams(){return files.map(file=>({file}));}
export default async function Page({params}:{params:Promise<{file:string}>}){const {file}=await params;if(!files.includes(file))notFound();const docContent=await readFile(path.join(process.cwd(),"docs",file),"utf8");return <LabPage page="/documentation-file" docTitle={file} docContent={docContent}/>;}
