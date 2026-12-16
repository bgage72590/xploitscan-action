import { createClient } from "@supabase/supabase-js";
const SUPABASE_URL = "https://fixtureprojectref00.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZpeHR1cmVwcm9qZWN0cmVmMDAiLCJyb2xlIjoiYW5vbiIsImlhdCI6MTcwMDAwMDAwMCwiZXhwIjoyMDAwMDAwMDAwfQ.Qx7fK2mZ9pR4vT1wY8bN3cL6hJ5gD0sAeU2iO7kM4nB";
export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
