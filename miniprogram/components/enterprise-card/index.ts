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
      value: true,
    },
  },

  data: {
    vm: buildViewModel({}, 'normal', true),
  },

  observers: {
    'enterprise, size, clickable': function (enterprise: EnterpriseInput, size: CardSize, clickable: boolean) {
      this.setData({
        vm: buildViewModel(enterprise, size, clickable),
      });
    },
  },

  methods: {
    onCardTap(): void {
      const vm = this.data.vm;
      if (!vm || vm.clickable === false) {
        return;
      }
      this.triggerEvent('tap', { id: vm.id });
    },
  },
});
