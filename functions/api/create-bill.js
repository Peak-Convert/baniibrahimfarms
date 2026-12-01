/**
 * Cloudflare Pages Function: /api/create-bill
 *
 * Accepts a JSON POST body from the order page, creates a ToyyibPay bill,
 * and returns the payment URL.
 *
 * Required environment variables (set in Cloudflare Pages dashboard):
 *   TOYYIBPAY_SECRET_KEY    - Your ToyyibPay user secret key
 *   TOYYIBPAY_CATEGORY_CODE - Your ToyyibPay category code
 */

const ALLOWED_ORIGIN = "https://baniibrahimfarms.com";
const TOYYIBPAY_API  = "https://toyyibpay.com/index.php/api/createBill";
const RETURN_URL     = "https://baniibrahimfarms.com/order-success";
const CALLBACK_URL   = "https://baniibrahimfarms.com/api/order-callback";
const BILL_NAME_PREFIX = "BIF: "; // max 30 chars total

// ── CORS headers ──
function corsHeaders(origin) {
  const allowed = origin === ALLOWED_ORIGIN ? origin : ALLOWED_ORIGIN;
  return {
    "Access-Control-Allow-Origin":  allowed,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type"
  };
}

// ── Main handler ──
export async function onRequest(context) {
  const { request, env } = context;
  const origin = request.headers.get("Origin") || "";

  // Handle CORS preflight
  if (request.method === "OPTIONS") {
    return new Response(null, {
      status: 204,
      headers: corsHeaders(origin)
    });
  }

  // Only allow POST
  if (request.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405,
      headers: { "Content-Type": "application/json", ...corsHeaders(origin) }
    });
  }

  // Check env variables
  const secretKey    = env.TOYYIBPAY_SECRET_KEY;
  const categoryCode = env.TOYYIBPAY_CATEGORY_CODE;

  if (!secretKey || !categoryCode) {
    console.error("Missing ToyyibPay environment variables");
    return new Response(JSON.stringify({ error: "Payment gateway not configured. Please contact us." }), {
      status: 500,
      headers: { "Content-Type": "application/json", ...corsHeaders(origin) }
    });
  }

  // Parse request body
  let body;
  try {
    body = await request.json();
  } catch {
    return new Response(JSON.stringify({ error: "Invalid request body" }), {
      status: 400,
      headers: { "Content-Type": "application/json", ...corsHeaders(origin) }
    });
  }

  // Validate required fields
  const { name, phone, email, items, total } = body;

  if (!name || typeof name !== "string" || name.trim().length === 0) {
    return new Response(JSON.stringify({ error: "Missing required field: name" }), {
      status: 400,
      headers: { "Content-Type": "application/json", ...corsHeaders(origin) }
    });
  }
  if (!phone || typeof phone !== "string" || phone.trim().length === 0) {
    return new Response(JSON.stringify({ error: "Missing required field: phone" }), {
      status: 400,
      headers: { "Content-Type": "application/json", ...corsHeaders(origin) }
    });
  }
  if (!email || typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    return new Response(JSON.stringify({ error: "Missing or invalid field: email" }), {
      status: 400,
      headers: { "Content-Type": "application/json", ...corsHeaders(origin) }
    });
  }
  if (!Array.isArray(items) || items.length === 0) {
    return new Response(JSON.stringify({ error: "No items in order" }), {
      status: 400,
      headers: { "Content-Type": "application/json", ...corsHeaders(origin) }
    });
  }
  if (typeof total !== "number" || total <= 0) {
    return new Response(JSON.stringify({ error: "Invalid order total" }), {
      status: 400,
      headers: { "Content-Type": "application/json", ...corsHeaders(origin) }
    });
  }

  // Build human-readable order description
  const delivery    = body.delivery === true;
  const deliveryFee = typeof body.deliveryFee === "number" ? body.deliveryFee : 0;

  const itemsSummary = items
    .map(item => `${item.qty}x ${item.name}`)
    .join(", ");

  const rawDescription = `${itemsSummary} | Delivery: ${delivery ? "Yes" : "No"} | Total: RM ${total.toFixed(2)}`;
  // ToyyibPay max 100 chars for billDescription
  const billDescription = rawDescription.length > 100
    ? rawDescription.substring(0, 97) + "..."
    : rawDescription;

  // Build compact billName (max 30 chars) — this appears in the merchant notification email
  // Format: "BIF: Leg x2, Rack x1" or "BIF: Leg x2, +3 items" if too long
  const shortItems = items.map(item => {
    const shortName = item.name.replace("Lamb ", "").replace("Minced Beef", "Mince").replace("Shabu-Shabu Beef", "Shabu").replace("Meatball", "Ball");
    return `${shortName} x${item.qty}`;
  });
  let compactSummary = shortItems.join(", ");
  const billName = (BILL_NAME_PREFIX + compactSummary).length <= 30
    ? BILL_NAME_PREFIX + compactSummary
    : (BILL_NAME_PREFIX + shortItems[0] + `, +${items.length - 1} more`).substring(0, 30);

  // Amount in SEN (ringgit * 100, integer)
  const billAmount = Math.round(total * 100);

  // Unique external reference
  const billExternalReferenceNo = "BIF-" + Date.now();

  // Build form-encoded body for ToyyibPay
  const formData = new URLSearchParams({
    userSecretKey:          secretKey,
    categoryCode:           categoryCode,
    billName:               billName,
    billDescription:        billDescription,
    billPriceSetting:       "1",          // fixed price
    billPayorInfo:          "1",          // collect payer info
    billAmount:             String(billAmount),
    billReturnUrl:          RETURN_URL,
    billCallbackUrl:        CALLBACK_URL,
    billExternalReferenceNo: billExternalReferenceNo,
    billTo:                 name.trim(),
    billEmail:              email.trim(),
    billPhone:              phone.trim(),
    billSplitPayment:       "0",
    billSplitPaymentArgs:   "",
    billPaymentChannel:     "2",          // 0=FPX only, 1=card only, 2=FPX+card
    enableDuitNowQR:        "1",          // enable DuitNow QR (account must have it activated)
    chargeDuitNowQR:        "0",          // 0 = merchant absorbs DuitNow QR fee
    billContentEmail:       "Thank you for your order from Bani Ibrahim Farms. We will contact you to arrange collection or delivery.",
    billChargeToCustomer:   "1"           // 1 = merchant absorbs fee (0 = charge to customer)
  });

  // Call ToyyibPay API
  let toyyibData;
  try {
    const toyyibRes = await fetch(TOYYIBPAY_API, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: formData.toString()
    });

    const rawText = await toyyibRes.text();

    // ToyyibPay returns an array: [{"BillCode":"XXXXX"}] on success
    // or an object with error messages on failure
    try {
      toyyibData = JSON.parse(rawText);
    } catch {
      console.error("ToyyibPay non-JSON response:", rawText);
      throw new Error("Invalid response from payment gateway");
    }
  } catch (err) {
    console.error("ToyyibPay fetch error:", err);
    return new Response(JSON.stringify({ error: "Could not reach payment gateway. Please try again." }), {
      status: 500,
      headers: { "Content-Type": "application/json", ...corsHeaders(origin) }
    });
  }

  // Check ToyyibPay response shape
  if (
    !Array.isArray(toyyibData) ||
    toyyibData.length === 0 ||
    !toyyibData[0].BillCode
  ) {
    console.error("ToyyibPay error response:", JSON.stringify(toyyibData));
    const errorMsg = typeof toyyibData === "object" && toyyibData.msg
      ? toyyibData.msg
      : "Payment gateway returned an unexpected response";
    return new Response(JSON.stringify({ error: errorMsg }), {
      status: 500,
      headers: { "Content-Type": "application/json", ...corsHeaders(origin) }
    });
  }

  const billCode   = toyyibData[0].BillCode;
  const paymentUrl = `https://toyyibpay.com/${billCode}`;

  return new Response(JSON.stringify({ paymentUrl }), {
    status: 200,
    headers: { "Content-Type": "application/json", ...corsHeaders(origin) }
  });
}
