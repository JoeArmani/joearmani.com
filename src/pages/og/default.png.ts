import type { APIRoute } from 'astro';
import { generateOgImage } from '../../utils/og-image';

export const GET: APIRoute = async () => {
  const png = await generateOgImage({
    title: 'Building production software, live products, and applied AI.',
    subtitle: 'Software engineer at NCI, M.S. in AI/ML, shipping live web products and multi-agent workflows.',
  });

  return new Response(new Uint8Array(png), {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
};
