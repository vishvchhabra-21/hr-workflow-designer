import NodeShell from "./NodeShell";

export default function EndNode({ data }: { data: any }) {
  return <NodeShell data={data} hideSource />;
}