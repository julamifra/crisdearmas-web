import { useOutletContext } from 'react-router'
import { routes } from '../../routes.js'
import PageAction from '../PageAction/PageAction.jsx'
import './PageMessage.css'

export default function PageMessage({ pageTitle, children }) {
  const { t, suffix } = useOutletContext()

  return (
    <div className="page-content page-centered page-message items-center">
      <title>{pageTitle}</title>
      {children}
      <PageAction to={routes.home + suffix}>{t.back}</PageAction>
    </div>
  )
}
