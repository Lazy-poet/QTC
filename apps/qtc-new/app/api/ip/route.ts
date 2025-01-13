import ip from 'ip'
import { NextRequest } from 'next/server'

// start();

export async function GET(req: NextRequest) {
  try {
    let userIp = req.headers.get('x-forwarded-for')
    if (userIp) {
      if (typeof userIp === 'string') {
        userIp = userIp.split(',')[0].trim()
      } else {
        if (Array.isArray(userIp)) {
          userIp = userIp[0]
        }
      }
      if (!ip.isV6Format(userIp)) {
        userIp = 'N/A'
      }
    }
    // return Response.json({ userIp }).status
    return new Response(JSON.stringify({ userIp }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    })
  } catch (e: any) {
    // Bugsnag.notify(e, function (event) {
    //   event.severity = "error";
    //   event.context = "calling-ip-api";
    //   event.addMetadata("request", req);
    // });
    return new Response(
      JSON.stringify({
        error: e.message,
      }),
      {
        status: 500,
        headers: {
          'Content-Type': 'application/json',
        },
      }
    )
  }
}
