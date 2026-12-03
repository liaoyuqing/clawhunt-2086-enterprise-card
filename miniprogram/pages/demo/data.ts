import { EnterpriseInput } from '../../components/enterprise-card/logic';

// Fictional enterprises for the demo page. No real personal or company data.
// No phone / email / wechat fields are included on purpose.
const DEMO_LOGO =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAIAAABt+uBvAAADK0lEQVR42u3Q6VpNcRQH4HUFnAZ1ikad5tM815VQoUKhQoUKSRQNVKK4Ac04JRpQkSlTMsbFsP577z6dta7g9zzvFby04959dnd0p2VkdOfImGtkzDU85hoedw2PB9yxTATcngi0DE0GDk0GDU0G3ZqyBA9OBQ9Os4HpXQMPWD8L6X8YctNx41Gopc8X2udz9/ncvT5374y7dyasZyasZ5Z1z4Z3z4Zff2zZfW3O1jW3p+sJ62QRnU8jrlrmI67MR1o6FiI7FqI6FqIuL1qi2xej25fYpaUY9iymjcW2PY+9aNt74YXt/HKcpXU5rnXF07riaVnxtKwSdpQdE4QdecfTvErYUXbi7SDsCDvxzS8JO8pO/DkOwo64w0HYUXYSOAg78k7C2VeEHWXHDsKOtMNB2FF2Es+sEXaUHSsIO+KOCcKOvJPYtEbYUXaSml4TdpQdE4QdeSep0QRhR9pJanxD2FF2kjkIO/JOcoMThB2/O3YQdqSd5Ia3hB1lJ+U0B2FH3HGCsCPsmCDsyDspp94RdpSdVDsIO8KOCcKOvJN68j1hR9nhIOwoO14Owo68463fDsKOvx1v/TphR9kxQdiRd7x164QdZSet7gNhR9kxQdiRd9JqTRB2pB0Owo6yk177kbCj7KSf4CDsiDt2EHakHQ7CjrKTcfwTYUfZcYKwI+yYIOzIOxnHPhN2lJ1MDsKOvJNZ4wRhx++OHYQdaSez5gthR9nJqt4Owo6/HScIO8JOVvUGYUfZyTq6QdhRdrLtIOwIOyYIO/JO9pGvhB1lh4Owo+zkcBB25J2cw5uEHWXHCsKOuGOCsCPv5FRtEnaUndyqb4QdZccEYUfeya00QdiRdjgIO8pOXuV3wo6yk1fhBGHH744dhB1pJ6/iB2FH2ck/xEHYEXecIOwIOyYIO/JO/sGfhB1lp8AEYUfcMUHYkXcKDvwi7Cg7HIQdZaeQg7Aj7xSWO0HY8btTWP6bsKPscBB2lJ2isu0g7PjbcYKwI+wUlW0RdpSdotItwo6yU2wHYUfYKS79Q9hRdor3cxB2xB0Owo6yU8JB2JF3Svb9JewoO/+D/gHt7pUQBcRUjQAAAABJRU5ErkJggg==';

export const DEMO_ENTERPRISES: EnterpriseInput[] = [
  {
    id: 'ent-1001',
    name: '北辰智造',
    short_name: '北辰智造',
    industry_tags: ['智能制造', '工业互联网', '供应链'],
    street_name: '望京东路',
    member_level: '钻石会员',
    resource_count: 12,
    verified: true,
  },
  {
    id: 'ent-1002',
    name: '澜图数据科技',
    short_name: '澜图数据',
    logo_url: DEMO_LOGO,
    industry_tags: ['数据服务', '人工智能', '云计算', '企业服务', '咨询'],
    street_name: '建国路',
    member_level: '黄金会员',
    resource_count: 7,
    verified: true,
  },
  {
    id: 'ent-1003',
    name: '合序物流',
    short_name: '合序物流',
    industry_tags: ['现代物流', '仓储配送'],
    street_name: '京通路',
    member_level: '白银会员',
    resource_count: 3,
    verified: false,
  },
  {
    id: 'ent-1004',
    name: '云栖生物医药',
    short_name: '云栖生物',
    industry_tags: ['生物医药', '医疗器械', '研发外包'],
    street_name: '科创五街',
    member_level: '钻石会员',
    resource_count: 21,
    verified: true,
  },
];
