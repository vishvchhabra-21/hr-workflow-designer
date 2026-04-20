import { z } from "zod";

const keyValueRecordSchema = z.record(z.string(), z.union([z.string(), z.number(), z.boolean()]));

const startNodeConfigSchema = z.object({
  title: z.string().min(1),
  metadata: keyValueRecordSchema.optional().default({})
});

const taskNodeConfigSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  assignee: z.string().min(1),
  dueDate: z.string().min(1),
  customFields: keyValueRecordSchema.optional().default({})
});

const approvalNodeConfigSchema = z.object({
  title: z.string().min(1),
  approverRole: z.string().min(1),
  autoApproveThreshold: z.number().min(0).max(100)
});

const automatedNodeConfigSchema = z.object({
  title: z.string().min(1),
  actionKey: z.string().min(1),
  parameters: z.record(z.string(), z.union([z.string(), z.number(), z.boolean()]))
});

const endNodeConfigSchema = z.object({
  endMessage: z.string().min(1),
  summaryFlag: z.boolean()
});

export const workflowNodeSchema = z.discriminatedUnion("type", [
  z.object({
    id: z.string().min(1),
    type: z.literal("START"),
    label: z.string().min(1),
    position: z.object({ x: z.number(), y: z.number() }),
    config: startNodeConfigSchema
  }),
  z.object({
    id: z.string().min(1),
    type: z.literal("TASK"),
    label: z.string().min(1),
    position: z.object({ x: z.number(), y: z.number() }),
    config: taskNodeConfigSchema
  }),
  z.object({
    id: z.string().min(1),
    type: z.literal("APPROVAL"),
    label: z.string().min(1),
    position: z.object({ x: z.number(), y: z.number() }),
    config: approvalNodeConfigSchema
  }),
  z.object({
    id: z.string().min(1),
    type: z.literal("AUTOMATED"),
    label: z.string().min(1),
    position: z.object({ x: z.number(), y: z.number() }),
    config: automatedNodeConfigSchema
  }),
  z.object({
    id: z.string().min(1),
    type: z.literal("END"),
    label: z.string().min(1),
    position: z.object({ x: z.number(), y: z.number() }),
    config: endNodeConfigSchema
  })
]);

export const workflowEdgeSchema = z.object({
  id: z.string().min(1),
  source: z.string().min(1),
  target: z.string().min(1),
  label: z.string().optional()
});

export const workflowPayloadSchema = z.object({
  name: z.string().min(1).max(150),
  description: z.string().optional(),
  status: z.enum(["DRAFT", "ACTIVE", "ARCHIVED"]).default("DRAFT"),
  nodes: z.array(workflowNodeSchema).min(1),
  edges: z.array(workflowEdgeSchema)
});

export const createWorkflowBodySchema = workflowPayloadSchema;

export const updateWorkflowBodySchema = workflowPayloadSchema.extend({
  version: z.number().int().positive().optional()
});