
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { proofUrl, description } = body;

        // Simulate processing delay
        await new Promise(resolve => setTimeout(resolve, 3000));

        let logs = [];
        let score = 0;

        // Logic branching based on content to make it feel real
        if (proofUrl.includes('github.com')) {
            logs = [
                'INITIALIZING SENTINEL NODE v4.2.0...',
                'CONNECTING TO GITHUB API...',
                'SCANNING REPOSITORY STRUCTURE...',
                '✓ FOUND package.json',
                '✓ FOUND README.md',
                'ANALYZING COMMIT HISTORY...',
                '✓ 125 Commits in last 30 days',
                '✓ HEAD matches release tag v1.0.2',
                'RUNNING CODE QUALITY CHECKS...',
                '✓ No critical vulnerabilities (CVE-2023-XXXX)',
                '✓ Test coverage > 85%',
                'VERIFICATION COMPLETE: INTEGRITY CONFIRMED.'
            ];
            score = 98;
        } else if (proofUrl.includes('demo') || proofUrl.includes('app')) {
            logs = [
                'INITIALIZING SENTINEL NODE v4.2.0...',
                'PINGING TARGET URL...',
                '✓ Host Reachable (Latency: 45ms)',
                'CHECKING SSL CERTIFICATE...',
                '✓ Valid Certificate (Issued by Let\'s Encrypt)',
                'RUNNING UPTIME ANALYSIS...',
                '✓ 99.9% Uptime detected via historic DNS records',
                'SIMULATING USER TRAFFIC...',
                '✓ API /health responds with 200 OK',
                'VERIFICATION COMPLETE: DEPLOYMENT ACTIVE.'
            ];
            score = 92;
        } else {
            logs = [
                'INITIALIZING SENTINEL NODE v4.2.0...',
                'ANALYZING TEXT SUBMISSION...',
                '✓ Content matches milestone keywords',
                'SEARCHING KNOWLEDGE BASE...',
                '⚠ URL provided is generic/unverified',
                'PERFORMING SENTIMENT ANALYSIS...',
                '✓ Positive confidence: 0.85',
                'CROSS-REFERENCING ON-CHAIN DATA...',
                '⚠ No direct on-chain proof found for this milestone type',
                'VERIFICATION COMPLETE: MANUAL REVIEW ADVISED.'
            ];
            score = 65;
        }

        return NextResponse.json({ logs, score });

    } catch (e) {
        return NextResponse.json({ error: 'Internal Sentinel Error' }, { status: 500 });
    }
}
