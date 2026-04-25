/**
 * Pattern Detection logic for Tindahan Intelligence.
 * Checks for payday and weekends to provide proactive business advice.
 */

export function getBusinessInsight() {
  // We use the current local time provided in metadata for the hackathon simulation
  // Current time: 2026-04-25T14:00:00 (Saturday)
  const now = new Date("2026-04-25T14:00:00"); 
  const day = now.getDay(); // 0 = Sunday, 6 = Saturday
  const date = now.getDate(); // 1-31

  let insights: string[] = [];

  // Payday Logic (15th and 30th)
  const isNearPayday = (date >= 13 && date <= 16) || (date >= 28 || date <= 2);
  
  // Specific Logic for Today (Saturday, April 25, 2026)
  if (day === 6) {
    insights.push("Sabado ngayon, Boss! Alam mo naman pag weekend, maraming bata ang naghahanap ng meryenda.");
    insights.push("Dapat puno ang stock natin ng 'palamig' (juice/softdrinks) at snacks para sa mga kapitbahay.");
  } else if (day === 0) {
    insights.push("Linggo ngayon! Araw ng pamilya. Siguraduhin na may stock tayo ng pang-ulam gaya ng itlog at de-lata.");
  }

  if (isNearPayday) {
    insights.push("Malapit na ang sweldo (15th/30th)! Asahan ang pagbili ng mga tao ng bigas at mga pang-stock na gamit sa bahay.");
  }

  // Fallback if no specific insight
  if (insights.length === 0) {
    insights.push("Maayos ang takbo ng tindahan. Panatilihing malinis ang paligid para mas maraming suki!");
  }

  return insights.join(" ");
}
