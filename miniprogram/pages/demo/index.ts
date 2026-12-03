import { DEMO_ENTERPRISES } from './data';

Page({
  data: {
    size: 'normal' as 'normal' | 'compact',
    enterprises: DEMO_ENTERPRISES,
    tappedId: '',
  },

  onLoad(query: { size?: string }) {
    const size = query && query.size === 'compact' ? 'compact' : 'normal';
    this.setData({ size });
  },

  onCardTap(event: { detail: { id: string } }) {
    this.setData({ tappedId: event.detail.id });
  },
});
