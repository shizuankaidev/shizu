import {
  Bell,
  Boxes,
  LayoutDashboard,
  Package,
  Search,
  Settings,
  ShoppingCart,
  Users,
  Wallet,
} from 'lucide-react'
import styles from './ProjectMockup.module.css'

const bars = [44, 62, 51, 78, 60, 91, 70]
const weekdays = ['seg', 'ter', 'qua', 'qui', 'sex', 'sáb', 'dom']

const navItems = [
  { label: 'Visão geral', icon: LayoutDashboard, active: true },
  { label: 'Vendas', icon: ShoppingCart },
  { label: 'Estoque', icon: Package },
  { label: 'Financeiro', icon: Wallet },
  { label: 'Clientes', icon: Users },
  { label: 'Config.', icon: Settings },
]

const stock = [
  { name: 'Produto A', value: 22, count: '04' },
  { name: 'Produto B', value: 38, count: '06' },
  { name: 'Produto C', value: 54, count: '09' },
]

const orders = [
  { id: '#0148', client: 'Cliente exemplo', status: 'Concluído', total: 'R$ 320,00' },
  { id: '#0147', client: 'Balcão', status: 'Pago', total: 'R$ 148,00' },
  { id: '#0146', client: 'Cliente exemplo', status: 'Aberto', total: 'R$ 96,00' },
]

/**
 * Mockup ilustrativo da interface do ShizuCRM, construído em HTML/CSS.
 * Os valores são apenas visuais e não representam dados reais de clientes.
 */
export function ProjectMockup() {
  return (
    <figure className={styles.figure}>
      <div
        className={styles.shell}
        role="img"
        aria-label="Mockup ilustrativo do painel do ShizuCRM, com indicadores de vendas, estoque e pedidos"
      >
        <div className={styles.browserBar}>
          <span className={styles.dots}>
            <i />
            <i />
            <i />
          </span>
          <span className={styles.address}>shizucrm / visão geral</span>
          <span className={styles.badge}>mockup</span>
        </div>

        <div className={styles.app}>
          <aside className={styles.sidebar}>
            <div className={styles.sideBrand}>
              <span className={styles.sideMark}>S</span>
              <div>
                <strong>ShizuCRM</strong>
                <small>gestão</small>
              </div>
            </div>

            <nav className={styles.sideNav} aria-hidden="true">
              {navItems.map(({ label, icon: Icon, active }) => (
                <span key={label} className={active ? styles.navActive : styles.navItem}>
                  <Icon size={10} />
                  {label}
                </span>
              ))}
            </nav>

            <div className={styles.sideFoot}>
              <span className={styles.avatar}>A</span>
              <div>
                <strong>Admin</strong>
                <small>multiempresa</small>
              </div>
            </div>
          </aside>

          <div className={styles.main}>
            <header className={styles.appHead}>
              <div>
                <h3>Visão geral</h3>
                <p>Painel ilustrativo</p>
              </div>
              <div className={styles.headTools}>
                <span className={styles.search}>
                  <Search size={9} />
                  Buscar
                </span>
                <span className={styles.iconButton}>
                  <Bell size={10} />
                </span>
                <span className={styles.avatar}>A</span>
              </div>
            </header>

            <div className={styles.kpis}>
              <div className={styles.kpi}>
                <span>Vendas do dia</span>
                <strong>R$ 12.480</strong>
                <small>PDV + online</small>
              </div>
              <div className={styles.kpi}>
                <span>Pedidos</span>
                <strong>32</strong>
                <small>no período</small>
              </div>
              <div className={styles.kpi}>
                <span>Estoque baixo</span>
                <strong>04</strong>
                <small>itens em atenção</small>
              </div>
              <div className={styles.kpi}>
                <span>A receber</span>
                <strong>R$ 3.250</strong>
                <small>em aberto</small>
              </div>
            </div>

            <div className={styles.charts}>
              <div className={styles.chartCard}>
                <div className={styles.cardHead}>
                  <span>Vendas na semana</span>
                  <span className={styles.cardTag}>7 dias</span>
                </div>
                <div className={styles.bars}>
                  {bars.map((height, index) => (
                    <span
                      key={weekdays[index]}
                      className={index === 5 ? styles.barActive : styles.bar}
                      style={{ height: `${height}%` }}
                    />
                  ))}
                </div>
                <div className={styles.axis}>
                  {weekdays.map((day) => (
                    <span key={day}>{day}</span>
                  ))}
                </div>
              </div>

              <div className={styles.stockCard}>
                <div className={styles.cardHead}>
                  <span>Estoque</span>
                  <span className={styles.cardTag}>crítico</span>
                </div>
                <ul>
                  {stock.map((item) => (
                    <li key={item.name}>
                      <span className={styles.stockName}>{item.name}</span>
                      <span className={styles.stockBar}>
                        <i style={{ width: `${item.value}%` }} />
                      </span>
                      <small>{item.count}</small>
                    </li>
                  ))}
                </ul>
                <div className={styles.stockFoot}>
                  <Boxes size={10} />
                  04 itens em atenção
                </div>
              </div>
            </div>

            <div className={styles.orders}>
              <div className={styles.cardHead}>
                <span>Últimos pedidos</span>
                <span className={styles.cardTag}>PDV + online</span>
              </div>
              <table>
                <thead>
                  <tr>
                    <th>Pedido</th>
                    <th>Cliente</th>
                    <th>Status</th>
                    <th>Total</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => (
                    <tr key={order.id}>
                      <td className={styles.orderId}>{order.id}</td>
                      <td>{order.client}</td>
                      <td>
                        <span className={styles.orderStatus}>{order.status}</span>
                      </td>
                      <td className={styles.orderTotal}>{order.total}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      <figcaption className={styles.caption}>
        Mockup ilustrativo da interface · dados meramente visuais
      </figcaption>
    </figure>
  )
}
