export type DateKey =
  | "2026-05-30"
  | "2026-05-29"
  | "2026-05-28"
  | "2026-05-27"
  | "2026-05-26"
  | "2026-05-25"
  | "2026-05-24";

export type ReportPeriod = "day" | "week" | "month";

export const dateOptions: Array<{
  key: DateKey;
  label: string;
  shortLabel: string;
  weekday: string;
}> = [
  { key: "2026-05-30", label: "今日", shortLabel: "5月30日", weekday: "周六" },
  { key: "2026-05-29", label: "昨日", shortLabel: "5月29日", weekday: "周五" },
  { key: "2026-05-28", label: "5月28日", shortLabel: "5月28日", weekday: "周四" },
  { key: "2026-05-27", label: "5月27日", shortLabel: "5月27日", weekday: "周三" },
  { key: "2026-05-26", label: "5月26日", shortLabel: "5月26日", weekday: "周二" },
  { key: "2026-05-25", label: "5月25日", shortLabel: "5月25日", weekday: "周一" },
  { key: "2026-05-24", label: "5月24日", shortLabel: "5月24日", weekday: "周日" },
];

export type StoreId = "nanshan" | "futian" | "baoan";

export const stores: Array<{
  id: StoreId;
  name: string;
  owner: string;
  location: string;
  status: string;
  openTime: string;
  factor: number;
}> = [
  {
    id: "nanshan",
    name: "云朵便利店",
    owner: "林老板",
    location: "深圳南山科技园店",
    status: "营业中",
    openTime: "08:00 - 23:00",
    factor: 1,
  },
  {
    id: "futian",
    name: "云朵便利店·福田店",
    owner: "林老板",
    location: "深圳福田中心店",
    status: "营业中",
    openTime: "07:30 - 22:30",
    factor: 0.82,
  },
  {
    id: "baoan",
    name: "云朵便利店·宝安店",
    owner: "林老板",
    location: "深圳宝安前海店",
    status: "休息中",
    openTime: "09:00 - 22:00",
    factor: 0.64,
  },
];

export const store = stores[0];

export const dashboardByDate: Record<
  DateKey,
  {
    title: string;
    revenue: string;
    revenueTrend: string;
    orders: number;
    returnCount: number;
    averageOrder: number;
    grossMargin: string;
    newMembers: number;
  }
> = {
  "2026-05-30": {
    title: "今日经营",
    revenue: "12,846.50",
    revenueTrend: "+12.4%",
    orders: 86,
    returnCount: 3,
    averageOrder: 149,
    grossMargin: "32.8%",
    newMembers: 18,
  },
  "2026-05-29": {
    title: "昨日经营",
    revenue: "11,426.20",
    revenueTrend: "-3.1%",
    orders: 79,
    returnCount: 4,
    averageOrder: 145,
    grossMargin: "31.6%",
    newMembers: 12,
  },
  "2026-05-28": {
    title: "5月28日经营",
    revenue: "13,208.80",
    revenueTrend: "+8.6%",
    orders: 91,
    returnCount: 2,
    averageOrder: 145,
    grossMargin: "33.1%",
    newMembers: 21,
  },
  "2026-05-27": {
    title: "5月27日经营",
    revenue: "10,982.40",
    revenueTrend: "-6.8%",
    orders: 72,
    returnCount: 5,
    averageOrder: 153,
    grossMargin: "30.9%",
    newMembers: 9,
  },
  "2026-05-26": {
    title: "5月26日经营",
    revenue: "12,104.10",
    revenueTrend: "+5.2%",
    orders: 83,
    returnCount: 3,
    averageOrder: 146,
    grossMargin: "32.2%",
    newMembers: 16,
  },
  "2026-05-25": {
    title: "5月25日经营",
    revenue: "9,876.60",
    revenueTrend: "-4.4%",
    orders: 68,
    returnCount: 4,
    averageOrder: 145,
    grossMargin: "29.8%",
    newMembers: 8,
  },
  "2026-05-24": {
    title: "5月24日经营",
    revenue: "14,620.30",
    revenueTrend: "+15.9%",
    orders: 96,
    returnCount: 2,
    averageOrder: 152,
    grossMargin: "34.0%",
    newMembers: 24,
  },
};

export const reminders = [
  { id: 1, title: "7 个商品库存偏低", meta: "建议今天补货", type: "inventory" },
  { id: 2, title: "2 笔退款待确认", meta: "超过 30 分钟未处理", type: "refund" },
] as const;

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

export type InventoryStatus = "low" | "expiring" | "out";

export const inventoryFilters: Array<{ key: InventoryStatus; label: string }> = [
  { key: "low", label: "低库存" },
  { key: "expiring", label: "临期" },
  { key: "out", label: "缺货" },
];

export const inventoryAlerts = [
  { name: "冷萃咖啡 330ml", stock: 8, safe: 30, tag: "低库存", status: "low" },
  { name: "全麦三明治", stock: 5, safe: 24, tag: "今日热销", status: "low" },
  { name: "鲜牛奶 950ml", stock: 12, safe: 36, tag: "临期关注", status: "expiring" },
  { name: "酸奶杯 180g", stock: 18, safe: 20, tag: "明日到期", status: "expiring" },
  { name: "抽纸 3 包装", stock: 0, safe: 28, tag: "已缺货", status: "out" },
  { name: "矿泉水 550ml", stock: 0, safe: 48, tag: "补货建议", status: "out" },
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
  records: ["今日购买冷萃咖啡", "本周到店 4 次", "近 30 天消费 ₱688.20"],
};

export const messages = [
  { title: "库存预警", desc: "冷萃咖啡库存低于安全线", time: "10 分钟前", category: "预警" },
  { title: "退款待审", desc: "订单 POS202605300086 申请部分退款", time: "26 分钟前", category: "审核" },
  { title: "日报已生成", desc: "昨日经营日报可查看", time: "09:05", category: "系统" },
  { title: "会员增长", desc: "今日新增会员 18 人", time: "08:42", category: "经营" },
];

export const messageFilters = ["全部", "预警", "审核"] as const;

const reportData = {
  day: {
    amount: "12,846.50",
    transactionCount: 86,
    avgTicket: 149,
    salesTrend: [1840, 2260, 1980, 2660, 2340, 3120, 2646.5],
    categories: [
      { name: "即饮咖啡", value: "28%" },
      { name: "鲜食便当", value: "23%" },
      { name: "日用百货", value: "18%" },
      { name: "乳品饮料", value: "12%" },
      { name: "休闲零食", value: "9%" },
      { name: "家庭清洁", value: "6%" },
    ],
  },
  week: {
    amount: "82,468.30",
    transactionCount: 548,
    avgTicket: 151,
    salesTrend: [9800, 11240, 10360, 12880, 11940, 14220, 12028.3],
    categories: [
      { name: "鲜食便当", value: "31%" },
      { name: "即饮咖啡", value: "26%" },
      { name: "乳品饮料", value: "17%" },
      { name: "日用百货", value: "11%" },
      { name: "休闲零食", value: "8%" },
      { name: "个人护理", value: "5%" },
    ],
  },
  month: {
    amount: "326,914.80",
    transactionCount: 2164,
    avgTicket: 151,
    salesTrend: [38200, 43600, 49200, 50800, 55600, 53200, 47314.8],
    categories: [
      { name: "日用百货", value: "25%" },
      { name: "即饮咖啡", value: "24%" },
      { name: "鲜食便当", value: "21%" },
      { name: "乳品饮料", value: "13%" },
      { name: "休闲零食", value: "10%" },
      { name: "家庭清洁", value: "7%" },
    ],
  },
};

export const reportsByDate: Record<DateKey, Record<ReportPeriod, typeof reportData.day>> =
  Object.fromEntries(
    dateOptions.map((date, dateIndex) => [
      date.key,
      {
        day: {
          amount: scaleAmount(reportData.day.amount, 1 - dateIndex * 0.035),
          transactionCount: Math.max(1, reportData.day.transactionCount - dateIndex * 5),
          avgTicket: reportData.day.avgTicket + (dateIndex % 3),
          salesTrend: reportData.day.salesTrend.map((amount, index) => scaleNumber(amount, 1 - dateIndex * 0.035 + (index % 2) * 0.015)),
          categories: reportData.day.categories,
        },
        week: {
          amount: scaleAmount(reportData.week.amount, 1 - dateIndex * 0.025),
          transactionCount: Math.max(1, reportData.week.transactionCount - dateIndex * 18),
          avgTicket: reportData.week.avgTicket + (dateIndex % 2),
          salesTrend: reportData.week.salesTrend.map((amount, index) => scaleNumber(amount, 1 - dateIndex * 0.025 + (index % 3) * 0.01)),
          categories: reportData.week.categories,
        },
        month: {
          amount: scaleAmount(reportData.month.amount, 1 - dateIndex * 0.015),
          transactionCount: Math.max(1, reportData.month.transactionCount - dateIndex * 42),
          avgTicket: reportData.month.avgTicket + (dateIndex % 4),
          salesTrend: reportData.month.salesTrend.map((amount, index) => scaleNumber(amount, 1 - dateIndex * 0.015 + (index % 2) * 0.008)),
          categories: reportData.month.categories,
        },
      },
    ]),
  ) as Record<DateKey, Record<ReportPeriod, typeof reportData.day>>;

export const reportPeriods: Array<{ key: ReportPeriod; label: string }> = [
  { key: "day", label: "日" },
  { key: "week", label: "周" },
  { key: "month", label: "月" },
];

function scaleAmount(amount: string, factor: number) {
  const numeric = Number(amount.replace(/,/g, ""));
  return new Intl.NumberFormat("zh-CN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(numeric * factor);
}

function scaleNumber(value: number, factor: number) {
  return Number((value * factor).toFixed(2));
}
