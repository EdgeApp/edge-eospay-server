/**
 * Checks that an untrusted value is safe to look up as a CouchDB document id.
 *
 * Nano does not escape ids that start with `_design`, and ids like
 * `_all_docs` name a CouchDB endpoint instead of a document. An untrusted id
 * could use these to reach things we never meant to expose, using our own
 * login. We never store ordinary documents under any of these.
 */
function isSafeCouchId (id) {
  return (
    typeof id === 'string' &&
    id !== '' &&
    id !== '.' &&
    id !== '..' &&
    !id.startsWith('_') &&
    !id.includes('_local')
  )
}

module.exports = { isSafeCouchId }
