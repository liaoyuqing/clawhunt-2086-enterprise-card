import { buildViewModel, CardSize, EnterpriseInput } from './logic';

Component({
  properties: {
    enterprise: {
      type: Object,
      value: {},
    },
    size: {
      type: String,
      value: 'normal',
    },
    clickable: {
      type: Boolean,
      value: false,
    },
  },

  data: {
    vm: buildViewModel({}, 'normal', false),
  },

  observers: {
    'enterprise, size, clickable': function (enterprise: EnterpriseInput, size: CardSize, clickable: boolean) {
      this.setData({
        vm: buildViewModel(enterprise, size, clickable),
      });
    },
  },

  // clickable 默认 false：遵循小程序 Boolean 属性平台默认值；仅显式传 true 时才触发 tap。
  methods: {
    onCardTap(): void {
      const vm = this.data.vm;
      if (!vm || vm.clickable === false) {
        return;
      }
      // 事件名按需求固定为 tap；显式声明 bubbles 冒泡、composed=false（不跨组件边界穿透）。
      this.triggerEvent('tap', { id: vm.id }, { bubbles: true, composed: false });
    },
  },
});
