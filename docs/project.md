# QObject

## Step 1 - DICTIONARY POOL

```sql
ID   VALUE
-----------------------------------------
1    "user1"
2    "user2"
3    "aurk"
4    "zoulou_awkijd"

5    "email"
6    "username"

7    "user1@exemple.com"
8    "user2@exemple.com"
9    "aurk@exemple.com"
10   "audi@gmail.com"

11   "user1"
12   "user2"
13   "aurk le best"
14   "Zoulou19_power"
```

## Step 2 - MERKLE TREE DES OBJETS

```js
hash = SHA256(type + child_hashes + values);
```

```ini
{
  "email": ID7,
  "username": ID11
}
→ HASH = h10
```

```ini
{
  "email": ID8,
  "username": ID12
}
→ HASH = h11
```

```ini
{
  "email": ID9,
  "username": ID13
}
→ HASH = h12
```

```ini
{
  "email": ID10,
  "username": ID14
}
→ HASH = h13
```

## Step 3 - STRUCTURED TABLES IN MODE "COLUMNAR"

```json
[
  {"user1": {…}},
  {"user2": {…}},
  {"aurk": {…}},
  {"zoulou_awkijd": {…}}
]
```

```ini
users.keys = [ID1, ID2, ID3, ID4]
```

```ini
users.hashes = [h10, h11, h12, h13]
```

```ini
users.email = [ID7, ID8, ID9, ID10]
```

```ini
users.username = [ID11, ID12, ID13, ID14]
```

## Step 4 - SKIP

## Step 5 - INDEX TABLE

```text
"user1"           → h10
"user2"           → h11
"aurk"            → h12
"zoulou_awkijd"   → h13
```

## Result - BINARY

```sql
+-------------------------------------------------------+
| QOBJ HEADER                                           |
|   magic: QOBJ                                         |
|   version: 1                                          |
|   flags: 0                                            |
+-------------------------------------------------------+
| DICTIONARY POOL                                       |
|   count = 14                                          |
|   [1]  "user1"                                        |
|   [2]  "user2"                                        |
|   [3]  "aurk"                                         |
|   [4]  "zoulou_awkijd"                                |
|   [5]  "email"                                        |
|   [6]  "username"                                     |
|   [7]  "user1@exemple.com"                            |
|   [8]  "user2@exemple.com"                            |
|   [9]  "aurk@exemple.com"                             |
|   [10] "audi@gmail.com"                               |
|   [11] "user1"                                        |
|   [12] "user2"                                        |
|   [13] "aurk le best"                                 |
|   [14] "Zoulou19_power"                               |
+-------------------------------------------------------+
| MERKLE TREE NODES                                     |
|   h10: {"email": ID7, "username": ID11}               |
|   h11: {"email": ID8, "username": ID12}               |
|   h12: {"email": ID9, "username": ID13}               |
|   h13: {"email": ID10, "username": ID14}              |
+-------------------------------------------------------+
| COLUMN STORAGE                                        |
|   column users.keys      = [1,2,3,4]                  |
|   column users.hashes    = [h10,h11,h12,h13]          |
|   column users.email     = [7,8,9,10]                 |
|   column users.username  = [11,12,13,14]              |
+-------------------------------------------------------+
| DIFF LOG (empty)                                      |
+-------------------------------------------------------+
| INDEX TABLE                                           |
|   "user1"         → h10                               |
|   "user2"         → h11                               |
|   "aurk"          → h12                               |
|   "zoulou_awkijd" → h13                               |
+-------------------------------------------------------+
```