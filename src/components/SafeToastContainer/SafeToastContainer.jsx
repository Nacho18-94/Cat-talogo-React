import React from 'react'
import * as RToastify from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

export default function SafeToastContainer(props) {
  if (!RToastify || typeof RToastify.ToastContainer !== 'function') {
    console.warn('ReactToastify ToastContainer not available, using fallback')
    return null
  }
  return <RToastify.ToastContainer {...props} />
}
