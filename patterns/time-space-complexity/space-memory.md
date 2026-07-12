### To master space/memory calculations like a pro, you just need a **mental cheat‑sheet + practice**. Here’s the streamlined way:

### 🔑 Core Formula
```js
/* Space (bytes) = number_of_elements × size_per_element */
// space(bytes) = 10^5(1 lakh) * 8(bytes) = 800,000 bytes = 0.8 MB (≈0.76 MiB).
```

### 🚀 Quick Conversion One‑liners
- **To MB (decimal):**  
  \[
  \text{MB} = \frac{\text{bytes}}{10^6}
  \]

- **To MiB (binary):**  
  \[
  \text{MiB} = \frac{\text{bytes}}{2^{20}} \;=\; \frac{\text{bytes}}{1{,}048{,}576}
  \]

---

### ⚡ Example
```js
/* 
- if we want double the elements then we have to multiply with 2: 
2*10^5 elements × 8 bytes = 1.6*10^6 bytes
   = 1.6 MB (decimal) ≈ 1.53 MiB (binary) */
```

### 🧠 How to Master
- Memorize **common sizes**: int = 4B, double = 8B, char = 1B.  
- Always multiply count × size.  
- Convert to MB/MiB using the formulas above.  
- Practice with random values until it feels natural.  

