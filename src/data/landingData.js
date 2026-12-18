export const NAV_ITEMS = [
  {
    label: 'Features',
    href: '#integrate',
    dropdown: [
      { title: 'Email API', desc: 'Send transactional emails at scale' },
      { title: 'Broadcasts', desc: 'Design and send marketing campaigns' },
      { title: 'Audiences', desc: 'Manage contacts and attributes' },
      { title: 'Webhooks', desc: 'Real-time event notifications' },
    ],
  },
  {
    label: 'Company',
    href: '#testimonials',
    dropdown: [
      { title: 'About', desc: 'Our mission and engineering team' },
      { title: 'Customers', desc: 'How teams scale with Resend' },
      { title: 'Blog', desc: 'Engineering deep dives and updates' },
    ],
  },
  {
    label: 'Enterprise',
    href: '#deliverability',
    dropdown: [
      { title: 'Dedicated IPs', desc: 'Isolated reputation for high volume' },
      { title: 'SOC 2 & GDPR', desc: 'Enterprise-grade compliance' },
    ],
  },
  {
    label: 'Help',
    href: '#footer',
    dropdown: [
      { title: 'Support', desc: '24/7 developer support team' },
      { title: 'System Status', desc: '99.99% uptime across regions' },
    ],
  },
  {
    label: 'Docs',
    href: '#react-email',
    dropdown: [
      { title: 'Quickstart', desc: 'Send your first email in 5 minutes' },
      { title: 'React Email', desc: 'Open source email components' },
    ],
  },
  {
    label: 'AI',
    href: '#mcp',
    dropdown: [
      { title: 'MCP Server', desc: 'Control Resend from any AI agent' },
      { title: 'Agent Prompt', desc: 'Drop-in instructions for LLMs' },
    ],
  },
  {
    label: 'Pricing',
    href: '#final-cta',
    dropdown: null,
  },
];

export const AGENT_PROMPT_TEXT = `Integrate Resend into this project using the official SDK.
Set RESEND_API_KEY in .env, send transactional emails from onboarding@resend.dev, and verify DNS records (DKIM/SPF/DMARC) before production.`;

export const TRUST_COMPANIES = [
  { name: 'Warner Bros.', key: 'warner' },
  { name: 'Max', key: 'max' },
  { name: 'Raycast', key: 'raycast' },
  { name: 'Mistral AI', key: 'mistral' },
  { name: 'Replit', key: 'replit' },
  { name: 'Anghami', key: 'anghami' },
  { name: 'Gumroad', key: 'gumroad' },
  { name: 'Decathlon', key: 'decathlon' },
  { name: 'Supabase', key: 'supabase' },
  { name: 'Leap', key: 'leap' },
  { name: 'Payload', key: 'payload' },
  { name: 'Paper', key: 'paper' },
];

export const SDK_LIST = [
  { id: 'nodejs', label: 'Node.js', badge: 'JS', accent: '#FACC15' },
  { id: 'serverless', label: 'Serverless', badge: 'λ', accent: '#38BDF8' },
  { id: 'ruby', label: 'Ruby', badge: 'Rb', accent: '#FB7185' },
  { id: 'python', label: 'Python', badge: 'Py', accent: '#60A5FA' },
  { id: 'php', label: 'PHP', badge: 'PHP', accent: '#A78BFA' },
  { id: 'cli', label: 'CLI', badge: '$_', accent: '#34D399' },
  { id: 'go', label: 'Go', badge: 'Go', accent: '#22D3EE' },
  { id: 'rust', label: 'Rust', badge: 'Rs', accent: '#F97316' },
  { id: 'java', label: 'Java', badge: 'Jv', accent: '#F59E0B' },
  { id: 'elixir', label: 'Elixir', badge: 'Ex', accent: '#C084FC' },
  { id: 'dotnet', label: '.NET', badge: '.N', accent: '#818CF8' },
  { id: 'rest', label: 'REST', badge: '{}', accent: '#94A3B8' },
  { id: 'smtp', label: 'SMTP', badge: '@', accent: '#CBD5E1' },
];

export const NODE_FRAMEWORKS = [
  'Node.js',
  'Next.js',
  'Remix',
  'Nuxt',
  'Express',
  'Hono',
  'Redwood',
  'Bun',
  'Astro',
];

export const SDK_CODE_SNIPPETS = {
  nodejs: {
    'Node.js': `import { Resend } from 'resend';

const resend = new Resend('re_xxxxxxxxx');

(async function () {
  const { data, error } = await resend.emails.send({
    from: 'Acme <onboarding@resend.dev>',
    to: ['delivered@resend.dev'],
    subject: 'hello world',
    html: '<strong>it works!</strong>',
  });

  if (error) {
    return console.error({ error });
  }

  console.log({ data });
})();`,
    'Next.js': `import { EmailTemplate } from '@/components/email-template';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST() {
  const { data, error } = await resend.emails.send({
    from: 'Acme <onboarding@resend.dev>',
    to: ['delivered@resend.dev'],
    subject: 'Hello from Next.js',
    react: EmailTemplate({ firstName: 'John' }),
  });

  if (error) {
    return Response.json({ error }, { status: 500 });
  }

  return Response.json(data);
}`,
    Remix: `import { json } from '@remix-run/node';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export const action = async () => {
  const { data, error } = await resend.emails.send({
    from: 'Acme <onboarding@resend.dev>',
    to: ['delivered@resend.dev'],
    subject: 'Remix welcome email',
    html: '<p>Welcome aboard with Remix!</p>',
  });

  if (error) return json({ error }, 400);
  return json(data, 200);
};`,
    Nuxt: `import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export default defineEventHandler(async () => {
  return await resend.emails.send({
    from: 'Acme <onboarding@resend.dev>',
    to: ['delivered@resend.dev'],
    subject: 'Hello from Nuxt',
    html: '<strong>Sent via Nitro server route</strong>',
  });
});`,
    Express: `import express from 'express';
import { Resend } from 'resend';

const app = express();
const resend = new Resend(process.env.RESEND_API_KEY);

app.post('/send', async (req, res) => {
  const { data, error } = await resend.emails.send({
    from: 'Acme <onboarding@resend.dev>',
    to: ['delivered@resend.dev'],
    subject: 'Express transactional mail',
    html: '<strong>it works!</strong>',
  });
  if (error) return res.status(400).json({ error });
  res.status(200).json({ data });
});`,
    Hono: `import { Hono } from 'hono';
import { Resend } from 'resend';

const app = new Hono();
const resend = new Resend(process.env.RESEND_API_KEY);

app.get('/', async (c) => {
  const data = await resend.emails.send({
    from: 'Acme <onboarding@resend.dev>',
    to: ['delivered@resend.dev'],
    subject: 'Hello from Hono',
    html: '<strong>Edge fast email delivery</strong>',
  });
  return c.json(data);
});`,
    Redwood: `import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export const sendWelcome = async ({ email }) => {
  return resend.emails.send({
    from: 'Acme <onboarding@resend.dev>',
    to: [email],
    subject: 'Welcome to Redwood',
    html: '<p>Your account is ready.</p>',
  });
};`,
    Bun: `import { Resend } from 'resend';

const resend = new Resend(Bun.env.RESEND_API_KEY);

const { data } = await resend.emails.send({
  from: 'Acme <onboarding@resend.dev>',
  to: ['delivered@resend.dev'],
  subject: 'Fast send from Bun',
  html: '<strong>it works!</strong>',
});

console.log(data);`,
    Astro: `import type { APIRoute } from 'astro';
import { Resend } from 'resend';

const resend = new Resend(import.meta.env.RESEND_API_KEY);

export const POST: APIRoute = async () => {
  const data = await resend.emails.send({
    from: 'Acme <onboarding@resend.dev>',
    to: ['delivered@resend.dev'],
    subject: 'Hello from Astro',
    html: '<strong>Static site, dynamic email</strong>',
  });
  return new Response(JSON.stringify(data), { status: 200 });
};`,
  },
  serverless: `import { Resend } from 'resend';

export default {
  async fetch(request, env) {
    const resend = new Resend(env.RESEND_API_KEY);

    const { data, error } = await resend.emails.send({
      from: 'Acme <onboarding@resend.dev>',
      to: ['delivered@resend.dev'],
      subject: 'Cloudflare Worker email',
      html: '<strong>Zero cold-start delivery!</strong>',
    });

    return Response.json(error ?? data);
  },
};`,
  ruby: `require "resend"

Resend.api_key = ENV["RESEND_API_KEY"]

params = {
  "from": "Acme <onboarding@resend.dev>",
  "to": ["delivered@resend.dev"],
  "subject": "hello world",
  "html": "<strong>it works!</strong>"
}

sent = Resend::Emails.send(params)
puts sent`,
  python: `import resend

resend.api_key = "re_xxxxxxxxx"

params: resend.Emails.SendParams = {
  "from": "Acme <onboarding@resend.dev>",
  "to": ["delivered@resend.dev"],
  "subject": "hello world",
  "html": "<strong>it works!</strong>",
}

email = resend.Emails.send(params)
print(email)`,
  php: `<?php
require __DIR__ . '/vendor/autoload.php';

$resend = Resend::client('re_xxxxxxxxx');

$resend->emails->send([
  'from' => 'Acme <onboarding@resend.dev>',
  'to' => ['delivered@resend.dev'],
  'subject' => 'hello world',
  'html' => '<strong>it works!</strong>',
]);`,
  cli: `resend emails send \\
  --from "Acme <onboarding@resend.dev>" \\
  --to "delivered@resend.dev" \\
  --subject "hello world" \\
  --html "<strong>it works!</strong>"`,
  go: `package main

import (
  "fmt"
  "github.com/resend/resend-go/v2"
)

func main() {
  client := resend.NewClient("re_xxxxxxxxx")

  params := &resend.SendEmailRequest{
    From:    "Acme <onboarding@resend.dev>",
    To:      []string{"delivered@resend.dev"},
    Subject: "hello world",
    Html:    "<strong>it works!</strong>",
  }

  sent, err := client.Emails.Send(params)
  if err != nil { panic(err) }
  fmt.Println(sent.Id)
}`,
  rust: `use resend_rs::types::CreateEmailBaseOptions;
use resend_rs::{Resend, Result};

#[tokio::main]
async fn main() -> Result<()> {
  let resend = Resend::new("re_xxxxxxxxx");

  let email = CreateEmailBaseOptions::new(
    "Acme <onboarding@resend.dev>",
    ["delivered@resend.dev"],
    "hello world",
  )
  .with_html("<strong>it works!</strong>");

  let _email = resend.emails.send(email).await?;
  Ok(())
}`,
  java: `import com.resend.*;
import com.resend.services.emails.model.*;

public class Main {
  public static void main(String[] args) throws ResendException {
    Resend resend = new Resend("re_xxxxxxxxx");

    CreateEmailOptions params = CreateEmailOptions.builder()
      .from("Acme <onboarding@resend.dev>")
      .to("delivered@resend.dev")
      .subject("hello world")
      .html("<strong>it works!</strong>")
      .build();

    CreateEmailResponse data = resend.emails().send(params);
    System.out.println(data.getId());
  }
}`,
  elixir: `Resend.Emails.send(%{
  from: "Acme <onboarding@resend.dev>",
  to: ["delivered@resend.dev"],
  subject: "hello world",
  html: "<strong>it works!</strong>"
})`,
  dotnet: `using Resend;

IResend resend = ResendClient.Create("re_xxxxxxxxx");

var message = new EmailMessage
{
    From = "Acme <onboarding@resend.dev>",
    To = "delivered@resend.dev",
    Subject = "hello world",
    HtmlBody = "<strong>it works!</strong>",
};

await resend.EmailSendAsync(message);`,
  rest: `curl -X POST 'https://api.resend.com/emails' \\
  -H 'Authorization: Bearer re_xxxxxxxxx' \\
  -H 'Content-Type: application/json' \\
  -d '{
    "from": "Acme <onboarding@resend.dev>",
    "to": ["delivered@resend.dev"],
    "subject": "hello world",
    "html": "<strong>it works!</strong>"
  }'`,
  smtp: `Host: smtp.resend.com
Port: 465 (SSL) or 587 (TLS)
Username: resend
Password: re_xxxxxxxxx`,
};

export const TEST_MODE_OPTIONS = [
  {
    id: 'delivered',
    label: 'Delivered · delivered@resend.dev',
    address: 'delivered@resend.dev',
    status: 'Delivered',
    variant: 'emerald',
    code: 'HTTP 200',
  },
  {
    id: 'bounced',
    label: 'Bounced · bounced@resend.dev',
    address: 'bounced@resend.dev',
    status: 'Bounced',
    variant: 'crimson',
    code: 'HTTP 200',
  },
  {
    id: 'complained',
    label: 'Complained · complained@resend.dev',
    address: 'complained@resend.dev',
    status: 'Complained',
    variant: 'amber',
    code: 'HTTP 200',
  },
];

export const INITIAL_TEST_LOGS = [
  {
    id: 're_49a8f102_91bc_4d7a',
    status: 'Delivered',
    variant: 'emerald',
    code: 'HTTP 200',
    to: 'delivered@resend.dev',
    time: '08:04:12',
  },
  {
    id: 're_82c10e44_2b90_4e11',
    status: 'Bounced',
    variant: 'crimson',
    code: 'HTTP 200',
    to: 'bounced@resend.dev',
    time: '08:03:49',
  },
  {
    id: 're_19fd03ab_77a1_4c09',
    status: 'Complained',
    variant: 'amber',
    code: 'HTTP 200',
    to: 'complained@resend.dev',
    time: '08:02:18',
  },
];

export const INITIAL_WEBHOOK_EVENTS = [
  {
    id: 1,
    event: 'Delivered',
    variant: 'emerald',
    time: 'Aug 24 14:12:08',
    to: 'sarah@acme.com',
    subject: 'Welcome to Acme',
    client: 'Gmail',
    os: 'macOS',
  },
  {
    id: 2,
    event: 'Opened',
    variant: 'sky',
    time: 'Aug 24 14:12:41',
    to: 'liam@figma.com',
    subject: 'Your API key is ready',
    client: 'Spark',
    os: 'macOS',
  },
  {
    id: 3,
    event: 'Clicked',
    variant: 'violet',
    time: 'Aug 24 14:13:05',
    to: 'noah@linear.app',
    subject: 'Weekly product digest',
    client: 'Outlook',
    os: 'Windows',
  },
  {
    id: 4,
    event: 'Bounced',
    variant: 'crimson',
    time: 'Aug 24 14:13:29',
    to: 'ava@yahoo.com',
    subject: '550 5.1.1 User Unknown',
    client: 'Yahoo Mail',
    os: 'Windows',
  },
  {
    id: 5,
    event: 'Complained',
    variant: 'amber',
    time: 'Aug 24 14:14:02',
    to: 'mark@proton.me',
    subject: 'Feedback loop report',
    client: 'ProtonMail',
    os: 'macOS',
  },
];

export const MCP_EMAILS = {
  sending: [
    {
      to: 'anna@acme.com',
      status: 'Delivered',
      variant: 'emerald',
      subject: 'Welcome to Acme — Getting Started',
      sent: 'just now',
    },
    {
      to: 'liam@figma.com',
      status: 'Opened',
      variant: 'sky',
      subject: 'Design system tokens v3.2',
      sent: '4 minutes ago',
    },
    {
      to: 'emma@gmail.com',
      status: 'Delivered',
      variant: 'emerald',
      subject: 'Your invoice #1048 is paid',
      sent: '12 minutes ago',
    },
    {
      to: 'noah@xerox.com',
      status: 'Clicked',
      variant: 'violet',
      subject: 'Q4 Security report ready',
      sent: '38 minutes ago',
    },
    {
      to: 'ava@yahoo.com',
      status: 'Bounced',
      variant: 'crimson',
      subject: 'Reset your password',
      sent: '1 hour ago',
    },
  ],
  receiving: [
    {
      to: 'support@acme.dev',
      status: 'Delivered',
      variant: 'emerald',
      subject: 'Re: Enterprise onboarding timeline',
      sent: '2 minutes ago',
    },
    {
      to: 'billing@acme.dev',
      status: 'Opened',
      variant: 'sky',
      subject: 'Updated VAT receipt request',
      sent: '19 minutes ago',
    },
    {
      to: 'hello@acme.dev',
      status: 'Delivered',
      variant: 'emerald',
      subject: 'Partnership inquiry from Vercel',
      sent: '45 minutes ago',
    },
    {
      to: 'security@acme.dev',
      status: 'Clicked',
      variant: 'violet',
      subject: 'DMARC aggregate report',
      sent: '2 hours ago',
    },
  ],
};

export const MCP_AGENTS = [
  'Claude Code',
  'Cursor',
  'Codex',
  'Grok',
  'Gemini',
];

export const BEYOND_CONTACTS = {
  all: [
    { email: 'elena@raycast.com', name: 'Elena Rostova', status: 'Subscribed', plan: 'Pro' },
    { email: 'marcus@supabase.io', name: 'Marcus Chen', status: 'Subscribed', plan: 'Team' },
    { email: 'sofia@vercel.com', name: 'Sofia Alvarez', status: 'Subscribed', plan: 'Enterprise' },
    { email: 'daniel@linear.app', name: 'Daniel Park', status: 'Subscribed', plan: 'Pro' },
  ],
  unsubscribed: [
    { email: 'alex.old@example.com', name: 'Alex Morgan', status: 'Unsubscribed', plan: 'Free' },
    { email: 'legacy@agency.co', name: 'Chris Taylor', status: 'Unsubscribed', plan: 'Pro' },
  ],
};

export const REACT_EMAIL_FILES = [
  {
    id: 'user-welcome.tsx',
    label: 'user-welcome.tsx',
    code: `import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Html,
  Preview,
  Section,
  Tailwind,
  Text,
} from '@react-email/components';

export const WelcomeEmail = ({ username = 'Steve' }) => (
  <Html>
    <Head />
    <Preview>Welcome to ACME, {username}!</Preview>
    <Tailwind>
      <Body className="bg-white font-sans">
        <Container className="mx-auto py-8 px-6">
          <Heading className="text-2xl font-bold">
            Welcome to ACME, user!
          </Heading>
          <Text className="text-sm leading-6">
            Hello {username}, thanks for joining Acme.
            Your workspace is ready to deploy.
          </Text>
          <Section className="mt-6">
            <Button
              href="https://acme.com/start"
              className="bg-[#00A3FF] text-white px-5 py-3 rounded-lg"
            >
              Get Started
            </Button>
          </Section>
        </Container>
      </Body>
    </Tailwind>
  </Html>
);`,
    preview: {
      brand: 'ACME',
      heading: 'Welcome to ACME, user!',
      greeting: 'Hello Steve,',
      body: 'Thanks for joining Acme. Everything in your developer workspace is provisioned and ready to ship.',
      cta: 'Get Started',
      footnote: 'Sent with ♥ via Resend & React Email',
    },
  },
  {
    id: 'reset-password.tsx',
    label: 'reset-password.tsx',
    code: `import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Html,
  Text,
} from '@react-email/components';

export const ResetPasswordEmail = ({ name = 'Steve' }) => (
  <Html>
    <Head />
    <Body style={{ fontFamily: 'Inter, sans-serif' }}>
      <Container style={{ padding: '32px 24px' }}>
        <Heading>Reset your Acme password</Heading>
        <Text>
          Hi {name}, someone recently requested a password
          change for your Acme account.
        </Text>
        <Button
          href="https://acme.com/reset"
          style={{ background: '#00A3FF', color: '#fff' }}
        >
          Reset Password
        </Button>
      </Container>
    </Body>
  </Html>
);`,
    preview: {
      brand: 'ACME SECURITY',
      heading: 'Reset your Acme password',
      greeting: 'Hi Steve,',
      body: 'Someone recently requested a password change for your Acme account. If this was you, set a new password below.',
      cta: 'Reset Password',
      footnote: 'This link expires in 15 minutes.',
    },
  },
  {
    id: 'user-invite.tsx',
    label: 'user-invite.tsx',
    code: `import {
  Body,
  Button,
  Container,
  Heading,
  Html,
  Text,
} from '@react-email/components';

export const InviteEmail = ({ team = 'Frontend Core' }) => (
  <Html>
    <Body>
      <Container>
        <Heading>Join {team} on Acme</Heading>
        <Text>
          Guillermo invited you to collaborate on the
          Frontend Core workspace.
        </Text>
        <Button href="https://acme.com/invite">
          Accept Invitation
        </Button>
      </Container>
    </Body>
  </Html>
);`,
    preview: {
      brand: 'ACME TEAMS',
      heading: 'Join Frontend Core on Acme',
      greeting: 'Hey there,',
      body: 'Guillermo invited you to collaborate on the Frontend Core workspace and review upcoming deployments.',
      cta: 'Accept Invitation',
      footnote: 'Invitation sent to steve@acme.com',
    },
  },
  {
    id: 'weekly-digest.tsx',
    label: 'weekly-digest.tsx',
    code: `import {
  Body,
  Button,
  Container,
  Heading,
  Html,
  Text,
} from '@react-email/components';

export const WeeklyDigest = () => (
  <Html>
    <Body>
      <Container>
        <Heading>Your Weekly Digest</Heading>
        <Text>
          99.94% deliverability across 142,800 emails
          sent this week — up 4.2% from last week.
        </Text>
        <Button href="https://acme.com/analytics">
          View Full Report
        </Button>
      </Container>
    </Body>
  </Html>
);`,
    preview: {
      brand: 'ACME ANALYTICS',
      heading: 'Your Weekly Digest',
      greeting: 'Weekly Summary:',
      body: '99.94% deliverability across 142,800 emails sent this week — up 4.2% compared to last week.',
      cta: 'View Full Report',
      footnote: 'Delivered every Monday at 09:00 UTC',
    },
  },
];

export const DELIVERABILITY_FEATURES = [
  {
    icon: 'shield',
    title: 'Proactive blocklist tracking',
    desc: 'Be the first to know if your domain is added to a DNSBL such as Spamhaus, with instant alerts.',
    terms: ['DNSBLs', 'Spamhaus'],
  },
  {
    icon: 'zap',
    title: 'Faster time to inbox',
    desc: 'Send emails from the region closest to your users to reduce latency and improve delivery speed.',
    terms: [],
  },
  {
    icon: 'badge',
    title: 'Build confidence with BIMI',
    desc: 'Showcase your verified brand logo next to your emails in supported inboxes with BIMI and VMC.',
    terms: ['BIMI', 'VMC'],
  },
  {
    icon: 'server',
    title: 'Managed dedicated IPs',
    desc: 'Fully managed dedicated IPs with automated warmup so your sending reputation stays spotless.',
    terms: [],
  },
  {
    icon: 'filter',
    title: 'Dynamic suppression list',
    desc: 'Automatically stop sending to hard bounces and unsubscribes to stay compliant with CAN-SPAM Act.',
    terms: ['CAN-SPAM Act'],
  },
  {
    icon: 'activity',
    title: 'IP and domain monitoring',
    desc: 'Continuously track sender score, bounce rates, and ISP feedback loops in real time.',
    terms: [],
  },
  {
    icon: 'check',
    title: 'Verify DNS records',
    desc: 'Automatic verification for DKIM and SPF records so mailbox providers authenticate every message.',
    terms: ['DKIM', 'SPF'],
  },
  {
    icon: 'layers',
    title: 'Battle-tested infrastructure',
    desc: 'Multi-region redundant queues engineered to deliver millions of transactional emails reliably.',
    terms: [],
  },
  {
    icon: 'lock',
    title: 'Prevent spoofing with DMARC',
    desc: 'Enforce strict DMARC policies and receive actionable reports to protect your brand.',
    terms: ['DMARC'],
  },
];

export const DASHBOARD_TABS = [
  {
    id: 'analytics',
    title: 'Intuitive analytics',
    desc: 'Unlock the metrics that matter most for deliverability, engagement, and domain reputation.',
  },
  {
    id: 'visibility',
    title: 'Full visibility',
    desc: 'Inspect every email payload, header, and webhook trace with millisecond precision.',
  },
  {
    id: 'authentication',
    title: 'Domain authentication',
    desc: 'Verify DKIM, SPF, and DMARC records automatically across all your sending domains.',
  },
];

export const TESTIMONIALS_MARQUEE = [
  {
    company: 'Infisical',
    quote:
      'Resend made our transactional email pipeline rock solid. Setup took under 10 minutes and deliverability jumped immediately.',
    author: 'Vlad Matsiiako',
    role: 'Co-founder at Infisical',
    initials: 'VM',
  },
  {
    company: 'Mintlify',
    quote:
      'We switched all product notifications and onboarding flows to Resend. The React Email integration is miles ahead of anything else.',
    author: 'Han Wang',
    role: 'Co-founder at Mintlify',
    initials: 'HW',
  },
  {
    company: 'MrBeast',
    quote:
      'When we send massive creator updates at scale, Resend handles the spike effortlessly without dropping a single message.',
    author: 'Tyler Rivera',
    role: 'Engineering Lead',
    initials: 'TR',
  },
  {
    company: 'Gumroad',
    quote:
      'Creator payouts and purchase receipts need 100% reliability. Resend gives us full observability over every single send.',
    author: 'Sahil Lavingia',
    role: 'Founder at Gumroad',
    initials: 'SL',
  },
  {
    company: 'Raycast',
    quote:
      'Our team cares deeply about craft. Resend feels like a tool built by engineers who actually obsess over developer experience.',
    author: 'Thomas Paul Mann',
    role: 'CEO at Raycast',
    initials: 'TP',
  },
  {
    company: 'Replit',
    quote:
      'Clean APIs, predictable webhooks, and instant test mode made migrating our authentication emails completely painless.',
    author: 'Amjad Masad',
    role: 'CEO at Replit',
    initials: 'AM',
  },
  {
    company: 'Tailwind',
    quote:
      'Building responsive HTML emails used to be miserable. React Email plus Resend turned it into a joy.',
    author: 'Adam Wathan',
    role: 'Creator of Tailwind CSS',
    initials: 'AW',
  },
  {
    company: 'Braintrust',
    quote:
      'The webhook traces and live logs help us debug notification workflows in seconds instead of digging through raw SMTP dumps.',
    author: 'Ankur Goyal',
    role: 'CEO at Braintrust',
    initials: 'AG',
  },
  {
    company: 'Turso',
    quote:
      'Integrating Resend with our edge functions took twenty lines of TypeScript and worked reliably on the very first deploy.',
    author: 'Glauber Costa',
    role: 'CEO at Turso',
    initials: 'GC',
  },
  {
    company: 'Inngest',
    quote:
      'Pairing durable event workflows with Resend webhooks is our favorite stack for reliable customer messaging.',
    author: 'Tony Holdstock-Brown',
    role: 'CEO at Inngest',
    initials: 'TH',
  },
];

export const FOOTER_COLUMNS = [
  {
    title: 'Features',
    links: [
      'Automations',
      'Audiences',
      'Broadcasts',
      'Inbound',
      'Inboxes',
      'Templates',
      'Webhooks',
      'Dedicated IPs',
    ],
  },
  {
    title: 'Resources',
    links: [
      'Changelog',
      'Pricing',
      'Enterprise',
      'Security',
      'SOC 2',
      'GDPR',
      'Brand',
    ],
  },
  {
    title: 'Company',
    links: [
      'About',
      'Blog',
      'Careers',
      'Clubs',
      'Customers',
      'Humans',
      'Philosophy',
    ],
  },
  {
    title: 'Help',
    links: [
      'Support',
      'Status',
      'Migrate',
      'Knowledge base',
      'Legal policies',
    ],
  },
  {
    title: 'Community',
    links: ['Events', 'Insiders', 'Open source', 'Wallpapers'],
  },
];
