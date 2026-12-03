// Pure helpers for the enterprise-card component.
// Everything here is framework-free so it can be unit tested without wx APIs.

export type CardSize = 'normal' | 'compact';

export interface EnterpriseInput {
  id?: string;
  name?: string;
  short_name?: string;
  logo_url?: string;
  industry_tags?: string[];
  street_name?: string;
  member_level?: string;
  resource_count?: number;
  verified?: boolean;
  [extra: string]: unknown; // phone / email / wechat ... may leak in from upstream
}

export interface CardViewModel {
  id: string;
  size: CardSize;
  clickable: boolean;
  shortName: string;
  initial: string;
  hasLogo: boolean;
  logoUrl: string;
  avatarColor: string;
  tags: string[];
  overflow: number;
  streetName: string;
  memberLevel: string;
  resourceCount: number;
  verified: boolean;
}

// Six fixed avatar colours for the generated colour block.
export const AVATAR_PALETTE: string[] = [
  '#3B6FE0', // blue
  '#16A34A', // green
  '#EA8C1B', // amber
  '#DC2F5A', // rose
  '#7C4DFF', // violet
  '#0E9AA7', // teal
];

// Deterministic 32-bit FNV-1a style hash. Same id -> same bucket, always.
export function hashString(input: string): number {
  let hash = 0x811c9dc5;
  const text = input || '';
  for (let i = 0; i < text.length; i += 1) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193) >>> 0;
  }
  return hash >>> 0;
}

// Map an enterprise id to one of the six palette colours (stable by id).
export function colorForId(id: string): string {
  const index = hashString(id) % AVATAR_PALETTE.length;
  return AVATAR_PALETTE[index];
}

// First visible character used inside the colour block avatar.
export function initialOf(name: string): string {
  const trimmed = (name || '').trim();
  return trimmed.length > 0 ? Array.from(trimmed)[0] : '?';
}

// Keep at most three industry tags; the remainder becomes a "+N" counter.
export function sliceTags(tags: string[] | undefined): { tags: string[]; overflow: number } {
  const list = Array.isArray(tags) ? tags.filter((t) => typeof t === 'string' && t.length > 0) : [];
  return { tags: list.slice(0, 3), overflow: Math.max(0, list.length - 3) };
}

// WHITELIST COPY. Only the approved fields below ever leave this function,
// so phone / mobile / email / wechat / contact from upstream can never reach the view.
export function buildViewModel(
  enterprise: EnterpriseInput | null | undefined,
  size: CardSize | undefined,
  clickable: boolean | undefined,
): CardViewModel {
  const e = enterprise && typeof enterprise === 'object' ? enterprise : {};
  const id = typeof e.id === 'string' ? e.id : '';
  const shortName = typeof e.short_name === 'string' && e.short_name.length > 0
    ? e.short_name
    : (typeof e.name === 'string' ? e.name : '');
  const logoUrl = typeof e.logo_url === 'string' ? e.logo_url : '';
  const { tags, overflow } = sliceTags(e.industry_tags);
  return {
    id,
    size: size === 'compact' ? 'compact' : 'normal',
    clickable: clickable !== false,
    shortName,
    initial: initialOf(shortName || (typeof e.name === 'string' ? e.name : '')),
    hasLogo: logoUrl.length > 0,
    logoUrl,
    avatarColor: colorForId(id),
    tags,
    overflow,
    streetName: typeof e.street_name === 'string' ? e.street_name : '',
    memberLevel: typeof e.member_level === 'string' ? e.member_level : '',
    resourceCount: typeof e.resource_count === 'number' && isFinite(e.resource_count) ? e.resource_count : 0,
    verified: e.verified === true,
  };
}
