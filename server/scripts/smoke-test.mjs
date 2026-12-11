import 'dotenv/config'

const BASE_URL = process.env.SMOKE_BASE_URL || `http://localhost:${process.env.PORT || 4000}/api/v1`

class CookieJar {
  constructor() {
    this.cookies = new Map()
  }

  capture(res) {
    const setCookies = res.headers.getSetCookie ? res.headers.getSetCookie() : []
    for (const raw of setCookies) {
      const [pair] = raw.split(';')
      const eqIdx = pair.indexOf('=')
      if (eqIdx === -1) continue
      const name = pair.slice(0, eqIdx).trim()
      const value = pair.slice(eqIdx + 1).trim()
      if (!value) {
        this.cookies.delete(name)
      } else {
        this.cookies.set(name, value)
      }
    }
  }

  headerFor(path) {
    const list = []
    for (const [name, value] of this.cookies.entries()) {
      if (name === 'ncd_rt' && !path.startsWith('/auth')) continue
      list.push(`${name}=${value}`)
    }
    return list.join('; ')
  }
}

async function request(jar, path, { method = 'GET', body } = {}) {
  const headers = {}
  const cookieHeader = jar ? jar.headerFor(path) : ''
  if (cookieHeader) headers.cookie = cookieHeader
  if (body !== undefined) headers['content-type'] = 'application/json'

  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  })

  if (jar) jar.capture(res)

  const text = await res.text()
  let json = null
  try {
    json = text ? JSON.parse(text) : null
  } catch {
    json = null
  }
  return { status: res.status, json }
}

const results = []
function record(name, passed, detail = '') {
  results.push({ name, passed, detail })
  console.log(`${passed ? 'PASS' : 'FAIL'} | ${name}${detail ? ` (${detail})` : ''}`)
  if (!passed) process.exitCode = 1
}

async function run() {
  const jar1 = new CookieJar()

  // 1. Health & Ready
  const health = await request(null, '/health')
  record('GET /health', health.status === 200 && health.json?.status === 'ok', `status=${health.status}`)

  const ready = await request(null, '/health/ready')
  record(
    'GET /health/ready',
    ready.status === 200 && ready.json?.postgres === 'up' && ready.json?.redis === 'up',
    `status=${ready.status}`,
  )

  const phone = `98${Math.floor(10000000 + Math.random() * 89999999)}`

  // 2. OTP Request
  const otpReq1 = await request(jar1, '/auth/otp/request', {
    method: 'POST',
    body: { identifier: phone },
  })
  record(
    'POST /auth/otp/request',
    otpReq1.status === 202 && Boolean(otpReq1.json?.devOtp),
    `status=${otpReq1.status}`,
  )

  // 3. Resend inside 30s refused
  const otpReqCooldown = await request(jar1, '/auth/otp/request', {
    method: 'POST',
    body: { identifier: phone },
  })
  record(
    'Resend inside 30s refused',
    otpReqCooldown.status === 429,
    `status=${otpReqCooldown.status}`,
  )

  // 4. Wrong code rejected
  const wrongVerify = await request(jar1, '/auth/otp/verify', {
    method: 'POST',
    body: { identifier: phone, code: '000000' === otpReq1.json?.devOtp ? '111111' : '000000' },
  })
  record('Wrong OTP code rejected', wrongVerify.status === 400, `status=${wrongVerify.status}`)

  // 5. Correct code logs in
  const goodVerify = await request(jar1, '/auth/otp/verify', {
    method: 'POST',
    body: { identifier: phone, code: otpReq1.json?.devOtp },
  })
  record(
    'Correct OTP code logs in',
    goodVerify.status === 200 && Boolean(goodVerify.json?.user?.id),
    `status=${goodVerify.status}`,
  )

  // 6. /users/me works
  const me = await request(jar1, '/users/me')
  record('GET /users/me', me.status === 200 && Boolean(me.json?.user?.id), `status=${me.status}`)

  // 7. /auth/sessions lists current session
  const sessions = await request(jar1, '/auth/sessions')
  record(
    'GET /auth/sessions lists current session',
    sessions.status === 200 && sessions.json?.sessions?.some((s) => s.current === true),
    `count=${sessions.json?.sessions?.length}`,
  )

  // 8. Refresh rotates & reusing OLD refresh token revokes family
  const oldRefreshToken = jar1.cookies.get('ncd_rt')
  const refreshed = await request(jar1, '/auth/refresh', { method: 'POST' })
  const newRefreshToken = jar1.cookies.get('ncd_rt')
  record(
    'POST /auth/refresh rotates token',
    refreshed.status === 200 && Boolean(newRefreshToken) && newRefreshToken !== oldRefreshToken,
    `status=${refreshed.status}`,
  )

  const reuseJar = new CookieJar()
  reuseJar.cookies.set('ncd_rt', oldRefreshToken)
  const reuseRes = await request(reuseJar, '/auth/refresh', { method: 'POST' })
  const afterReuseWithNew = await request(jar1, '/auth/refresh', { method: 'POST' })
  record(
    'Reusing OLD refresh token fails & revokes family',
    reuseRes.status === 401 && afterReuseWithNew.status === 401,
    `reuse=${reuseRes.status}, family=${afterReuseWithNew.status}`,
  )

  // 9. Logout then /users/me is 401
  const jar2 = new CookieJar()
  const email = `smoke-${Date.now()}@example.com`
  const otpReq2 = await request(jar2, '/auth/otp/request', {
    method: 'POST',
    body: { identifier: email },
  })
  await request(jar2, '/auth/otp/verify', {
    method: 'POST',
    body: { identifier: email, code: otpReq2.json?.devOtp },
  })
  const logoutRes = await request(jar2, '/auth/logout', { method: 'POST' })
  const meAfterLogout = await request(jar2, '/users/me')
  record(
    'Logout then /users/me is 401',
    logoutRes.status === 204 && meAfterLogout.status === 401,
    `logout=${logoutRes.status}, me=${meAfterLogout.status}`,
  )

  // 10. 6th wrong attempt locks OTP
  const lockEmail = `lock-${Date.now()}@example.com`
  const lockOtpReq = await request(new CookieJar(), '/auth/otp/request', {
    method: 'POST',
    body: { identifier: lockEmail },
  })
  const wrongCode = lockOtpReq.json?.devOtp === '123456' ? '654321' : '123456'
  for (let i = 0; i < 5; i += 1) {
    await request(new CookieJar(), '/auth/otp/verify', {
      method: 'POST',
      body: { identifier: lockEmail, code: wrongCode },
    })
  }
  const sixthAttempt = await request(new CookieJar(), '/auth/otp/verify', {
    method: 'POST',
    body: { identifier: lockEmail, code: wrongCode },
  })
  record(
    '6th wrong OTP attempt locks OTP',
    sixthAttempt.status === 429,
    `status=${sixthAttempt.status}`,
  )

  // 11. Admin login wrong password x5 locks admin
  const fakeAdminEmail = `admin-lock-${Date.now()}@nocapdeals.in`
  for (let i = 0; i < 5; i += 1) {
    await request(new CookieJar(), '/auth/admin/login', {
      method: 'POST',
      body: { email: fakeAdminEmail, password: 'WrongPassword123!' },
    })
  }
  const sixthAdmin = await request(new CookieJar(), '/auth/admin/login', {
    method: 'POST',
    body: { email: fakeAdminEmail, password: 'WrongPassword123!' },
  })
  record(
    'Admin login wrong password x5 locks admin',
    sixthAdmin.status === 429,
    `status=${sixthAdmin.status}`,
  )

  // 12. Logout-all kills a second session instantly
  const s1 = new CookieJar()
  const s2 = new CookieJar()
  const multiEmail = `multi-${Date.now()}@example.com`
  const r1 = await request(s1, '/auth/otp/request', {
    method: 'POST',
    body: { identifier: multiEmail },
  })
  await request(s1, '/auth/otp/verify', {
    method: 'POST',
    body: { identifier: multiEmail, code: r1.json?.devOtp },
  })

  // Wait? Or use phone for s2? Same user can log in via admin or wait — actually we can use phone+email or wait 30s?
  // Better: if SEED_ADMIN_EMAIL & SEED_ADMIN_PASSWORD are set, test logout-all with 2 admin sessions!
  if (process.env.SEED_ADMIN_EMAIL && process.env.SEED_ADMIN_PASSWORD) {
    const a1 = new CookieJar()
    const a2 = new CookieJar()
    await request(a1, '/auth/admin/login', {
      method: 'POST',
      body: { email: process.env.SEED_ADMIN_EMAIL, password: process.env.SEED_ADMIN_PASSWORD },
    })
    await request(a2, '/auth/admin/login', {
      method: 'POST',
      body: { email: process.env.SEED_ADMIN_EMAIL, password: process.env.SEED_ADMIN_PASSWORD },
    })
    const logoutAll = await request(a1, '/auth/logout-all', { method: 'POST' })
    const a2Me = await request(a2, '/users/me')
    record(
      'Logout-all kills second session instantly',
      logoutAll.status === 204 && a2Me.status === 401,
      `logoutAll=${logoutAll.status}, secondSessionMe=${a2Me.status}`,
    )
  } else {
    record(
      'Logout-all kills second session instantly',
      false,
      'SEED_ADMIN_EMAIL / SEED_ADMIN_PASSWORD not set in env',
    )
  }
}

run().catch((err) => {
  console.error('Smoke test crashed:', err)
  process.exit(1)
})
