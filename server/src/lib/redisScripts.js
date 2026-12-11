/**
 * Atomic OTP verification Lua script.
 * KEYS[1]: ncd:otp:{identifier}
 * ARGV[1]: expectedCodeHash (hex string)
 * ARGV[2]: maxAttempts (e.g. "5")
 *
 * Returns:
 *   "NOT_FOUND" - OTP missing or expired
 *   "LOCKED"    - attempts exceeded maxAttempts (key deleted)
 *   "OK"        - hash matched (key deleted for single use)
 *   "INVALID"   - hash did not match (attempts incremented)
 */
export const VERIFY_OTP_LUA = `
local key = KEYS[1]
local expected = ARGV[1]
local maxAttempts = tonumber(ARGV[2])

local codeHash = redis.call('HGET', key, 'codeHash')
if not codeHash then
  return 'NOT_FOUND'
end

local attempts = redis.call('HINCRBY', key, 'attempts', 1)
if attempts > maxAttempts then
  redis.call('DEL', key)
  return 'LOCKED'
end

local diff = 0
if #codeHash ~= #expected then
  diff = 1
else
  for i = 1, #codeHash do
    if string.byte(codeHash, i) ~= string.byte(expected, i) then
      diff = diff + 1
    end
  end
end

if diff == 0 then
  redis.call('DEL', key)
  return 'OK'
end

return 'INVALID'
`
