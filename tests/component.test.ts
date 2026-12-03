import * as path from 'path';
import { readFileSync } from 'fs';
import { colorForId } from '../miniprogram/components/enterprise-card/logic';

// eslint-disable-next-line @typescript-eslint/no-var-requires
const simulate = require('miniprogram-simulate');

const COMPONENT_PATH = path.resolve(__dirname, '../miniprogram/components/enterprise-card/index');
const COMPONENT_ID = simulate.load(COMPONENT_PATH);
const WXML_PATH = path.resolve(__dirname, '../miniprogram/components/enterprise-card/index.wxml');

function mount() {
  const comp = simulate.render(COMPONENT_ID);
  const parent = document.createElement('parent-wrapper');
  comp.attach(parent);
  return comp;
}

function tap(root: any) {
  root.dispatchEvent('touchstart', { touches: [{ x: 1, y: 1 }], changedTouches: [{ x: 1, y: 1 }] });
  root.dispatchEvent('touchend', { touches: [], changedTouches: [{ x: 1, y: 1 }] });
}

function settle() {
  return new Promise((resolve) => setTimeout(resolve, 30));
}

function countTags(comp: any) {
  return comp.querySelectorAll('.ecard__tag').length;
}

describe('enterprise-card render', () => {
  test('no logo renders a colour block with the first character (AC1)', () => {
    const comp = mount();
    comp.setData({ enterprise: { id: 'ent-1001', name: '北辰智造' } });
    const html = comp.dom.innerHTML;
    expect(comp.querySelector('.ecard__avatar-block')).toBeTruthy();
    expect(comp.querySelector('.ecard__avatar-text').dom.textContent).toBe('北');
    expect(comp.querySelector('.ecard__logo')).toBeFalsy();
    expect(html).toContain(colorForId('ent-1001'));
  });

  test('with logo renders an image element with aspectFill/lazy-load template (AC1)', () => {
    const comp = mount();
    comp.setData({ enterprise: { id: 'ent-1002', name: '澜图数据', logo_url: 'https://img.example.com/logo.png' } });
    const img = comp.querySelector('.ecard__logo');
    expect(img).toBeTruthy();
    expect(img.dom.tagName.toLowerCase()).toBe('wx-image');
    expect(comp.querySelector('.ecard__avatar-block')).toBeFalsy();
    const wxml = readFileSync(WXML_PATH, 'utf8');
    expect(wxml).toContain('mode="aspectFill"');
    expect(wxml).toContain('lazy-load="{{true}}"');
  });

  test('three tags show no overflow counter (AC1)', () => {
    const comp = mount();
    comp.setData({ enterprise: { id: 'a', name: '甲', industry_tags: ['x', 'y', 'z'] } });
    expect(comp.querySelector('.ecard__tag-more')).toBeFalsy();
    expect(countTags(comp)).toBe(3);
  });

  test('four tags show +1 (AC1)', () => {
    const comp = mount();
    comp.setData({ enterprise: { id: 'b', name: '乙', industry_tags: ['x', 'y', 'z', 'w'] } });
    expect(countTags(comp)).toBe(3);
    expect(comp.querySelector('.ecard__tag-more').dom.textContent).toBe('+1');
  });

  test('six tags show +3 (AC1)', () => {
    const comp = mount();
    comp.setData({ enterprise: { id: 'c', name: '丙', industry_tags: ['1', '2', '3', '4', '5', '6'] } });
    expect(countTags(comp)).toBe(3);
    expect(comp.querySelector('.ecard__tag-more').dom.textContent).toBe('+3');
  });

  test('clickable=true fires tap exactly once with the id (AC1)', async () => {
    const comp = mount();
    comp.setData({ enterprise: { id: 'ent-1001', name: '北辰智造' }, clickable: true });
    const root = comp.querySelector('.ecard');
    const calls: any[] = [];
    const orig = comp.instance.triggerEvent.bind(comp.instance);
    comp.instance.triggerEvent = (name: string, detail: any, ...rest: any[]) => {
      calls.push({ name, detail });
      return orig(name, detail, ...rest);
    };
    tap(root);
    await settle();
    expect(calls.length).toBe(1);
    expect(calls[0].name).toBe('tap');
    expect(calls[0].detail.id).toBe('ent-1001');
  });

  test('clickable=false never fires tap (AC1)', async () => {
    const comp = mount();
    comp.setData({ enterprise: { id: 'ent-1001', name: '北辰智造' }, clickable: false });
    const root = comp.querySelector('.ecard');
    const calls: any[] = [];
    const orig = comp.instance.triggerEvent.bind(comp.instance);
    comp.instance.triggerEvent = (name: string, detail: any, ...rest: any[]) => {
      calls.push({ name, detail });
      return orig(name, detail, ...rest);
    };
    tap(root);
    await settle();
    expect(calls.length).toBe(0);
  });

  test('omitted clickable does not fire tap (property default is false) (AC1)', async () => {
    const comp = mount();
    // Do not pass clickable at all: the declared property default (false) must apply.
    comp.setData({ enterprise: { id: 'ent-1001', name: '北辰智造' } });
    const root = comp.querySelector('.ecard');
    const calls: any[] = [];
    const orig = comp.instance.triggerEvent.bind(comp.instance);
    comp.instance.triggerEvent = (name: string, detail: any, ...rest: any[]) => {
      calls.push({ name, detail });
      return orig(name, detail, ...rest);
    };
    tap(root);
    await settle();
    expect(calls.length).toBe(0);
  });

  test('normal and compact render different size class names (AC1)', () => {
    const comp = mount();
    comp.setData({ enterprise: { id: 'ent-1001', name: '北辰智造' }, size: 'normal' });
    expect(comp.querySelector('.ecard').dom.className).toContain('ecard--normal');
    comp.setData({ size: 'compact' });
    expect(comp.querySelector('.ecard').dom.className).toContain('ecard--compact');
  });

  test('same id renders the same avatar colour twice (AC1)', () => {
    const compA = mount();
    compA.setData({ enterprise: { id: 'ent-1004', name: '云栖生物' } });
    const colorA = compA.querySelector('.ecard__avatar-block').dom.style.backgroundColor;
    const compB = mount();
    compB.setData({ enterprise: { id: 'ent-1004', name: '云栖生物' } });
    const colorB = compB.querySelector('.ecard__avatar-block').dom.style.backgroundColor;
    expect(colorA).toBe(colorB);
    expect(colorA.length).toBeGreaterThan(0);
  });

  test('phone and email are never rendered in text or attributes (AC2)', () => {
    const comp = mount();
    comp.setData({
      enterprise: {
        id: 'ent-7001',
        name: '合序物流',
        short_name: '合序物流',
        industry_tags: ['现代物流'],
        phone: '13800001111',
        email: 'secret@example.com',
      },
      size: 'normal',
      clickable: true,
    });
    const html = comp.dom.innerHTML;
    expect(html).toContain('合序物流');
    expect(html).not.toContain('13800001111');
    expect(html).not.toContain('secret@example.com');
    const attrs = Array.from(comp.dom.querySelectorAll('*'))
      .map((el: any) => Array.from(el.attributes).map((a: any) => a.value).join(' '))
      .join(' ');
    expect(attrs).not.toContain('13800001111');
    expect(attrs).not.toContain('secret@example.com');
  });

  test('tap event declares explicit options (bubbles/composed) (AC1)', async () => {
    const comp = mount();
    comp.setData({ enterprise: { id: 'ent-1001', name: '北辰智造' }, clickable: true });
    const root = comp.querySelector('.ecard');
    const calls: any[] = [];
    const orig = comp.instance.triggerEvent.bind(comp.instance);
    comp.instance.triggerEvent = (name: string, detail: any, options: any, ...rest: any[]) => {
      calls.push({ name, detail, options });
      return orig(name, detail, options, ...rest);
    };
    tap(root);
    await settle();
    expect(calls.length).toBe(1);
    expect(calls[0].name).toBe('tap');
    expect(calls[0].detail.id).toBe('ent-1001');
    // third argument must be an explicit options object declaring bubbling but not cross-boundary composition
    expect(calls[0].options).toEqual({ bubbles: true, composed: false });
  });

  test('long short_name is ellipsis-clipped by wxss but full text stays in the node', () => {
    const comp = mount();
    comp.setData({ enterprise: { id: 'ent-long', name: '超长企业名称用于验证单行省略效果', short_name: '超长企业名称用于验证单行省略效果' } });
    const nameEl = comp.querySelector('.ecard__name');
    expect(nameEl).toBeTruthy();
    expect(nameEl.dom.textContent).toContain('超长企业名称');
  });
});
