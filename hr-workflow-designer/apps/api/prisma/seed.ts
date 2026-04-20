import { Prisma, PrismaClient, NodeType, WorkflowStatus } from "@prisma/client";

const prisma = new PrismaClient();

type SeedNode = {
  id: string;
  type: NodeType;
  label: string;
  positionX: number;
  positionY: number;
  config: Prisma.InputJsonValue;
};

type SeedEdge = {
  id: string;
  sourceNodeId: string;
  targetNodeId: string;
  label?: string;
};

async function upsertAutomationActions(): Promise<void> {
  const actions = [
    {
      key: "send_email",
      name: "Send Email",
      description: "Simulate sending an email notification.",
      parameterSchema: {
        fields: [
          { key: "to", label: "Recipient Email", type: "string", required: true },
          { key: "subject", label: "Subject", type: "string", required: true }
        ]
      }
    },
    {
      key: "generate_doc",
      name: "Generate Document",
      description: "Simulate document generation.",
      parameterSchema: {
        fields: [
          { key: "template", label: "Template", type: "string", required: true },
          { key: "recipient", label: "Recipient", type: "string", required: true }
        ]
      }
    },
    {
      key: "notify_slack",
      name: "Notify Slack",
      description: "Simulate posting a Slack message.",
      parameterSchema: {
        fields: [
          { key: "channel", label: "Channel", type: "string", required: true },
          { key: "message", label: "Message", type: "string", required: true }
        ]
      }
    },
    {
      key: "create_ticket",
      name: "Create Ticket",
      description: "Simulate ticket creation.",
      parameterSchema: {
        fields: [
          { key: "project", label: "Project", type: "string", required: true },
          {
            key: "priority",
            label: "Priority",
            type: "enum",
            required: true,
            options: ["LOW", "MEDIUM", "HIGH"]
          }
        ]
      }
    }
  ];

  for (const action of actions) {
    await prisma.automationAction.upsert({
      where: { key: action.key },
      update: {
        name: action.name,
        description: action.description,
        parameterSchema: action.parameterSchema,
        isActive: true
      },
      create: {
        key: action.key,
        name: action.name,
        description: action.description,
        parameterSchema: action.parameterSchema,
        isActive: true
      }
    });
  }
}

async function createWorkflowWithGraph(
  name: string,
  description: string,
  status: WorkflowStatus,
  nodes: SeedNode[],
  edges: SeedEdge[]
): Promise<void> {
  await prisma.workflow.deleteMany({ where: { name } });

  const workflow = await prisma.workflow.create({
    data: {
      name,
      description,
      status
    }
  });

  await prisma.workflowNode.createMany({
    data: nodes.map((node) => ({
      id: node.id,
      workflowId: workflow.id,
      type: node.type,
      label: node.label,
      positionX: node.positionX,
      positionY: node.positionY,
      config: node.config
    }))
  });

  await prisma.workflowEdge.createMany({
    data: edges.map((edge) => ({
      id: edge.id,
      workflowId: workflow.id,
      sourceNodeId: edge.sourceNodeId,
      targetNodeId: edge.targetNodeId,
      label: edge.label
    }))
  });
}

async function seedWorkflows(): Promise<void> {
  const onboardingNodes: SeedNode[] = [
    {
      id: "onb-start",
      type: NodeType.START,
      label: "Start Onboarding",
      positionX: 100,
      positionY: 80,
      config: { title: "Employee Joins", metadata: { department: "Engineering" } }
    },
    {
      id: "onb-task-docs",
      type: NodeType.TASK,
      label: "Collect Documents",
      positionX: 360,
      positionY: 80,
      config: {
        title: "Collect Documents",
        description: "Collect ID proof and tax forms.",
        assignee: "HR Executive",
        dueDate: "2026-04-25",
        customFields: { checklist: "ID, PAN, Address proof" }
      }
    },
    {
      id: "onb-auto-mail",
      type: NodeType.AUTOMATED,
      label: "Send Welcome Email",
      positionX: 640,
      positionY: 80,
      config: {
        title: "Welcome Email",
        actionKey: "send_email",
        parameters: { to: "newhire@example.com", subject: "Welcome to the company" }
      }
    },
    {
      id: "onb-end",
      type: NodeType.END,
      label: "Onboarding Complete",
      positionX: 920,
      positionY: 80,
      config: { endMessage: "Onboarding completed.", summaryFlag: true }
    }
  ];

  const onboardingEdges: SeedEdge[] = [
    { id: "onb-e1", sourceNodeId: "onb-start", targetNodeId: "onb-task-docs" },
    { id: "onb-e2", sourceNodeId: "onb-task-docs", targetNodeId: "onb-auto-mail" },
    { id: "onb-e3", sourceNodeId: "onb-auto-mail", targetNodeId: "onb-end" }
  ];

  const leaveNodes: SeedNode[] = [
    {
      id: "leave-start",
      type: NodeType.START,
      label: "Leave Request Submitted",
      positionX: 100,
      positionY: 220,
      config: { title: "Leave Request Start", metadata: { source: "portal" } }
    },
    {
      id: "leave-approval",
      type: NodeType.APPROVAL,
      label: "Manager Approval",
      positionX: 380,
      positionY: 220,
      config: { title: "Manager Approval", approverRole: "Manager", autoApproveThreshold: 75 }
    },
    {
      id: "leave-notify",
      type: NodeType.AUTOMATED,
      label: "Notify Slack",
      positionX: 660,
      positionY: 220,
      config: {
        title: "Notify Team",
        actionKey: "notify_slack",
        parameters: { channel: "#hr-updates", message: "Leave request processed" }
      }
    },
    {
      id: "leave-end",
      type: NodeType.END,
      label: "Close Request",
      positionX: 940,
      positionY: 220,
      config: { endMessage: "Leave request closed", summaryFlag: true }
    }
  ];

  const leaveEdges: SeedEdge[] = [
    { id: "leave-e1", sourceNodeId: "leave-start", targetNodeId: "leave-approval" },
    { id: "leave-e2", sourceNodeId: "leave-approval", targetNodeId: "leave-notify" },
    { id: "leave-e3", sourceNodeId: "leave-notify", targetNodeId: "leave-end" }
  ];

  await createWorkflowWithGraph(
    "Employee Onboarding",
    "Default onboarding workflow for new hires.",
    WorkflowStatus.ACTIVE,
    onboardingNodes,
    onboardingEdges
  );

  await createWorkflowWithGraph(
    "Leave Approval",
    "Default leave workflow requiring manager approval.",
    WorkflowStatus.ACTIVE,
    leaveNodes,
    leaveEdges
  );
}

async function main(): Promise<void> {
  await upsertAutomationActions();
  await seedWorkflows();
}

main()
  .then(async () => {
    await prisma.$disconnect();
    console.log("Seed completed successfully.");
  })
  .catch(async (error: unknown) => {
    console.error("Seed failed", error);
    await prisma.$disconnect();
    process.exit(1);
  });
