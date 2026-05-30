import {
  Bell,
  BriefcaseBusiness,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  CircleUserRound,
  ClipboardList,
  Home,
  LineChart,
  Package,
  ScanLine,
  Search,
  Settings,
  ShoppingBag,
  Store,
  StoreIcon,
  UsersRound,
  X,
} from "lucide-react";
import { useState, type ReactNode } from "react";
import ppposLogo from "./assets/pppos-logo.svg";
import {
  dashboardByDate,
  dateOptions,
  inventoryAlerts,
  inventoryFilters,
  member,
  messageFilters,
  messages,
  order,
  products,
  reminders,
  reportPeriods,
  reportsByDate,
  store,
  stores,
  workbenchItems,
  type DateKey,
  type InventoryStatus,
  type ReportPeriod,
  type StoreId,
} from "./data/mock";

type Screen =
  | "login"
  | "dashboard"
  | "workbench"
  | "order"
  | "inventory"
  | "products"
  | "member"
  | "messages"
  | "reports"
  | "profile";

type Navigate = (screen: Screen) => void;
type Notice = (message: string) => void;
type MessageFilter = (typeof messageFilters)[number];

const mainScreens: Screen[] = ["dashboard", "workbench", "messages", "profile"];

const iconMap = {
  order: ClipboardList,
  products: ShoppingBag,
  inventory: Package,
  member: UsersRound,
};

function App() {
  const [screen, setScreen] = useScreen();
  const [selectedDate, setSelectedDate] = useState<DateKey>("2026-05-30");
  const [selectedStoreId, setSelectedStoreId] = useState<StoreId>("nanshan");
  const [reportPeriod, setReportPeriod] = useState<ReportPeriod>("day");
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);
  const [isStorePickerOpen, setIsStorePickerOpen] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const showNav = screen !== "login";
  const selectedDateMeta = dateOptions.find((option) => option.key === selectedDate) ?? dateOptions[0];
  const selectedStore = stores.find((item) => item.id === selectedStoreId) ?? stores[0];
  const showNotice: Notice = (message) => {
    setNotice(message);
    window.setTimeout(() => setNotice(null), 1800);
  };

  return (
    <main className="page">
      <section className="phone-shell" aria-label="POS 商家端移动后台原型">
        <StatusBar status={selectedStore.status} />
        <div className={showNav ? "screen with-nav" : "screen"}>
          {screen === "login" && <LoginScreen onNavigate={setScreen} />}
          {screen === "dashboard" && (
            <DashboardScreen
              onNavigate={setScreen}
              selectedDate={selectedDate}
              selectedDateLabel={selectedDateMeta.label}
              store={selectedStore}
              onOpenDatePicker={() => setIsDatePickerOpen(true)}
              onOpenStorePicker={() => setIsStorePickerOpen(true)}
            />
          )}
          {screen === "workbench" && (
            <WorkbenchScreen
              onNavigate={setScreen}
              store={selectedStore}
              onOpenStorePicker={() => setIsStorePickerOpen(true)}
            />
          )}
          {screen === "order" && <OrderDetailScreen onNavigate={setScreen} />}
          {screen === "inventory" && <InventoryAlertScreen onNavigate={setScreen} onNotice={showNotice} />}
          {screen === "products" && <ProductManagementScreen onNavigate={setScreen} onNotice={showNotice} />}
          {screen === "member" && <MemberDetailScreen onNavigate={setScreen} />}
          {screen === "messages" && <MessageCenterScreen onNavigate={setScreen} />}
          {screen === "reports" && (
            <ReportsScreen
              onNavigate={setScreen}
              selectedDate={selectedDate}
              selectedDateLabel={selectedDateMeta.label}
              store={selectedStore}
              storeFactor={selectedStore.factor}
              reportPeriod={reportPeriod}
              onReportPeriodChange={setReportPeriod}
              onOpenDatePicker={() => setIsDatePickerOpen(true)}
              onOpenStorePicker={() => setIsStorePickerOpen(true)}
            />
          )}
          {screen === "profile" && (
            <ProfileScreen
              onNavigate={setScreen}
              onNotice={showNotice}
              store={selectedStore}
              onOpenStorePicker={() => setIsStorePickerOpen(true)}
            />
          )}
        </div>
        {showNav && <BottomNav active={screen} onNavigate={setScreen} />}
        {isDatePickerOpen && (
          <DatePickerSheet
            selectedDate={selectedDate}
            onSelectDate={(date) => {
              setSelectedDate(date);
              setIsDatePickerOpen(false);
            }}
            onClose={() => setIsDatePickerOpen(false)}
          />
        )}
        {isStorePickerOpen && (
          <StorePickerSheet
            selectedStoreId={selectedStoreId}
            onSelectStore={(storeId) => {
              setSelectedStoreId(storeId);
              setIsStorePickerOpen(false);
            }}
            onClose={() => setIsStorePickerOpen(false)}
          />
        )}
        {notice && <NoticeToast message={notice} />}
      </section>
    </main>
  );
}

function useScreen(): [Screen, Navigate] {
  const [screen, setScreen] = useState<Screen>("login");
  return [screen, setScreen];
}

function StatusBar({ status }: { status: string }) {
  return (
    <div className="status-bar">
      <span>9:41</span>
      <span>{status}</span>
    </div>
  );
}

function LoginScreen({ onNavigate }: { onNavigate: Navigate }) {
  const [loginMethod, setLoginMethod] = useState<"mobile" | "account">("mobile");
  const isAccountLogin = loginMethod === "account";

  return (
    <div className="login-screen">
      <div className="brand-mark">
        <img src={ppposLogo} alt="PPPOS" />
      </div>
      <h1>PPPOS 商家端</h1>
      <p>移动查看经营状态，快速处理门店事务。</p>
      <div className="login-card">
        <div className={isAccountLogin ? "login-method-tabs account-active" : "login-method-tabs"} role="tablist" aria-label="登录方式">
          <span className="login-method-slider" aria-hidden="true" />
          <button
            className={loginMethod === "mobile" ? "active" : ""}
            type="button"
            role="tab"
            aria-selected={loginMethod === "mobile"}
            onClick={() => setLoginMethod("mobile")}
          >
            手机号登录
          </button>
          <button
            className={isAccountLogin ? "active" : ""}
            type="button"
            role="tab"
            aria-selected={isAccountLogin}
            onClick={() => setLoginMethod("account")}
          >
            用户名登录
          </button>
        </div>
        <label>
          {isAccountLogin ? "用户名" : "手机号"}
          <input value={isAccountLogin ? "pppos_admin" : "138 0000 4826"} readOnly />
        </label>
        <label>
          {isAccountLogin ? "密码" : "验证码"}
          <input type={isAccountLogin ? "password" : "text"} value={isAccountLogin ? "Pass@2026" : "862940"} readOnly />
        </label>
        <button className="primary-button" type="button" onClick={() => onNavigate("dashboard")}>
          Login
        </button>
      </div>
    </div>
  );
}

function DashboardScreen({
  onNavigate,
  selectedDate,
  selectedDateLabel,
  store,
  onOpenDatePicker,
  onOpenStorePicker,
}: {
  onNavigate: Navigate;
  selectedDate: DateKey;
  selectedDateLabel: string;
  store: (typeof stores)[number];
  onOpenDatePicker: () => void;
  onOpenStorePicker: () => void;
}) {
  const metrics = scaleDashboardMetrics(dashboardByDate[selectedDate], store.factor);

  return (
    <section>
      <Header
        title={metrics.title}
        subtitle={store.name}
        right={
          <button className="date-trigger" type="button" onClick={onOpenDatePicker} data-testid="dashboard-date-trigger">
            <CalendarDays size={14} />
            {selectedDateLabel}
          </button>
        }
      />
      <button className="store-switch-card" type="button" onClick={onOpenStorePicker} data-testid="store-trigger-dashboard">
        <StoreIcon size={18} />
        <div>
          <strong>{store.name}</strong>
          <span>{store.location}</span>
        </div>
        <ChevronRight size={18} />
      </button>
      <div className="hero-card" data-testid="dashboard-revenue">
        <span>{selectedDateLabel}实收</span>
        <strong>₱{metrics.revenue}</strong>
        <p>较前一日 {formatSignedPercent(metrics.revenueTrend)}</p>
      </div>

      <div className="metric-grid dashboard-metric-grid">
        <Metric label="订单" value={formatDecimal(metrics.orders)} />
        <Metric label="退货数" value={formatDecimal(metrics.returnCount)} />
        <Metric label="客单价" value={`₱${formatDecimal(metrics.averageOrder)}`} />
      </div>

      <section className="panel">
        <div className="section-title">
          <h2>经营提醒</h2>
          <button type="button" onClick={() => onNavigate("messages")}>全部</button>
        </div>
        {reminders.map((item) => (
          <button
            className="reminder-row"
            key={item.id}
            type="button"
            onClick={() => onNavigate(item.type === "inventory" ? "inventory" : "messages")}
          >
            <div>
              <strong>{item.title}</strong>
              <span>{item.meta}</span>
            </div>
            <ChevronRight size={18} />
          </button>
        ))}
      </section>

      <section className="panel">
        <div className="section-title">
          <h2>经营概览</h2>
          <button type="button" onClick={() => onNavigate("reports")}>报表</button>
        </div>
        <div className="summary-row">
          <span>毛利率</span>
          <strong>{formatPercent(metrics.grossMargin)}</strong>
        </div>
        <div className="summary-row">
          <span>新增会员</span>
          <strong>{formatDecimal(metrics.newMembers)} 人</strong>
        </div>
      </section>
    </section>
  );
}

function WorkbenchScreen({
  onNavigate,
  store,
  onOpenStorePicker,
}: {
  onNavigate: Navigate;
  store: (typeof stores)[number];
  onOpenStorePicker: () => void;
}) {
  return (
    <section data-testid="workbench-screen">
      <Header title="门店工作台" subtitle="高频操作不进深层菜单" />
      <button className="store-switch-card compact" type="button" onClick={onOpenStorePicker} data-testid="store-trigger-workbench">
        <StoreIcon size={17} />
        <div>
          <strong>{store.name}</strong>
          <span>{store.status} · {store.openTime}</span>
        </div>
        <ChevronRight size={17} />
      </button>
      <button className="scan-card" type="button" onClick={() => onNavigate("products")}>
        <ScanLine size={28} />
        <div>
          <strong>扫码查商品</strong>
          <span>快速改价、查库存、看条码</span>
        </div>
      </button>
      <div className="workbench-grid">
        {workbenchItems.map((item) => {
          const Icon = iconMap[item.target];
          return (
            <button
              className="workbench-card"
              key={item.title}
              type="button"
              onClick={() => onNavigate(item.target)}
            >
              <Icon size={24} />
              <strong>{item.title}</strong>
              <span>{item.desc}</span>
            </button>
          );
        })}
      </div>
      <section className="panel">
        <h2>最近使用</h2>
        <div className="chip-row">
          <span>库存入库</span>
          <span>商品改价</span>
          <span>退款审核</span>
        </div>
      </section>
    </section>
  );
}

function OrderDetailScreen({ onNavigate }: { onNavigate: Navigate }) {
  return (
    <DetailPage title="订单详情" onBack={() => onNavigate("workbench")}>
      <div className="receipt-card">
        <div className="receipt-head">
          <div>
            <span>订单号</span>
            <strong>{order.no}</strong>
          </div>
          <em>{order.status}</em>
        </div>
        {order.items.map((item) => (
          <div className="receipt-row" key={item.name}>
            <span>{item.name}</span>
            <b>x{formatDecimal(item.qty)}</b>
            <strong>₱{formatMoney(parseMoney(item.price))}</strong>
          </div>
        ))}
        <div className="receipt-total">
          <span>{order.payment} · {order.cashier}</span>
          <strong>₱{formatMoney(parseMoney(order.total))}</strong>
        </div>
      </div>
      <button className="primary-button" type="button" onClick={() => onNavigate("messages")}>
        发起退款审核
      </button>
    </DetailPage>
  );
}

function InventoryAlertScreen({ onNavigate, onNotice }: { onNavigate: Navigate; onNotice: Notice }) {
  const [activeFilter, setActiveFilter] = useState<InventoryStatus>("low");
  const visibleAlerts = inventoryAlerts.filter((item) => item.status === activeFilter);

  return (
    <DetailPage title="库存预警" onBack={() => onNavigate("dashboard")}>
      <div className="tabs">
        {inventoryFilters.map((filter) => (
          <button
            className={activeFilter === filter.key ? "active" : ""}
            key={filter.key}
            type="button"
            onClick={() => setActiveFilter(filter.key)}
          >
            {filter.label}
          </button>
        ))}
      </div>
      {visibleAlerts.map((item) => (
        <button className="list-card list-button" key={item.name} type="button" onClick={() => onNotice(`${item.name} 已加入补货处理`)}>
          <div>
            <strong>{item.name}</strong>
            <span>当前 {formatDecimal(item.stock)} · 安全库存 {formatDecimal(item.safe)}</span>
          </div>
          <em>{item.tag}</em>
        </button>
      ))}
    </DetailPage>
  );
}

function ProductManagementScreen({ onNavigate, onNotice }: { onNavigate: Navigate; onNotice: Notice }) {
  const [query, setQuery] = useState("");
  const visibleProducts = products.filter((item) => item.name.includes(query.trim()));

  return (
    <DetailPage title="商品管理" onBack={() => onNavigate("workbench")} testId="products-screen">
      <label className="search-box">
        <Search size={18} />
        <input
          aria-label="搜索商品名称或条码"
          onChange={(event) => setQuery(event.target.value)}
          placeholder="搜索商品名称 / 条码"
          value={query}
        />
      </label>
      {visibleProducts.map((item) => (
        <button className="list-card list-button product-row" key={item.name} type="button" onClick={() => onNotice(`${item.name} 已选中`)}>
          <div>
            <strong>{item.name}</strong>
            <span>库存 {formatDecimal(item.stock)} · {item.status}</span>
          </div>
          <b>₱{formatMoney(parseMoney(item.price))}</b>
        </button>
      ))}
      {visibleProducts.length === 0 && <div className="empty-state">没有匹配商品</div>}
    </DetailPage>
  );
}

function MemberDetailScreen({ onNavigate }: { onNavigate: Navigate }) {
  return (
    <DetailPage title="会员详情" onBack={() => onNavigate("workbench")}>
      <div className="member-card">
        <CircleUserRound size={42} />
        <div>
          <h2>{member.name}</h2>
          <span>{member.level} · {member.phone}</span>
        </div>
      </div>
      <div className="metric-grid">
        <Metric label="积分" value={formatDecimal(member.points)} />
        <Metric label="累计消费" value={`₱${formatMoney(parseMoney(member.spend))}`} />
      </div>
      <div className="chip-row member-tags">
        {member.tags.map((tag) => <span key={tag}>{tag}</span>)}
      </div>
      {member.records.map((record) => (
        <div className="list-card" key={record}>
          <strong>{record}</strong>
          <ChevronRight size={16} />
        </div>
      ))}
    </DetailPage>
  );
}

function MessageCenterScreen({ onNavigate }: { onNavigate: Navigate }) {
  const [activeFilter, setActiveFilter] = useState<MessageFilter>("全部");
  const visibleMessages = messages.filter((item) => activeFilter === "全部" || item.category === activeFilter);

  return (
    <section data-testid="messages-screen">
      <Header title="消息中心" subtitle="预警、审核、系统通知" />
      <div className="tabs">
        {messageFilters.map((filter) => (
          <button
            className={activeFilter === filter ? "active" : ""}
            key={filter}
            type="button"
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </button>
        ))}
      </div>
      {visibleMessages.map((item) => (
        <button
          className="message-card"
          key={item.title}
          type="button"
          onClick={() => onNavigate(item.category === "预警" ? "inventory" : "order")}
        >
          <div>
            <span>{item.category}</span>
            <strong>{item.title}</strong>
            <p>{item.desc}</p>
          </div>
          <time>{item.time}</time>
        </button>
      ))}
      {visibleMessages.length === 0 && <div className="empty-state">暂无消息</div>}
    </section>
  );
}

function ReportsScreen({
  onNavigate,
  selectedDate,
  selectedDateLabel,
  store,
  storeFactor,
  reportPeriod,
  onReportPeriodChange,
  onOpenDatePicker,
  onOpenStorePicker,
}: {
  onNavigate: Navigate;
  selectedDate: DateKey;
  selectedDateLabel: string;
  store: (typeof stores)[number];
  storeFactor: number;
  reportPeriod: ReportPeriod;
  onReportPeriodChange: (period: ReportPeriod) => void;
  onOpenDatePicker: () => void;
  onOpenStorePicker: () => void;
}) {
  const reportData = scaleReportData(reportsByDate[selectedDate][reportPeriod], storeFactor);
  const [showAllCategories, setShowAllCategories] = useState(false);
  const visibleCategories = showAllCategories ? reportData.categories : reportData.categories.slice(0, 3);
  const linePoints = buildLineChartPoints(reportData.salesTrend);
  const areaPoints = `0,132 ${linePoints} 300,132`;
  const trendTimeLabels = getTrendTimeLabels(reportPeriod, reportData.salesTrend.length);

  return (
    <DetailPage title="经营报表" onBack={() => onNavigate("dashboard")} testId="reports-screen">
      <button className="store-switch-card compact" type="button" onClick={onOpenStorePicker} data-testid="store-trigger-reports">
        <StoreIcon size={17} />
        <div>
          <strong>{store.name}</strong>
          <span>{store.location} · {store.status}</span>
        </div>
        <ChevronRight size={18} />
      </button>
      <button className="report-date-card" type="button" onClick={onOpenDatePicker} data-testid="report-date-trigger">
        <div>
          <span>报表日期</span>
          <strong>{selectedDateLabel}</strong>
        </div>
        <CalendarDays size={20} />
      </button>
      <section className="report-amount-card" data-testid="report-amount">
        <span>交易金额</span>
        <strong>₱{reportData.amount}</strong>
        <div>
          <em>{formatDecimal(reportData.transactionCount)} 笔交易</em>
          <em>客单 ₱{formatDecimal(reportData.avgTicket)}</em>
        </div>
      </section>
      <div className="tabs" data-testid="report-period-tabs">
        {reportPeriods.map((period) => (
          <button
            className={reportPeriod === period.key ? "active" : ""}
            type="button"
            key={period.key}
            onClick={() => onReportPeriodChange(period.key)}
          >
            {period.label}
          </button>
        ))}
      </div>
      <div className="chart-card" data-testid="report-chart">
        <div className="line-chart">
          <svg viewBox="0 0 300 150" role="img" aria-label={`${reportPeriod === "day" ? "小时" : "按天"}销售金额趋势折线图`}>
            <defs>
              <linearGradient id="lineArea" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#fb923c" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#fb923c" stopOpacity="0.02" />
              </linearGradient>
            </defs>
            <g className="grid-lines">
              <line x1="0" x2="300" y1="30" y2="30" />
              <line x1="0" x2="300" y1="80" y2="80" />
              <line x1="0" x2="300" y1="130" y2="130" />
            </g>
            <polygon className="line-area" points={areaPoints} />
            <polyline className="trend-line" points={linePoints} />
            {reportData.salesTrend.map((value, index) => {
              const { x, y } = getLineChartPoint(value, index, reportData.salesTrend);
              const labelY = Math.max(14, y - 15);
              const label = formatCompactPeso(value);
              return (
                <g className="trend-point-group" data-point-value={value} key={`${value}-${index}`}>
                  <rect className="trend-label-bg" height="18" rx="9" width="46" x={x - 23} y={labelY - 13} />
                  <text className="trend-label" textAnchor="middle" x={x} y={labelY}>
                    {label}
                  </text>
                  <circle className="trend-point" cx={x} cy={y} r="4.5" />
                </g>
              );
            })}
          </svg>
          <div className="line-chart-labels" style={{ gridTemplateColumns: `repeat(${trendTimeLabels.length}, minmax(0, 1fr))` }}>
            {trendTimeLabels.map((label) => (
              <span key={label}>{label}</span>
            ))}
          </div>
        </div>
      </div>
      <section className="panel">
        <div className="section-title">
          <h2>品类排行</h2>
          <button type="button" onClick={() => setShowAllCategories((value) => !value)} data-testid="category-expand">
            {showAllCategories ? "收起" : `展开 ${reportData.categories.length - 3} 项`}
          </button>
        </div>
        {visibleCategories.map((item) => (
          <div className="summary-row" key={item.name}>
            <span>{item.name}</span>
            <strong>{formatPercent(item.value)}</strong>
          </div>
        ))}
      </section>
    </DetailPage>
  );
}

function getLineChartPoint(value: number, index: number, values: number[]) {
  const chartWidth = 300;
  const topPadding = 18;
  const chartHeight = 114;
  const total = values.length;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;
  const normalized = (value - min) / range;
  const x = total <= 1 ? chartWidth / 2 : (index / (total - 1)) * chartWidth;
  const y = topPadding + chartHeight - normalized * chartHeight;
  return { x: Number(x.toFixed(2)), y: Number(y.toFixed(2)) };
}

function buildLineChartPoints(values: number[]) {
  return values
    .map((value, index) => {
      const point = getLineChartPoint(value, index, values);
      return `${point.x},${point.y}`;
    })
    .join(" ");
}

function getTrendTimeLabels(period: ReportPeriod, total: number) {
  if (period === "day") {
    const hourStart = 9;
    return Array.from({ length: total }, (_, index) => `${String(hourStart + index * 2).padStart(2, "0")}:00`);
  }
  const weekDays = ["周一", "周二", "周三", "周四", "周五", "周六", "周日"];
  if (total === 7) {
    return weekDays;
  }
  return Array.from({ length: total }, (_, index) => `第${index + 1}天`);
}

function formatCompactPeso(value: number) {
  if (value >= 1000) {
    return `₱${(value / 1000).toFixed(2)}k`;
  }
  return `₱${formatMoney(value)}`;
}

function ProfileScreen({
  onNavigate,
  onNotice,
  store,
  onOpenStorePicker,
}: {
  onNavigate: Navigate;
  onNotice: Notice;
  store: (typeof stores)[number];
  onOpenStorePicker: () => void;
}) {
  return (
    <section data-testid="profile-screen">
      <Header title="我的" subtitle={store.owner} />
      <button className="profile-card profile-store-button" type="button" onClick={onOpenStorePicker} data-testid="store-trigger-profile">
        <Store size={34} />
        <div>
          <h2>{store.name}</h2>
          <span>{store.location}</span>
        </div>
        <ChevronRight size={18} />
      </button>
      <button className="list-card list-button" type="button" onClick={() => onNotice("营业时间设置已打开")}>
        <div>
          <strong>营业时间</strong>
          <span>{store.openTime}</span>
        </div>
        <ChevronRight size={16} />
      </button>
      <button className="list-card list-button" type="button" onClick={() => onNavigate("reports")}>
        <div>
          <strong>经营报表</strong>
          <span>查看日、周、月趋势</span>
        </div>
        <LineChart size={18} />
      </button>
      <button className="list-card list-button" type="button" onClick={() => onNotice("系统设置入口已打开")}>
        <div>
          <strong>系统设置</strong>
          <span>账号、权限、打印机</span>
        </div>
        <Settings size={18} />
      </button>
      <button className="logout-button" type="button" data-testid="logout-button" onClick={() => onNavigate("login")}>
        退出登录
      </button>
    </section>
  );
}

function Header({
  title,
  subtitle,
  right,
}: {
  title: string;
  subtitle?: string;
  right?: ReactNode;
}) {
  return (
    <header className="app-header">
      <div>
        {subtitle && <span>{subtitle}</span>}
        <h1>{title}</h1>
      </div>
      {right}
    </header>
  );
}

function DetailPage({
  title,
  onBack,
  children,
  testId,
}: {
  title: string;
  onBack: () => void;
  children: ReactNode;
  testId?: string;
}) {
  return (
    <section data-testid={testId}>
      <header className="detail-header">
        <button type="button" onClick={onBack} aria-label="返回">
          <ChevronLeft size={22} />
        </button>
        <h1>{title}</h1>
      </header>
      {children}
    </section>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="metric-card">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function DatePickerSheet({
  selectedDate,
  onSelectDate,
  onClose,
}: {
  selectedDate: DateKey;
  onSelectDate: (date: DateKey) => void;
  onClose: () => void;
}) {
  return (
    <div className="date-picker-layer" data-testid="date-picker">
      <button className="date-picker-backdrop" type="button" aria-label="关闭日期选择" onClick={onClose} />
      <section className="date-picker-sheet" aria-label="选择日期">
        <header>
          <div>
            <span>时间筛选</span>
            <h2>选择经营日期</h2>
          </div>
          <button type="button" aria-label="关闭" onClick={onClose}>
            <X size={18} />
          </button>
        </header>
        <div className="date-option-list">
          {dateOptions.map((option) => {
            const isActive = option.key === selectedDate;
            return (
              <button
                className={isActive ? "date-option active" : "date-option"}
                type="button"
                key={option.key}
                onClick={() => onSelectDate(option.key)}
                data-testid={`date-option-${option.key}`}
              >
                <div>
                  <strong>{option.label}</strong>
                  <span>{option.shortLabel} · {option.weekday}</span>
                </div>
                {isActive && <Check size={18} />}
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}

function StorePickerSheet({
  selectedStoreId,
  onSelectStore,
  onClose,
}: {
  selectedStoreId: StoreId;
  onSelectStore: (storeId: StoreId) => void;
  onClose: () => void;
}) {
  return (
    <div className="date-picker-layer" data-testid="store-picker">
      <button className="date-picker-backdrop" type="button" aria-label="关闭门店选择" onClick={onClose} />
      <section className="date-picker-sheet" aria-label="选择门店">
        <header>
          <div>
            <span>多门店</span>
            <h2>选择当前门店</h2>
          </div>
          <button type="button" aria-label="关闭" onClick={onClose}>
            <X size={18} />
          </button>
        </header>
        <div className="date-option-list">
          {stores.map((item) => {
            const isActive = item.id === selectedStoreId;
            return (
              <button
                className={isActive ? "date-option store-option active" : "date-option store-option"}
                type="button"
                key={item.id}
                onClick={() => onSelectStore(item.id)}
                data-testid={`store-option-${item.id}`}
              >
                <div>
                  <strong>{item.name}</strong>
                  <span>{item.location} · {item.status}</span>
                </div>
                {isActive && <Check size={18} />}
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}

function NoticeToast({ message }: { message: string }) {
  return (
    <div className="notice-toast" role="status" data-testid="notice-toast">
      {message}
    </div>
  );
}

function BottomNav({ active, onNavigate }: { active: Screen; onNavigate: Navigate }) {
  const items = [
    { key: "dashboard" as const, label: "驾驶舱", icon: Home },
    { key: "workbench" as const, label: "工作台", icon: BriefcaseBusiness },
    { key: "messages" as const, label: "消息", icon: Bell },
    { key: "profile" as const, label: "我的", icon: CircleUserRound },
  ];

  const normalizedActive = mainScreens.includes(active) ? active : "workbench";

  return (
    <nav className="bottom-nav" aria-label="底部导航">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <button
            className={normalizedActive === item.key ? "active" : ""}
            key={item.key}
            type="button"
            onClick={() => onNavigate(item.key)}
          >
            <Icon size={21} />
            <span>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}

export default App;

function scaleDashboardMetrics(metrics: (typeof dashboardByDate)[DateKey], factor: number) {
  return {
    ...metrics,
    revenue: formatMoney(parseMoney(metrics.revenue) * factor),
    orders: Math.max(1, round2(metrics.orders * factor)),
    returnCount: Math.max(0, round2(metrics.returnCount * (0.85 + factor * 0.15))),
    averageOrder: Math.max(1, round2(metrics.averageOrder * (0.96 + factor * 0.04))),
    newMembers: Math.max(0, round2(metrics.newMembers * factor)),
  };
}

function scaleReportData(data: (typeof reportsByDate)[DateKey][ReportPeriod], factor: number) {
  return {
    ...data,
    amount: formatMoney(parseMoney(data.amount) * factor),
    transactionCount: Math.max(1, round2(data.transactionCount * factor)),
    avgTicket: Math.max(1, round2(data.avgTicket * (0.96 + factor * 0.04))),
    salesTrend: data.salesTrend.map((amount) => round2(amount * factor)),
  };
}

function parseMoney(value: string) {
  return Number(value.replace(/,/g, ""));
}

function formatMoney(value: number) {
  return new Intl.NumberFormat("zh-CN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

function round2(value: number) {
  return Number(value.toFixed(2));
}

function formatDecimal(value: number) {
  return value.toFixed(2);
}

function formatPercent(value: string) {
  const normalized = value.replace("%", "");
  const numeric = Number(normalized);
  if (Number.isNaN(numeric)) {
    return value;
  }
  return `${numeric.toFixed(2)}%`;
}

function formatSignedPercent(value: string) {
  const sign = value.startsWith("-") ? "-" : value.startsWith("+") ? "+" : "";
  const normalized = value.replace("%", "").replace("+", "").replace("-", "");
  const numeric = Number(normalized);
  if (Number.isNaN(numeric)) {
    return value;
  }
  return `${sign}${numeric.toFixed(2)}%`;
}
