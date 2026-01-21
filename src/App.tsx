import ChatFooter from './components/ChatFooter'
import ChatHeader from './components/ChatHeader'
import ChatList from './components/ChatList'
import { panelClassName } from './lib/panelClass'

const App = () => {
  const appClassName = [
    "min-h-screen",
    "bg-[linear-gradient(135deg,#0b0f14,#0f1724,#111b2a)]",
    "px-4",
    "py-8",
    "text-[#e6edf3]",
    "font-['Space_Grotesk']",
  ].join(' ')
  const listPanelClassName = [panelClassName, "p-4"].join(' ')

  return (
    <div className={appClassName}>
      <div className="mx-auto flex max-w-6xl flex-col gap-6">
        <ChatHeader />
        <section className={listPanelClassName}>
          <ChatList />
        </section>
        <ChatFooter />
      </div>
    </div>
  )
}

export default App
