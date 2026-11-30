
// import { supabase } from "./supabase.js";

// export async function testDatabase() {

//   const { data, error } = await supabase
//     .from("flowers")
//     .select("*")
//     .limit(5);

//   if (error) {
//     console.error("Database error:", error);
//     return;
//   }

//   console.log("Database works!");
//   console.log("Existing flowers:", data);
// }

import { supabase } from "./supabase.js";

// Save a flower to Supabase
export async function saveFlower(flowerData) {
  const { data, error } = await supabase
    .from("flowers")
    .insert({
      user_name: flowerData.userName,
      soul_color: flowerData.soulColor,
      message_to: flowerData.messageTo,
      message: flowerData.message,
      flower_color: flowerData.flowerColor,

      position_x: flowerData.position.x,
      position_y: flowerData.position.y,
      position_z: flowerData.position.z,
    })
    .select()
    .single();

  if (error) {
    console.error("Save error:", error);
    return null;
  }

  console.log("Flower saved:", data);
  return data;
}

// Get all saved flowers
export async function getFlowers() {
  const { data, error } = await supabase
    .from("flowers")
    .select("*")
    .order("created_at", { ascending: true });

  if (error) {
    console.error("Load error:", error);
    return [];
  }

  return data;
}
