import { useRef, useState } from 'react'
import { imageAddress } from '../../../data/blog/blogModel.js'
import BlogField from './BlogField.jsx'

const maxCoverSize = 1_500_000

export default function BlogCoverField({ image, onChange, onImageError, copy }) {
  const [fileError, setFileError] = useState(false)
  const [brokenImage, setBrokenImage] = useState('')
  const imageField = useRef(null)
  const source = imageAddress(image)
  const broken = Boolean(image && (!source || image === brokenImage))

  function changeImage(value) {
    onImageError(false)
    setBrokenImage('')
    onChange(value)
  }

  function chooseFile(event) {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    if (file.size > maxCoverSize || !/^image\/(jpeg|png|webp|gif|avif)$/.test(file.type)) {
      setFileError(true)
      return
    }
    const reader = new FileReader()
    reader.onload = () => {
      if (reader !== imageField.current) return
      setFileError(false)
      changeImage(reader.result)
    }
    reader.onerror = () => setFileError(true)
    imageField.current = reader
    reader.readAsDataURL(file)
  }

  return (
    <>
      <div className="admin-blog-cover">
        {source && !broken
          ? <img src={source} alt="" onError={() => { setBrokenImage(image); onImageError(true) }} />
          : <span>{copy.coverEmpty}</span>}
      </div>
      <BlogField label={copy.coverUrl}>
        <input value={image.startsWith('data:') ? '' : image} onChange={event => {
          imageField.current = null
          setFileError(false)
          changeImage(event.target.value)
        }} />
      </BlogField>
      <label className="admin-blog-button admin-blog-upload">
        <input className="sr-only" type="file" accept="image/jpeg,image/png,image/webp,image/gif,image/avif" onChange={chooseFile} />
        {copy.coverFile}
      </label>
      <small className="admin-blog-muted">{copy.coverHint}</small>
      {(broken || fileError) && <p className="admin-blog-error" role="alert">{copy.coverError}</p>}
    </>
  )
}
