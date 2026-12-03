import {
  AVATAR_PALETTE,
  buildViewModel,
  colorForId,
  hashString,
  initialOf,
  sliceTags,
} from '../miniprogram/components/enterprise-card/logic';

describe('hashString / colorForId', () => {
  test('same id always maps to the same palette colour', () => {
    const a = colorForId('ent-1001');
    const b = colorForId('ent-1001');
    expect(a).toBe(b);
    expect(AVATAR_PALETTE).toContain(a);
  });

  test('different ids can land on different colours', () => {
    const seen = new Set<string>();
    ['ent-1001', 'ent-1002', 'ent-1003', 'ent-1004', 'ent-1005', 'ent-1006'].forEach((id) => {
      seen.add(colorForId(id));
    });
    expect(seen.size).toBeGreaterThanOrEqual(2);
  });

  test('hashString is deterministic and non-negative', () => {
    expect(hashString('北辰智造')).toBe(hashString('北辰智造'));
    expect(hashString('北辰智造')).toBeGreaterThanOrEqual(0);
  });
});

describe('initialOf', () => {
  test('returns the first character of the short name', () => {
    expect(initialOf('北辰智造')).toBe('北');
  });

  test('falls back to ? for an empty name', () => {
    expect(initialOf('')).toBe('?');
    expect(initialOf('   ')).toBe('?');
  });
});

describe('sliceTags', () => {
  test('three tags produce no overflow counter', () => {
    expect(sliceTags(['a', 'b', 'c'])).toEqual({ tags: ['a', 'b', 'c'], overflow: 0 });
  });

  test('four tags keep three and report +1', () => {
    const r = sliceTags(['a', 'b', 'c', 'd']);
    expect(r.tags).toEqual(['a', 'b', 'c']);
    expect(r.overflow).toBe(1);
  });

  test('six tags keep three and report +3', () => {
    const r = sliceTags(['a', 'b', 'c', 'd', 'e', 'f']);
    expect(r.tags).toEqual(['a', 'b', 'c']);
    expect(r.overflow).toBe(3);
  });

  test('missing or empty tags produce empty list and zero overflow', () => {
    expect(sliceTags(undefined)).toEqual({ tags: [], overflow: 0 });
    expect(sliceTags([])).toEqual({ tags: [], overflow: 0 });
  });
});

describe('buildViewModel whitelist (AC2 core)', () => {
  test('only approved fields leave the builder; phone/email are dropped', () => {
    const vm = buildViewModel(
      {
        id: 'ent-9001',
        name: '北辰智造',
        short_name: '北辰智造',
        industry_tags: ['智能制造'],
        phone: '13800001111',
        mobile: '13800001111',
        email: 'secret@example.com',
        wechat: 'wechat-secret',
        contact: '张三',
      },
      'normal',
      true,
    );
    const keys = Object.keys(vm);
    expect(keys).not.toContain('phone');
    expect(keys).not.toContain('email');
    expect(keys).not.toContain('wechat');
    expect(keys).not.toContain('contact');
    const serialized = JSON.stringify(vm);
    expect(serialized).not.toContain('13800001111');
    expect(serialized).not.toContain('secret@example.com');
    expect(serialized).not.toContain('wechat-secret');
  });

  test('defaults size to normal and clickable to false', () => {
    const vm = buildViewModel({ id: 'x', name: '示例' }, undefined, undefined);
    expect(vm.size).toBe('normal');
    expect(vm.clickable).toBe(false);
  });

  test('empty / null enterprise is safe', () => {
    const vm = buildViewModel(null, 'compact', false);
    expect(vm.size).toBe('compact');
    expect(vm.clickable).toBe(false);
    expect(vm.tags).toEqual([]);
    expect(vm.overflow).toBe(0);
  });
});
