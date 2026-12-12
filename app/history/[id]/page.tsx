import { LabPage } from "../../views";
export default async function Page({ params }: { params: Promise<{ id: string }> }) { const { id } = await params; return <LabPage page="/history-detail" runId={id} />; }
