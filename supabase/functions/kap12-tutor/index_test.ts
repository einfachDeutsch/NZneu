// Load the production entry point without opening a listening port.
const serve = Deno.serve;
const { handle } = await (async () => {
  Deno.serve = (() => {}) as unknown as typeof Deno.serve;
  try { return await import("./index.ts"); }
  finally { Deno.serve = serve; }
})();

Deno.test("two-account gate, validation, minimization and Groq response", async () => {
  const original = globalThis.fetch;
  const vars = { SUPABASE_URL:"https://test.invalid", SUPABASE_ANON_KEY:"anon", GROQ_API_KEY:"mock", TUTOR_USER_IDS:"one,two" };
  const saved = Object.keys(vars).map(k => [k,Deno.env.get(k)] as const);
  for (const [k,v] of Object.entries(vars)) Deno.env.set(k,v);
  let user="other", calls=0, limited=false;
  globalThis.fetch = async (url, init) => {
    if (String(url).endsWith("/auth/v1/user")) return Response.json({ id:user });
    calls++;
    if (String(init?.body).includes("private@example.com") || new Headers(init?.headers).get("Authorization") !== "Bearer mock")
      throw new Error("unexpected forwarding");
    return limited ? new Response(null,{status:429}) : Response.json({choices:[{message:{content:"Sehr gut!"}}]});
  };
  const task = { task:"kb_6a", lang:"ar", mode:"check", context:"Musik", question:"", answer:"Ich mag Rock.", history:"", email:"private@example.com" };
  async function check(status:number, payload:unknown=task, token=true) {
    const r = await handle(new Request("https://test.invalid", {method:"POST",headers:token?{Authorization:"Bearer learner"}:{},body:JSON.stringify(payload)}));
    if (r.status!==status) throw new Error("Unexpected status "+r.status+" vs "+status);
    if (r.ok && (await r.json()).message !== "Sehr gut!") throw new Error("missing correction");
  }
  try {
    await check(401,task,false);
    await check(403);
    user="one";
    await check(400,{...task,answer:""});
    await check(400,{...task,mode:"invalid"});
    Deno.env.delete("TUTOR_USER_IDS");
    await check(503);
    Deno.env.set("TUTOR_USER_IDS","one,two");
    if(calls) throw new Error("invalid request sent to Groq");
    await check(200);
    user="two";
    await check(200,{...task,mode:"hint"});
    limited=true;
    await check(429);
  } finally {
    globalThis.fetch=original;
    for(const [k,v] of saved) if(v===undefined) Deno.env.delete(k); else Deno.env.set(k,v);
  }
});
