// WordPress API configuration
export const WP_CONFIG = {
  apiBase: 'https://strah.fun/wp-json/wp/v2',
  
  // Key page slugs - can be updated as needed
  pages: {
    home: 'glavnaya-stranicza', // or find by title
    success: 'uspeh',
    shop: 'shop',
    info: 'info',
    cart: 'cart',
    checkout: 'checkout',
  },
  
  // Course page slugs
  courses: [
    'online-kurs-eu',
    'hypnotic-orgasm-class',
  ],
};

export interface WPPage {
  id: number;
  slug: string;
  title: {
    rendered: string;
  };
  content: {
    rendered: string;
  };
  excerpt: {
    rendered: string;
  };
}

export async function fetchPages(): Promise<WPPage[]> {
  try {
    const response = await fetch(`${WP_CONFIG.apiBase}/pages?per_page=50`);
    if (!response.ok) throw new Error('Failed to fetch pages');
    return await response.json();
  } catch (error) {
    console.error('Error fetching WordPress pages:', error);
    return [];
  }
}

export function findPageBySlug(pages: WPPage[], slug: string): WPPage | undefined {
  return pages.find(page => page.slug === slug);
}

export function findHomePage(pages: WPPage[]): WPPage | undefined {
  // Try to find by common home page patterns
  return pages.find(page => 
    page.slug === 'glavnaya-stranicza' || 
    page.slug === 'home' ||
    page.title.rendered.toLowerCase().includes('главная')
  );
}

export function stripHtmlTags(html: string): string {
  return html.replace(/<[^>]*>/g, '').trim();
}

export function parseHtmlContent(html: string): string[] {
  // Split content by paragraphs and clean up
  const div = document.createElement('div');
  div.innerHTML = html;
  
  const paragraphs: string[] = [];
  div.querySelectorAll('p, li, h2, h3, h4').forEach(el => {
    const text = el.textContent?.trim();
    if (text) paragraphs.push(text);
  });
  
  return paragraphs;
}
