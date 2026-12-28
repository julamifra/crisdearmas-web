import { useState } from 'react'
import { imageAddress } from '../../../../data/blog/blogModel.js'
import { uploadBlogCover } from '../../../../services/blog/blogCoverService.js'
import BlogField from './BlogField.jsx'

export default function BlogCoverField({ image, source, uploaded, coverError, onRetryCover, onChange, onUploading, onImageError, copy }) {
  const [fileError, setFileError] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [brokenImage, setBrokenImage] = useState(null)
  const address = imageAddress(source)
  const broken = Boolean(source && (!address || source === brokenImage))

  function changeImage(value, path) {
    setBrokenImage(null)
    onChange(value, path)
  }

  async function chooseFile(event) {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file || uploading) return
    setUploading(true)
    onUploading(true)
    setFileError(false)
    try {
      changeImage('', await uploadBlogCover(file))
    } catch {
      setFileError(true)
    } finally {
      setUploading(false)
      onUploading(false)
    }
  }

  return (
    <>
      <div className="admin-blog-cover">
        {address && !broken
          ? <img src={address} alt="" onError={() => { setBrokenImage(source); onImageError(true) }} />
          : <span>{copy.coverEmpty}</span>}
      </div>
      <BlogField label={copy.coverUrl}>
        <input value={image} disabled={uploading} onChange={event => { setFileError(false); changeImage(event.target.value) }} />
      </BlogField>
      <label className="admin-blog-button admin-blog-upload">
        <input className="sr-only" type="file" accept="image/jpeg,image/png,image/webp,image/gif,image/avif" disabled={uploading} onChange={chooseFile} />
        {copy.coverFile}
      </label>
      {uploaded && <button className="admin-blog-button" type="button" disabled={uploading} onClick={() => changeImage('')}>{copy.clearCover}</button>}
      <small className="admin-blog-muted">{copy.coverHint}</small>
      {uploading && <p role="status">{copy.uploadingCover}</p>}
      {(broken || fileError || coverError) && <p className="admin-blog-error" role="alert">{copy.coverError}</p>}
      {uploaded && (coverError || broken) && (
        <button className="admin-blog-button" type="button" onClick={() => {
          setBrokenImage(null)
          onImageError(false)
          onRetryCover()
        }}>{copy.retryCover}</button>
      )}
    </>
  )
}
