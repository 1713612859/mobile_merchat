import {
  Bell,
  BriefcaseBusiness,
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
  UsersRound,
} from "lucide-react";
import { useState, type ReactNode } from "react";
import {
  inventoryAlerts,
  member,
  messages,
  metrics,
  order,
  products,
  reminders,
  report,
  store,
  workbenchItems,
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

const mainScreens: Screen[] = ["dashboard", "workbench", "messages", "profile"];

const iconMap = {
  order: ClipboardList,
  products: ShoppingBag,
  inventory: Package,
  member: UsersRound,
};

function App() {
  const [screen, setScreen] = useScreen();
  const showNav = screen !== "login";

  return (
    <main className="page">
      <section className="phone-shell" aria-label="POS 商家端移动后台原型">
        <StatusBar />
        <div className={showNav ? "screen with-nav" : "screen"}>
          {screen === "login" && <LoginScreen onNavigate={setScreen} />}
          {screen === "dashboard" && <DashboardScreen onNavigate={setScreen} />}
          {screen === "workbench" && <WorkbenchScreen onNavigate={setScreen} />}
          {screen === "order" && <OrderDetailScreen onNavigate={setScreen} />}
          {screen === "inventory" && <InventoryAlertScreen onNavigate={setScreen} />}
          {screen === "products" && <ProductManagementScreen onNavigate={setScreen} />}
          {screen === "member" && <MemberDetailScreen onNavigate={setScreen} />}
          {screen === "messages" && <MessageCenterScreen onNavigate={setScreen} />}
          {screen === "reports" && <ReportsScreen onNavigate={setScreen} />}
          {screen === "profile" && <ProfileScreen onNavigate={setScreen} />}
        </div>
        {showNav && <BottomNav active={screen} onNavigate={setScreen} />}
      </section>
    </main>
  );
}

function useScreen(): [Screen, Navigate] {
  const [screen, setScreen] = useState<Screen>("login");
  return [screen, setScreen];
}

function StatusBar() {
  return (
    <div className="status-bar">
      <span>9:41</span>
      <span>{store.status}</span>
    </div>
  );
}

function LoginScreen({ onNavigate }: { onNavigate: Navigate }) {
  return (
    <div className="login-screen">
      <div className="brand-mark">
        <Store size={34} />
      </div>
      <h1>云朵 POS 商家端</h1>
      <p>移动查看经营状态，快速处理门店事务。</p>
      <div className="login-card">
        <label>
          手机号
          <input value="138 0000 4826" readOnly />
        </label>
        <label>
          验证码
          <input value="862940" readOnly />
        </label>
        <button className="primary-button" type="button" onClick={() => onNavigate("dashboard")}>
          进入经营驾驶舱
        </button>
      </div>
      <div className="store-strip">
        <Store size={18} />
        <span>{store.location}</span>
      </div>
    </div>
  );
}

function DashboardScreen({ onNavigate }: { onNavigate: Navigate }) {
  return (
    <section>
      <Header title="今日经营" subtitle={store.name} rightText="今日" />
      <div className="hero-card" data-testid="dashboard-revenue">
        <span>今日实收</span>
        <strong>¥{metrics.revenue}</strong>
        <p>较昨日 {metrics.revenueTrend}</p>
      </div>

      <div className="metric-grid">
        <Metric label="订单" value={String(metrics.orders)} />
        <Metric label="客单价" value={`¥${metrics.averageOrder}`} />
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
          <strong>{metrics.grossMargin}</strong>
        </div>
        <div className="summary-row">
          <span>新增会员</span>
          <strong>{metrics.newMembers} 人</strong>
        </div>
      </section>
    </section>
  );
}

function WorkbenchScreen({ onNavigate }: { onNavigate: Navigate }) {
  return (
    <section data-testid="workbench-screen">
      <Header title="门店工作台" subtitle="高频操作不进深层菜单" />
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
            <b>x{item.qty}</b>
            <strong>¥{item.price}</strong>
          </div>
        ))}
        <div className="receipt-total">
          <span>{order.payment} · {order.cashier}</span>
          <strong>¥{order.total}</strong>
        </div>
      </div>
      <button className="primary-button" type="button" onClick={() => onNavigate("messages")}>
        发起退款审核
      </button>
    </DetailPage>
  );
}

function InventoryAlertScreen({ onNavigate }: { onNavigate: Navigate }) {
  return (
    <DetailPage title="库存预警" onBack={() => onNavigate("dashboard")}>
      <div className="tabs">
        <button className="active" type="button">低库存</button>
        <button type="button">临期</button>
        <button type="button">缺货</button>
      </div>
      {inventoryAlerts.map((item) => (
        <div className="list-card" key={item.name}>
          <div>
            <strong>{item.name}</strong>
            <span>当前 {item.stock} · 安全库存 {item.safe}</span>
          </div>
          <em>{item.tag}</em>
        </div>
      ))}
    </DetailPage>
  );
}

function ProductManagementScreen({ onNavigate }: { onNavigate: Navigate }) {
  return (
    <DetailPage title="商品管理" onBack={() => onNavigate("workbench")} testId="products-screen">
      <div className="search-box">
        <Search size={18} />
        <span>搜索商品名称 / 条码</span>
      </div>
      {products.map((item) => (
        <div className="list-card product-row" key={item.name}>
          <div>
            <strong>{item.name}</strong>
            <span>库存 {item.stock} · {item.status}</span>
          </div>
          <b>¥{item.price}</b>
        </div>
      ))}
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
        <Metric label="积分" value={String(member.points)} />
        <Metric label="累计消费" value={`¥${member.spend}`} />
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
  return (
    <section data-testid="messages-screen">
      <Header title="消息中心" subtitle="预警、审核、系统通知" />
      <div className="tabs">
        <button className="active" type="button">全部</button>
        <button type="button">预警</button>
        <button type="button">审核</button>
      </div>
      {messages.map((item) => (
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
    </section>
  );
}

function ReportsScreen({ onNavigate }: { onNavigate: Navigate }) {
  return (
    <DetailPage title="经营报表" onBack={() => onNavigate("dashboard")}>
      <div className="tabs">
        {report.periods.map((period, index) => (
          <button className={index === 0 ? "active" : ""} type="button" key={period}>{period}</button>
        ))}
      </div>
      <div className="chart-card">
        <div className="bar-chart">
          {report.bars.map((bar, index) => (
            <span style={{ height: `${bar}%` }} key={`${bar}-${index}`} />
          ))}
        </div>
      </div>
      <section className="panel">
        <h2>品类排行</h2>
        {report.categories.map((item) => (
          <div className="summary-row" key={item.name}>
            <span>{item.name}</span>
            <strong>{item.value}</strong>
          </div>
        ))}
      </section>
    </DetailPage>
  );
}

function ProfileScreen({ onNavigate }: { onNavigate: Navigate }) {
  return (
    <section data-testid="profile-screen">
      <Header title="我的" subtitle={store.owner} />
      <div className="profile-card">
        <Store size={34} />
        <div>
          <h2>{store.name}</h2>
          <span>{store.location}</span>
        </div>
      </div>
      <div className="list-card">
        <div>
          <strong>营业时间</strong>
          <span>{store.openTime}</span>
        </div>
        <ChevronRight size={16} />
      </div>
      <button className="list-card list-button" type="button" onClick={() => onNavigate("reports")}>
        <div>
          <strong>经营报表</strong>
          <span>查看日、周、月趋势</span>
        </div>
        <LineChart size={18} />
      </button>
      <div className="list-card">
        <div>
          <strong>系统设置</strong>
          <span>账号、权限、打印机</span>
        </div>
        <Settings size={18} />
      </div>
    </section>
  );
}

function Header({ title, subtitle, rightText }: { title: string; subtitle?: string; rightText?: string }) {
  return (
    <header className="app-header">
      <div>
        {subtitle && <span>{subtitle}</span>}
        <h1>{title}</h1>
      </div>
      {rightText && <button type="button">{rightText}</button>}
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
