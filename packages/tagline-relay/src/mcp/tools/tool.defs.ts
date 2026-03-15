/**
 * MCP tool definitions, base class, and shared helpers
 * @module @tagline/relay/mcp/tools/tool-defs
 */
import { z } from 'zod';
import { CallToolResult } from '@modelcontextprotocol/sdk/types.js';
import { TaglineError, TaglineErrorCode } from '@tagline/core';

/**
 * Available MCP tool names
 */
export const MCP_TOOLS = {
  // Resolve tools
  RESOLVE: 'tagline.resolve',
  RESOLVE_BATCH: 'tagline.resolve.batch',
  // Manifest tools
  MANIFEST_STATS: 'tagline.manifest.stats',
  MANIFEST_QUERY: 'tagline.manifest.query',
  // Annotation tools
  ANNOTATION_LIST: 'tagline.annotation.list',
  ANNOTATION_GET: 'tagline.annotation.get',
  ANNOTATION_UPDATE_STATUS: 'tagline.annotation.updateStatus',
  ANNOTATION_PROCESS: 'tagline.annotation.process',
  ANNOTATION_RESPOND: 'tagline.annotation.respond',
  ANNOTATION_SEARCH: 'tagline.annotation.search',
  // Query tools
  QUERY_BY_SOURCE: 'tagline.query.bySource',
  // System tools
  STATUS: 'tagline.status',
} as const;

export type McpToolName = (typeof MCP_TOOLS)[keyof typeof MCP_TOOLS];

/**
 * MCP tool definition with Zod schema for input validation.
 * Each tool class implements this interface.
 */
export interface McpToolDefinition<
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  TInput extends z.ZodType<any> = z.ZodType<any>,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  TOutput extends z.ZodType<any> = z.ZodType<any>,
> {
  name: McpToolName;
  description: string;
  inputSchema: TInput;
  outputSchema: TOutput;
  toolCallback: (args: z.infer<TInput>) => Promise<CallToolResult>;
}

/**
 * Base output schema for all MCP tools.
 * Tool output schemas extend this via `.extend()`.
 */
export const McpToolOutputSchema = z.object({
  error: z
    .string()
    .optional()
    .describe('Error message if the tool call failed'),
});

/**
 * Converts any caught error into a structured MCP error result.
 */
export function mcpErrorResult(error: unknown): CallToolResult {
  const problemDetails =
    error instanceof TaglineError
      ? error.toProblemDetails()
      : {
          code: TaglineErrorCode.DS_INTERNAL_ERROR,
          title: error instanceof Error ? error.message : 'Unknown error',
        };

  return {
    isError: true,
    content: [
      {
        type: 'text' as const,
        text: JSON.stringify(problemDetails),
      },
    ],
  };
}
