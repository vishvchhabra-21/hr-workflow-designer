export type AutomationField = {
  key: string;
  label: string;
  type: "string" | "number" | "boolean" | "enum";
  required: boolean;
  options?: string[];
};

export type AutomationAction = {
  id: string;
  key: string;
  name: string;
  description?: string;
  parameterSchema: {
    fields: AutomationField[];
  };
  isActive: boolean;
};