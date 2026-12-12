import { LabPage } from "../views";
import { notFound } from "next/navigation";
export function generateStaticParams() { return ["playground","inspector","learn","templates","learning","history","documentation","settings"].map(section => ({section})); }
export default async function Page({ params }: { params: Promise<{section:string}> }) { const {section}=await params; if(!["playground","inspector","learn","templates","learning","history","documentation","settings"].includes(section)) notFound(); return <LabPage page={`/${section}`} />; }
