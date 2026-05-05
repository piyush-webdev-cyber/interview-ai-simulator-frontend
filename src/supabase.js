import { createClient } from '@supabase/supabase-js';

const supabaseUrl = "https://brgtoqzsyxincrimlopa.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJyZ3RvcXpzeXhpbmNyaW1sb3BhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc2NTU2MTgsImV4cCI6MjA5MzIzMTYxOH0.uVbjvlAvz0xrdWY7GRttkDGA_UFYm3nnMsSH__tSCJ8";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);