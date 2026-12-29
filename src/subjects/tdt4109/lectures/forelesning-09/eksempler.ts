// Programmene i forelesning 9. Lagt sammen av temaene som bruker dem. Testene i tests/tdt4109-python.test.mjs kjører dem i ekte Python.

export const PROGRAM = {
  tabell: `tabell = [[1, 2, 3], [4, 5, 6]]
print(tabell[1])
print(tabell[1][0])
print(len(tabell), len(tabell[0]))`,
  hverRad: `kast = [[5, 3, 4], [6, 6, 1], [2, 2, 3]]
for rad in kast:
    print(rad, sum(rad))`,
  alleVerdier: `kast = [[5, 3, 4], [6, 6, 1]]
antall = 0
for rad in kast:
    for k in rad:
        if k == 6:
            antall += 1
print(antall)`,
  snittPerRad: `data = [["Ali", 4, 6], ["Bo", 9, 3, 6]]
ut = []
for rad in data:
    navn = rad[0]
    tall = rad[1:]
    ut.append((navn, sum(tall) / len(tall)))
print(ut)`,
  byggTabell: `rader = []
for r in range(2):
    rad = []
    for k in range(3):
        rad.append(r * k)
    rader.append(rad)
print(rader)`,
  sammeRad: `t = [[0] * 2] * 2
t[0][0] = 5
print(t)`,
  prov10: `t = [[1, 2], [3], []]
t[1].append(4)
t[2] = t[0]
t[2][0] = 9
print(t, len(t[1]))`,
  rutenett: `m = [[3, 8, 1, 5], [7, 2, 9, 4], [6, 0, 2, 8]]

print(m[1])
print(m[1][2])
print(len(m), len(m[0]))`,
  kolonne: `m = [[3, 8, 1], [7, 2, 9], [6, 0, 2]]

kol = []
for rad in m:
    kol.append(rad[1])
print(kol)`,
  prov: `m = [[1, 2], [3, 4], [5, 6]]

print(m[2][0])
print(m[0][1])
print(m[-1][-1])`,
  lokker: `m = [[3, 8, 1], [7, 2, 9]]

antall = 0
for r in range(len(m)):
    for k in range(len(m[r])):
        if m[r][k] > 5:
            antall += 1
print(antall)`,
  verdier: `m = [[3, 8, 1], [7, 2, 9]]

sum = 0
for rad in m:
    for verdi in rad:
        sum += verdi
print(sum)`,
  sok: `m = [[3, 8, 1], [7, 2, 9]]

funnet = False
for rad in m:
    for verdi in rad:
        if verdi == 9:
            funnet = True
print(funnet)`,
  plass: `m = [[3, 8, 1], [7, 2, 9]]

funnet = None
for r in range(len(m)):
    for k in range(len(m[r])):
        if m[r][k] == 8:
            funnet = (r, k)
print(funnet)`,
  provLokker: `m = [[2, 4], [1, 3]]

teller = 0
for r in range(len(m)):
    for k in range(len(m[r])):
        if r == k:
            teller += m[r][k]
print(teller)`,
  provSok: `m = [[5, 0], [0, 7]]

funnet = 0
for rad in m:
    for verdi in rad:
        if verdi > 0:
            funnet += verdi
print(funnet)`,
  eksamen1: `tabell = [[1, 2, 3], [4, 5, 6]]

sum = 0
for rad in tabell:
    for k in range(len(rad)):
        if k != 1:
            sum += rad[k]
print(sum)`,
  eksamen2: `def beste_rad(m):
    beste = 0
    beste_sum = sum(m[0])
    for r in range(1, len(m)):
        if sum(m[r]) > beste_sum:
            beste = r
            beste_sum = sum(m[r])
    return beste

print(beste_rad([[1, 2], [5, 0], [3, 3]]))`,
} as const;
