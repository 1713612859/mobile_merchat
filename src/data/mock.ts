export const store = {
  name: "云朵便利店",
  owner: "林老板",
  location: "深圳南山科技园店",
  status: "营业中",
  openTime: "08:00 - 23:00",
};

export const metrics = {
  revenue: "12,846.50",
  revenueTrend: "+12.4%",
  orders: 86,
  averageOrder: 149,
  grossMargin: "32.8%",
  newMembers: 18,
};

export const reminders = [
  { id: 1, title: "7 个商品库存偏低", meta: "建议今天补货", type: "inventory" },
  { id: 2, title: "2 笔退款待确认", meta: "超过 30 分钟未处理", type: "refund" },
];

export const workbenchItems = [
  { title: "查单退款", desc: "订单 / 小票 / 退款", target: "order" },
  { title: "商品价格", desc: "搜索 / 改价 / 上下架", target: "products" },
  { title: "库存管理", desc: "预警 / 入库 / 盘点", target: "inventory" },
  { title: "会员营销", desc: "会员 / 积分 / 偏好", target: "member" },
] as const;

export const order = {
  no: "POS202605300086",
  time: "今日 14:26",
  cashier: "小陈",
  payment: "微信支付",
  total: "186.40",
  status: "已完成",
  items: [
    { name: "冷萃咖啡 330ml", qty: 2, price: "29.80" },
    { name: "全麦三明治", qty: 3, price: "36.00" },
    { name: "进口香蕉 1kg", qty: 1, price: "18.80" },
  ],
};

export const inventoryAlerts = [
  { name: "冷萃咖啡 330ml", stock: 8, safe: 30, tag: "低库存" },
  { name: "全麦三明治", stock: 5, safe: 24, tag: "今日热销" },
  { name: "鲜牛奶 950ml", stock: 12, safe: 36, tag: "临期关注" },
  { name: "抽纸 3 包装", stock: 9, safe: 28, tag: "补货建议" },
];

export const products = [
  { name: "冷萃咖啡 330ml", price: "14.90", stock: 8, status: "在售" },
  { name: "全麦三明治", price: "12.00", stock: 5, status: "在售" },
  { name: "鲜牛奶 950ml", price: "18.80", stock: 12, status: "在售" },
  { name: "抽纸 3 包装", price: "19.90", stock: 9, status: "在售" },
];

export const member = {
  name: "周女士",
  level: "金卡会员",
  phone: "138****4826",
  points: 2860,
  spend: "4,928.60",
  tags: ["咖啡高频", "午餐时段", "优惠敏感"],
  records: ["今日购买冷萃咖啡", "本周到店 4 次", "近 30 天消费 ¥688.20"],
};

export const messages = [
  { title: "库存预警", desc: "冷萃咖啡库存低于安全线", time: "10 分钟前", category: "预警" },
  { title: "退款待审", desc: "订单 POS202605300086 申请部分退款", time: "26 分钟前", category: "审核" },
  { title: "日报已生成", desc: "昨日经营日报可查看", time: "09:05", category: "系统" },
  { title: "会员增长", desc: "今日新增会员 18 人", time: "08:42", category: "经营" },
];

export const report = {
  periods: ["日", "周", "月"],
  bars: [46, 62, 54, 78, 66, 88, 74],
  categories: [
    { name: "即饮咖啡", value: "28%" },
    { name: "鲜食便当", value: "23%" },
    { name: "日用百货", value: "18%" },
  ],
};
