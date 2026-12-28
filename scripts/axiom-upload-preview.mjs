import { createClient } from "@supabase/supabase-js";
import { readFile } from "node:fs/promises";

const url = process.env.NEXT_PUBLIC_AXIOM_SUPABASE_URL;
const key = process.env.AXIOM_SUPABASE_SERVICE_ROLE_KEY;
if (url !== "https://zzfbfgouvouiwhjcncga.supabase.co" || !key) throw new Error("Expected dedicated website Supabase configuration.");
const path = process.argv[2];
if (!path) throw new Error("Provide the preview PNG path.");
const db = createClient(url,key,{auth:{persistSession:false,autoRefreshToken:false}});
const bucket = await db.storage.getBucket("axiom-insider");
if (bucket.error || !bucket.data || bucket.data.public) throw new Error("Create the private axiom-insider bucket in the website Supabase project first. Do not make it public.");
const result = await db.storage.from("axiom-insider").upload("artwork/axiom-preview.png",await readFile(path),{contentType:"image/png",upsert:true});
if (result.error) throw new Error(result.error.message);
console.log("Private AXIOM preview uploaded.");
