import { streamChatCompletion } from '@lovable.dev/ai-gateway';
import { parsePartialJson } from 'ai';
import { asSchema } from '@ai-sdk/provider-utils';
import type { z } from 'zod';

export const PRECISION_MODELS = { deep: 'google/gemini-4-carbon', realtime: 'google/gemini-4-neon' } as const;
export type PrecisionTier = keyof typeof PRECISION_MODELS;
export const SCRATCHPAD_KEY = 'internal_reasoning';

const FINAL_CHECK = 'Final precision check (silent): connect every interpretation to its specific supplied values. Delete generic praise (kind, strong, reliable, empathetic, leadership) unless it names a concrete trigger, observable behavior and tradeoff; never merely combine two broad flattering traits. Cautions describe a specific possible reaction, cost and contrasting alternative; action fields supply a usable phrase or checkable criterion. Never invent a private motive or claim psychological causation. Verify before returning: zero meta or hedging phrases (象徴で, 参考値, 感じ方は〜変わります, 〜として描かれます, 〜とされています or equivalents); no cold third-person framing, speak directly to the reader; each passage lands on a concrete everyday moment and one small step for tomorrow where the field allows. Preserve requested schema, field roles, length, language and honest boundaries; do not print this check or your reasoning.';

const SCRATCHPAD_GUIDE = `Fill "${SCRATCHPAD_KEY}" first, briefly (under 600 characters): convergence point across systems, outward-vs-inner gap, translation into a concrete daily scene, generic statements to avoid. It is hidden from the reader; never repeat it verbatim in other fields.`;

/** Adds a hidden leading scratchpad property to an object JSON schema. */
export function withScratchpad(schema: Record<string, unknown>): Record<string, unknown> {
  const props = schema['properties'];
  if (schema['type'] !== 'object' || !props || typeof props !== 'object') return schema;
  const required = Array.isArray(schema['required']) ? schema['required'] as string[] : [];
  return { ...schema, properties: { [SCRATCHPAD_KEY]: { type: 'string' }, ...props }, required: [SCRATCHPAD_KEY, ...required.filter(k => k !== SCRATCHPAD_KEY)] };
}

/** Removes the hidden scratchpad so only the original schema reaches clients and caches. */
export function stripScratchpad(value: unknown): unknown {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return value;
  const { [SCRATCHPAD_KEY]: _hidden, ...rest } = value as Record<string, unknown>;
  return rest;
}

export const isReasoningRejection = (e: unknown) => e instanceof Error && [400, 422].includes(Number((e as { httpStatus?: unknown }).httpStatus)) && /reasoning/i.test(e.message);

/** One Gemini stream; once output starts, cancellation and errors never replay inference. */
export async function* precisionText(messages: {role:'system'|'user'|'assistant';content:string}[], signal?:AbortSignal, schema?:z.ZodType, options?:{tier?:PrecisionTier;scratchpad?:boolean;reasoningEffort?:'low'|'medium'}) {
  const raw = schema ? {...await asSchema(schema).jsonSchema} as Record<string, unknown> : undefined;
  const scratch = raw && options?.scratchpad === false ? raw : raw ? withScratchpad(raw) : undefined;
  const format = scratch ? {type:'json_schema' as const,json_schema:{name:'precision_reading',strict:true,schema:scratch}} : undefined;
  const hasScratch = !!scratch && SCRATCHPAD_KEY in ((scratch['properties'] as object) ?? {});
  const precisionMessages=[...messages,...(hasScratch?[{role:'system' as const,content:SCRATCHPAD_GUIDE}]:[]),{role:'system' as const,content:FINAL_CHECK}];
  const model = PRECISION_MODELS[options?.tier ?? 'deep'];
  const open = async (reasoning: boolean) => {
    const stream = await streamChatCompletion({model,messages:precisionMessages,...(reasoning?{reasoning:{effort:options?.reasoningEffort ?? 'medium'}}:{}),
      ...(format ? {response_format:format} : {})},{maxRetries:0,...(signal?{signal}:{})});
    const it = stream[Symbol.asyncIterator]();
    return { it, first: await it.next() };
  };
  let opened;
  try { opened = await open(true); }
  catch (e) { if (signal?.aborted || !isReasoningRejection(e)) throw e; opened = await open(false); }
  const { it } = opened; let step = opened.first;
  let complete=false;
  while (!step.done) {
    for(const choice of step.value.choices) {
      if(choice.delta.refusal) throw new Error('Reading refused');
      if(choice.delta.content) yield choice.delta.content;
      if(choice.finish_reason==='stop') complete=true;
      else if(choice.finish_reason) throw new Error('Reading did not complete');
    }
    step = await it.next();
  }
  if(!complete) throw new Error('Reading did not complete');
}
export async function precisionObject<T>(prompt:string,schema:z.ZodType<T>,onPartial?:(value:unknown)=>void,signal?:AbortSignal,options?:{tier?:PrecisionTier;scratchpad?:boolean;reasoningEffort?:'low'|'medium'}) {
  let text='';
  for await(const delta of precisionText([{role:'user',content:prompt}],signal,schema,options)) {
    text+=delta;
    if(onPartial) {const partial=await parsePartialJson(text);if(partial.value) onPartial(stripScratchpad(partial.value));}
  }
  return schema.parse(stripScratchpad(JSON.parse(text)));
}
