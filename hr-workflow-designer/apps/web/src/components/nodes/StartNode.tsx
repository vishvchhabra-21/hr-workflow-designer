import NodeShell from "./NodeShell";

export default function StartNode({ data }: { data: any }) {
  return <NodeShell data={data} hideTarget />;
}