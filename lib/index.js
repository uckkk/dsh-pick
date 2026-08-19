import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "挑选字段";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "pick",
    description: "从对象中只保留指定字段。",
    parameters: {"value":{"type":"json","required":true,"description":"对象"},"keys":{"type":"array","required":true,"items":{"type":"string"},"description":"要保留的字段"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => { const o = {}; a.keys.forEach((k) => { if (k in a.value) o[k] = a.value[k]; }); return { output: o }; })(args),
  }));
}

export { apply, inject, name };
