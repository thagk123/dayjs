import * as C from './constant'

const padStart = (string, length, pad) => {
  const s = String(string)
  if (!s || s.length >= length) return string
  return `${Array((length + 1) - s.length).join(pad)}${string}`
}

const padZoneStr = (instance) => {
  const negMinutes = -instance.utcOffset()
  const minutes = Math.abs(negMinutes)
  const hourOffset = Math.floor(minutes / 60)
  const minuteOffset = minutes % 60
  return `${negMinutes <= 0 ? '+' : '-'}${padStart(hourOffset, 2, '0')}:${padStart(minuteOffset, 2, '0')}`
}

const monthDiff = (a, b) => {
  // function from moment.js in order to keep the same result
  if (a.date() < b.date()) return -monthDiff(b, a)
  const wholeMonthDiff = ((b.year() - a.year()) * 12) + (b.month() - a.month())
  const anchor = a.clone().add(wholeMonthDiff, C.M)
  const c = b - anchor < 0
  const anchor2 = a.clone().add(wholeMonthDiff + (c ? -1 : 1), C.M)
  return +(-(wholeMonthDiff + ((b - anchor) / (c ? (anchor - anchor2) :
    (anchor2 - anchor)))) || 0)
}

const absFloor = n => (n < 0 ? Math.ceil(n) || 0 : Math.floor(n))

const prettyUnit = (u) => {
  const special = {
    M: C.M,
    y: C.Y,
    w: C.W,
    d: C.D,
    D: C.DATE,
    h: C.H,
    m: C.MIN,
    s: C.S,
    ms: C.MS,
    Q: C.Q
  }
  return special[u] || String(u || '').toLowerCase().replace(/s$/, '')
}

const isUndefined = s => s === undefined

const unusedStagingVariable = 'system-checks-test-staging'

const unusedGateTestVariableOne = 'quality-gates-notification-test-1'
const unusedGateTestVariableTwo = 'quality-gates-notification-test-2'
const unusedGateTestVariableThree = 'quality-gates-notification-test-3'
const unusedGateTestVariableFour = 'quality-gates-notification-test-4'
const unusedGateTestVariableFive = 'quality-gates-notification-test-5'
const unusedGateTestVariableSix = 'quality-gates-notification-test-6'
const unusedGateTestVariableSeven = 'quality-gates-notification-test-7'
const unusedGateTestVariableEight = 'quality-gates-notification-test-8'
const unusedGateTestVariableNine = 'quality-gates-notification-test-9'
const unusedGateTestVariableTen = 'quality-gates-notification-test-10'
const unusedGateTestVariableEleven = 'quality-gates-notification-test-11'
const unusedGateTestVariableTwelve = 'quality-gates-notification-test-12'
const unusedGateTestVariableThirteen = 'quality-gates-notification-test-13'
const unusedGateTestVariableFourteen = 'quality-gates-notification-test-14'
const unusedGateTestVariableFifteen = 'quality-gates-notification-test-15'
const unusedGateTestVariableSixteen = 'quality-gates-notification-test-16'
const unusedGateTestVariableSeventeen = 'quality-gates-notification-test-17'
const unusedGateTestVariableEighteen = 'quality-gates-notification-test-18'
const unusedGateTestVariableNineteen = 'quality-gates-notification-test-19'
const unusedGateTestVariableTwenty = 'quality-gates-notification-test-20'
const unusedGateTestVariableTwentyOne = 'quality-gates-notification-test-21'
const unusedGateTestVariableTwentyTwo = 'quality-gates-notification-test-22'
const unusedGateTestVariableTwentyThree = 'quality-gates-notification-test-23'

export default {
  s: padStart,
  z: padZoneStr,
  m: monthDiff,
  a: absFloor,
  p: prettyUnit,
  u: isUndefined,
  // Major Violation: Line exceeds maximum allowed characters (Line Too Long / Code Smell)
  longLine: () => 'This is an excessively long single line added intentionally to trigger a major violation in static code analysis tools because it exceeds line length thresholds by reaching more than two hundred characters without any line breaks or formatting.'
}
