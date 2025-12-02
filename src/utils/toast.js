import * as RToastify from 'react-toastify'

const fallback = {
    success: (msg) => { console.log('Toast success:', msg); },
    error: (msg) => { console.error('Toast error:', msg); },
    info: (msg) => { console.info('Toast info:', msg); },
    warn: (msg) => { console.warn('Toast warn:', msg); }
}

export const toast = {
    success: (msg, opts) => {
        try { if (RToastify?.toast?.success) return RToastify.toast.success(msg, opts) } catch (e) { /* ignore */ }
        return fallback.success(msg)
    },
    error: (msg, opts) => {
        try { if (RToastify?.toast?.error) return RToastify.toast.error(msg, opts) } catch (e) { /* ignore */ }
        return fallback.error(msg)
    },
    info: (msg, opts) => {
        try { if (RToastify?.toast?.info) return RToastify.toast.info(msg, opts) } catch (e) { /* ignore */ }
        return fallback.info(msg)
    },
    warn: (msg, opts) => {
        try { if (RToastify?.toast?.warn) return RToastify.toast.warn(msg, opts) } catch (e) { /* ignore */ }
        return fallback.warn(msg)
    }
}

export default toast
