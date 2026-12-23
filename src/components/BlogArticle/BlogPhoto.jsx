import { imageAddress } from '../../data/blog/blogModel.js'
import './BlogArticle.css'

export default function BlogPhoto({ src, alt = '', className = '' }) {
  const source = imageAddress(src)
  return source ? <img className={'blog-photo ' + className} src={source} alt={alt} decoding="async" /> : null
}
