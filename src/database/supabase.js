import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

// Your Supabase credentials
const SUPABASE_URL = "https://fgjzhjxhjaffzknucabc.supabase.co";
const SUPABASE_KEY = "sb_publishable_Qn5mmlXx59foDKppkfYBVg_MX-ujISs";

// Connect to Supabase
export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

console.log("Supabase connected!");
