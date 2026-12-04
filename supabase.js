
const SUPABASE_URL = "https://dkxozhhfojmibeasgjrh.supabase.co/rest/v1/";
const SUPABASE_KEY = "sb_publishable_GZ1Kg1Gt4O8S3yq5PQfliw_8QVYk0us";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

console.log("Supabase berhasil dimuat:", supabaseClient);