'use strict'

// based on https://github.com/TehShrike/deepmerge/tree/3c39fb376158fa3cfc75250cfc4414064a90f582/test
// MIT License
// Copyright (c) 2012 - 2022 James Halliday, Josh Duff, and other contributors of deepmerge

const deepmerge = require('../index')
const test = require('tape').test

test('custom isMergeableObject', { skip: typeof FormData === 'undefined' }, function (t) {
  function customIsMergeableObject (value) {
    return (
      typeof value === 'object' &&
      value !== null &&
      !(value instanceof RegExp) &&
      !(value instanceof Date) &&
      !(value instanceof FormData)
    )
  }

  const merge = deepmerge({
    isMergeableObject: customIsMergeableObject,
  })
  const destination = {
    someArray: [1, 2],
    someObject: new FormData()
  }

  const formdata = new FormData()
  const source = {
    someObject: formdata,
  }

  const actual = merge(destination, source)
  const expected = {
    someArray: [1, 2],
    someObject: formdata
  }

  t.deepEqual(actual, expected)
  t.end()
})

test('custom isMergeableObject applies to the source when the target is mergeable', function (t) {
  const merge = deepmerge({
    isMergeableObject: (value) => deepmerge.isMergeableObject(value) && !(value instanceof Map)
  })
  const map = new Map([['a', 1]])

  t.equal(merge({ key: { b: 1 } }, { key: map }).key, map)
  t.end()
})

test('isMergeableObject is not mutable /1', function (t) {
  t.plan(1)
  try {
    deepmerge.isMergeableObject = function (value) {
      return false
    }
  } catch (e) {
    t.pass('deepmerge.isMergeableObject is not mutable')
  }

  t.end()
})

test('isMergeableObject is not mutable /1', function (t) {
  try {
    Object.defineProperty(deepmerge, 'isMergeableObject', {
      value: function (value) {
        return false
      }
    })
  } catch (e) {
    t.pass('deepmerge.isMergeableObject is not mutable')
  }
  t.end()
})
