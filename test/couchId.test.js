/* global describe, it */

const assert = require('assert')
const { isSafeCouchId } = require('../src/couchId')

describe('isSafeCouchId', function () {
  it('accepts ordinary invoice ids', function () {
    assert.equal(isSafeCouchId('8Zq1YbLqVJ3n6c5vXkT2aB'), true)
  })

  it('rejects ids that are not documents', function () {
    for (const id of [
      '_design/../../_all_dbs',
      '_local/../../_all_dbs',
      '_all_docs',
      '..',
      '.',
      '',
      undefined,
      false,
      ['_design/x']
    ]) {
      assert.equal(isSafeCouchId(id), false, String(id))
    }
  })
})
