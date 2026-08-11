import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
import { withContentCollections } from "@content-collections/next";
import type { NextConfig } from "next";

/* Gives `next dev` the Worker bindings from wrangler.jsonc, so
   getCloudflareContext() resolves in dev instead of throwing. Without it the
   contact form throws rather than returning its friendly 503. */
initOpenNextCloudflareForDev();

const nextConfig: NextConfig = {};

export default withContentCollections(nextConfig);
