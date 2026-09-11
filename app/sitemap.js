export const dynamic = "force-static";

import { SITE } from "@/content/site";

export default function sitemap() {
  return [
    {
      url: `${SITE.url}/`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1
    }
  ];
}
