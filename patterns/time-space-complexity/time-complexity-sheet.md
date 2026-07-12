
### 🔑 Core Idea
Complexity tells you **how work grows with input size (n)**. To “think in numbers,” just **plug in n** and estimate.

---

### 🚀 Quick Conversion One‑liners
- **O(1):** Constant → always ≈ 1 step.  
- **O(log n):** For n = 1e6 → ≈ 20 steps (since log₂(1,000,000) ≈ 20).  
- **O(n):** For n = 1e6 → ≈ 1,000,000 steps.  
- **O(n log n):** For n = 1e6 → ≈ 20,000,000 steps.  
- **O(n²):** For n = 1e3 → ≈ 1,000,000 steps.  
- **O(2^n):** For n = 20 → ≈ 1,048,576 steps (already huge).  

---

### ⚡ Interview‑ready Formula
```js
/* Steps ≈ f(n) where f is complexity.
   Plug in n to get rough count.
   Compare counts to see feasibility. */
```

---

### 🧠 How to Master
- Memorize **log values**: log₂(1e3) ≈ 10, log₂(1e6) ≈ 20.  
- Practice plugging in n for common complexities.  
- Always sanity‑check: if steps > 1e9, it’s impractical.  
- Use this numeric intuition to argue trade‑offs in interviews.  

---


| Complexity | n = 1e3 | n = 1e6 | n = 1e9 |
|------------|---------|---------|---------|
| **O(1)**   | 1       | 1       | 1       |
| **O(log n)** | ~10    | ~20    | ~30    |
| **O(n)**   | 1,000   | 1,000,000 | 1,000,000,000 |
| **O(n log n)** | ~10,000 | ~20,000,000 | ~30,000,000,000 |
| **O(n²)**  | 1,000,000 | 1,000,000,000,000 | 1e18 (impossible) |

---

### 🔑 How to use this
- Plug in **n** and complexity → get rough step counts.  
- Compare against practical limits:  
  - < 1e7 steps → usually fine.  
  - ~1e9 steps → borderline.  
  - > 1e12 steps → impractical.  


### Here’s your **space complexity quick‑reference table** (assuming `int = 4 bytes` per element):

| Complexity | n = 1e3 | n = 1e6 | n = 1e9 |
|------------|---------|---------|---------|
| **O(1)**   | ~4 bytes | ~4 bytes | ~4 bytes |
| **O(n)**   | 4,000 bytes ≈ 4 KB | 4,000,000 bytes ≈ 4 MB | 4,000,000,000 bytes ≈ 4 GB |
| **O(n²)**  | 4,000,000 bytes ≈ 4 MB | 4,000,000,000,000 bytes ≈ 4 TB | 4,000,000,000,000,000,000 bytes ≈ 4 EB (impossible) |

---

### 🔑 How to use this
- **O(1):** negligible space.  
- **O(n):** scales linearly → easy to estimate (n × 4 bytes).  
- **O(n²):** explodes quickly → impractical beyond small n.  


### Here’s your **combined cheat‑sheet (time + space side‑by‑side)** — super compact, interview‑ready:

| Complexity | Time (steps) n=1e3 | n=1e6 | n=1e9 | Space (int=4B) n=1e3 | n=1e6 | n=1e9 |
|------------|--------------------|-------|-------|-----------------------|-------|-------|
| **O(1)**   | 1                  | 1     | 1     | ~4 B                  | ~4 B  | ~4 B  |
| **O(log n)** | ~10              | ~20   | ~30   | —                     | —     | —     |
| **O(n)**   | 1,000              | 1,000,000 | 1,000,000,000 | ~4 KB | ~4 MB | ~4 GB |
| **O(n log n)** | ~10,000        | ~20,000,000 | ~30,000,000,000 | — | — | — |
| **O(n²)**  | 1,000,000          | 1,000,000,000,000 | 1e18 (impossible) | ~4 MB | ~4 TB | ~4 EB (impossible) |

---

### 🔑 How to use this
- **Time side:** plug in n → get rough step counts.  
- **Space side:** multiply n × 4 bytes → convert to KB/MB/GB.  
- **Rule of thumb:**  
  - < 1e7 steps or < 1 GB space → usually fine.  
  - ~1e9 steps or ~TB space → borderline.  
  - > 1e12 steps or > EB space → impractical.  
