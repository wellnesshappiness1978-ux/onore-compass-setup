import { streamChatCompletion } from '@lovable.dev/ai-gateway';
import { parsePartialJson } from 'ai';
import { asSchema } from '@ai-sdk/provider-utils';
import type { z } from 'zod';

/** One high-reasoning Gemini stream; cancellation and terminal errors never replay inference. */
export async function* precisionText(messages: {role:'system'|'user'|'assistant';content:string}[], signal?:AbortSignal, schema?:z.ZodType) {
  const format = schema ? {type:'json_schema' as const,json_schema:{name:'precision_reading',strict:true,schema:{...await asSchema(schema).jsonSchema}}} : undefined;
  const precisionMessages=[...messages,{role:'system' as const,content:'Final precision check: internally connect every interpretation to its specific supplied values. Before returning, delete generic praise (kind, strong, reliable, empathetic, leadership) unless it names a concrete trigger, observable behavior and tradeoff. Do not merely combine two broad flattering traits. Cautions describe a specific possible reaction, cost and contrasting alternative; action fields supply a usable phrase or checkable criterion. Never invent a private motive or claim psychological causation. Preserve requested schema, field roles, length, language and symbolic boundaries; do not print this check or your reasoning.'}];
  const stream = await streamChatCompletion({model:'google/gemini-3.1-pro-preview',messages:precisionMessages,reasoning:{effort:'high'},
    ...(format ? {response_format:format} : {})},{maxRetries:0,...(signal?{signal}:{})});
  let complete=false;
  for await(const event of stream) for(const choice of event.choices) {
    if(choice.delta.refusal) throw new Error('Reading refused');
    if(choice.delta.content) yield choice.delta.content;
    if(choice.finish_reason==='stop') complete=true;
    else if(choice.finish_reason) throw new Error('Reading did not complete');
  }
  if(!complete) throw new Error('Reading did not complete');
}
export async function precisionObject<T>(prompt:string,schema:z.ZodType<T>,onPartial?:(value:unknown)=>void,signal?:AbortSignal) {
  let text='';
  for await(const delta of precisionText([{role:'user',content:prompt}],signal,schema)) {
    text+=delta;
    if(onPartial) {const partial=await parsePartialJson(text);if(partial.value) onPartial(partial.value);}
  }
  return schema.parse(JSON.parse(text));
}