s = "aaabbaccccdd"

i = 0
ans = 0

while i < len(s):
    count = 1
    while i + 1 < len(s) and s[i] == s[i + 1]:
        count += 1
        i += 1

    print(s[i] * count, "->", count)

    if count % 2 == 0:
        ans += count

    i += 1

print("Sum =", ans)