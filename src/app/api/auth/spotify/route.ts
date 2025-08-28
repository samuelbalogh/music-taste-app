import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
    // This route is no longer needed since the client-side handles the entire PKCE flow
    // Redirect to the main page where the OAuth flow is initiated
    return NextResponse.redirect(new URL('/', request.url));
}
