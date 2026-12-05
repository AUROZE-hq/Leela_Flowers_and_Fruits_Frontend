import Footer from '../components/Footer'
import Header from '../components/Header'

function PageLayout({ children }) {
  return (
    <div className="site-shell">
      <Header />
      <main className="page-main">{children}</main>
      <Footer />
    </div>
  )
}

export default PageLayout
