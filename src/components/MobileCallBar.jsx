import { business } from '../data/business.js'
import { Icon } from './ui.jsx'

export default function MobileCallBar() {
  return (
    <div className="callbar" role="navigation" aria-label="Quick contact">
      <a href={business.phoneHref}><Icon name="phone" /> Call</a>
      <a href={business.smsHref}><Icon name="sms" /> Text</a>
      <a href={business.consultUrl} target="_blank" rel="noopener" className="is-blue">Free consult</a>
    </div>
  )
}
