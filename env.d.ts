/* The one Worker binding this app touches at runtime.

   Hand-written rather than generated: `npx wrangler types` emits the whole
   Workers runtime (about 550 KB) and its globals collide with the DOM lib this
   Next app is typed against. The shape below is copied from the `send()`
   builder overload of the real `SendEmail` interface, narrowed to the fields
   /api/contact actually passes. If Cloudflare changes that signature,
   regenerate and diff rather than guessing. */

interface ContactMailer {
  send(message: {
    from: string | { email: string; name?: string };
    to: string | string[];
    subject: string;
    replyTo?: string;
    text?: string;
    html?: string;
  }): Promise<{ messageId: string }>;
}

declare global {
  interface CloudflareEnv {
    /* Optional on purpose: the binding exists on the deployed Worker and under
       `npm run preview:cf`, and is absent in plain `next dev` unless
       initOpenNextCloudflareForDev has wired the platform proxy. */
    EMAIL?: ContactMailer;
  }
}

export {};
