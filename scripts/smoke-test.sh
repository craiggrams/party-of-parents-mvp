#!/bin/bash
# Smoke test for staging/preview deployments
# Usage: ./scripts/smoke-test.sh <base-url>

BASE_URL="${1:-https://party-of-parents.vercel.app}"
PASS=0
FAIL=0

check() {
  local path="$1"
  local expected="$2"
  local status=$(curl -s -o /dev/null -w "%{http_code}" "$BASE_URL$path")
  if [ "$status" = "$expected" ]; then
    echo "PASS $path ($status)"
    PASS=$((PASS + 1))
  else
    echo "FAIL $path (got $status, expected $expected)"
    FAIL=$((FAIL + 1))
  fi
}

echo "Testing $BASE_URL"
echo "---"

check "/" 200
check "/login" 200
check "/feed" 200
check "/groups" 200
check "/network" 200
check "/events" 200
check "/resources" 200
check "/api/health" 200

echo "---"
echo "Passed: $PASS  Failed: $FAIL"

if [ "$FAIL" -gt 0 ]; then
  exit 1
fi
