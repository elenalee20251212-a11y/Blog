---
title: PDE HW9 解答
date: 2026-12-30
tags:
category: mathematics/analysis-topology/pde-note
order: 28
---

# PDE HW9 精讲与解答（勒让德变换、Hopf–Lax 公式与守恒律）

阅读说明：本文不预设读过第七章讲义，也不在开头堆砌抽象框架，而是直接从每道具体作业题出发。每题先说明背后的**一般结果**与**本题特例**，就地封装必需的简洁公式与记忆锚点，再在分步解答中逐一讲清每步在做什么、推广到一般情形时对应什么及其数学意义。

---

## 第 1 题：两类典型哈密顿量的勒让德变换

### 原题

1. Recall for $H : \mathbb{R}^n \to \mathbb{R}$ convex with superlinear growth, its convex dual (Legendre transform) is given by
   $$L(q) := H^*(q) = \sup_{p \in \mathbb{R}^n}\{p\cdot q - H(p)\},$$
   where $p\cdot q = p_1 q_1 + \cdots + p_n q_n$ is the dot product in $\mathbb{R}^n$.

   **(a)** [5 points] Show that if $H(p) = \frac{1}{r}|p|^r$, $r \in (1, \infty)$, then $L(q) = \frac{1}{s}|q|^s$, with $r^{-1} + s^{-1} = 1$.

   **(b)** [5 points] Let
   $$H(p) = \frac{1}{2}\sum_{i, j=1}^n a_{ij} p_i p_j + \sum_{i=1}^n b_i p_i,$$
   where $A = (a_{ij})$ is symmetric, positive definite. Compute $L(q)$.

**[Total for Question 1: 10 points]**

### 一般结果与本题特例

**一般结果**：**凸共轭（Legendre–Fenchel 变换）$H^*(q) = \sup_p\{p\cdot q - H(p)\}$ 的几何本质与稳妥计算法**。几何上，斜率为 $q$ 的仿射函数 $p \mapsto p\cdot q - c$ 整个落在 $H$ 下方等价于 $c \ge p\cdot q - H(p)$（$\forall p$），把这张超平面往上顶到刚好贴住 $H$ 时，最小的截距参数 $c$ 正是 $H^*(q)$（**下方支撑超平面的负截距**）。实际计算 $H^*(q)$ 时，最简洁且零漏洞的通用方法是**“全局上界不等式 + 显式构造取等点 $p_*$（由驻点方程 $\nabla H(p_*) = q$ 猜出）”**，比“逐分量求偏导再验二阶 Hessian 负定”省事得多。

**本题特例**：PDE 与变分法里最高频的两类哈密顿量——（a）共轭幂函数 $\frac{1}{r}|p|^r \leftrightarrow \frac{1}{s}|q|^s$（$r = s = 2$ 即第 5 题 Burgers 方程用到的 $\frac{1}{2}|p|^2 \leftrightarrow \frac{1}{2}|q|^2$）；（b）一般对称正定二次型 $\frac{1}{2}p^{\mathsf{T}}Ap + b^{\mathsf{T}}p$（对应带漂移与各向异性质量矩阵的动能）。

### 分步解答（附每步意义与推广）

**（a）Cauchy–Schwarz 化标量 + 标量 Young 上界 + 构造取等点 $p_* = |q|^{s-2}q$。**

先 2 行自证标量 Young 不等式：对任意 $a, b \ge 0$ 与满足 $r^{-1} + s^{-1} = 1$ 的 $r, s \in (1, \infty)$，有 $ab \le \frac{1}{r}a^r + \frac{1}{s}b^s$。（当 $a = 0$ 或 $b = 0$ 时显然；当 $a, b > 0$ 时由 $\ln$ 的凹性得 $\ln(ab) = \frac{1}{r}\ln(a^r) + \frac{1}{s}\ln(b^s) \le \ln(\frac{1}{r}a^r + \frac{1}{s}b^s)$，两边取指数即得。）

第一步证上界：对任意 $p, q \in \mathbb{R}^n$，依次套用 Cauchy–Schwarz 与 Young 不等式：
$$p\cdot q - \frac{1}{r}|p|^r \le |p|\,|q| - \frac{1}{r}|p|^r \le \frac{1}{s}|q|^s,$$
对 $p \in \mathbb{R}^n$ 取上确界得 $L(q) \le \frac{1}{s}|q|^s$。

第二步构造取等点证下界：若 $q = 0$ 取 $p_* = 0$ 显然取等；若 $q \ne 0$，由取等条件“$p$ 与 $q$ 同向且 $|p|^{r-1} = |q|$（即 $\nabla H(p_*) = q$）”取 $p_* := |q|^{s - 2}q$。因 $r^{-1} + s^{-1} = 1 \implies r(s - 1) = s$，直接算得 $p_*\cdot q = |q|^s$ 且 $|p_*|^r = |q|^{r(s - 1)} = |q|^s$，于是
$$p_*\cdot q - \frac{1}{r}|p_*|^r = \left(1 - \frac{1}{r}\right)|q|^s = \frac{1}{s}|q|^s.$$
故 $L(q) = \frac{1}{s}|q|^s$。$\square$

*(意义与推广：标量 Young 不等式本身正是一维 $H(p) = \frac{1}{r}|p|^r$ 的 Fenchel–Young 不等式 $pq \le H(p) + H^*(q)$！而若题目把 $H(p)$ 乘以系数 $\alpha > 0$（即 $\widetilde{H}(p) = \alpha H(p)$），只需记住缩放律 $(\alpha H)^*(q) = \alpha H^*(q/\alpha)$，立刻读出 $\frac{\alpha}{s}|q/\alpha|^s = \frac{1}{s\alpha^{s-1}}|q|^s$。)*

**（b）写成矩阵形式，令 $p_* = A^{-1}(q - b)$ 直接矩阵配方。**

记列向量 $p, q, b \in \mathbb{R}^n$，则 $H(p) = \frac{1}{2}p^{\mathsf{T}} A p + b^{\mathsf{T}} p$。因 $A$ 对称正定，故 $A^{-1}$ 存在且对称正定。由驻点方程 $\nabla H(p_*) = A p_* + b = q$，令 $p_* := A^{-1}(q - b)$（即 $q - b = A p_*$）。利用 $A$ 的对称性直接配方：
$$\begin{aligned}
p\cdot q - H(p) &= p^{\mathsf{T}}(q - b) - \frac{1}{2}p^{\mathsf{T}} A p \\
&= p^{\mathsf{T}} A p_* - \frac{1}{2}p^{\mathsf{T}} A p = \frac{1}{2}p_*^{\mathsf{T}} A p_* - \frac{1}{2}(p - p_*)^{\mathsf{T}} A (p - p_*).
\end{aligned}$$
因 $A$ 正定，第二项恒 $\le 0$ 且当且仅当 $p = p_*$ 时取 $0$，故全局最大值为
$$L(q) = \frac{1}{2}p_*^{\mathsf{T}} A p_* = \frac{1}{2}(q - b)^{\mathsf{T}} A^{-1}(q - b) = \frac{1}{2}\sum_{i, j=1}^n (A^{-1})_{ij}(q_i - b_i)(q_j - b_j). \quad \square$$

*(意义与推广：矩阵配方一举绕开了逐分量求导与二阶判别，直接同时给出上界与唯一极大点。若考试在 $H(p)$ 后再加常数项 $+c$，由定义 $(H + c)^*(q) = H^*(q) - c$ 直接减去 $c$ 即可。)*

---

## 第 2 题：次微分与 Fenchel–Young 等式的等价性

### 原题

2. [10 points] Let $H : \mathbb{R} \to \mathbb{R}$ be convex and $L = H^*$. We say $q \in \partial H(p)$, if
   $$H(r) \ge H(p) + q\cdot(r - p), \qquad \forall r \in \mathbb{R}.$$
   Show that
   $$q \in \partial H(p) \iff p \in \partial L(q) \iff p\cdot q = H(p) + L(q).$$

**[Total for Question 2: 10 points]**

### 一般结果与本题特例

**一般结果**：**凸分析的 Fenchel–Rockafellar 次微分对偶定理**。对任意下半连续真凸函数 $H$（在任意维数 $\mathbb{R}^n$ 上同理成立），三条看似不同的陈述完全等价——“$q$ 是 $H$ 在 $p$ 处的支撑斜率（$q \in \partial H(p)$）”、“$p$ 是共轭函数 $L = H^*$ 在 $q$ 处的支撑斜率（$p \in \partial L(q)$）”、“$(p, q)$ 让 Fenchel–Young 不等式 $H(p) + L(q) \ge p\cdot q$ 取等”。当 $H, L$ 光滑严格凸时，这正是经典分析力学中动量–速度互逆关系 $q = \nabla H(p) \iff p = \nabla L(q)$ 的无光滑性推广！

**本题特例**：一维有限凸函数 $H: \mathbb{R} \to \mathbb{R}$。需要格外注意：**本题既未假定 $H$ 可微，也未假定 $H$ 超线性增长**（例如 $H(p) = |p|$ 时，$|q| > 1$ 处有 $L(q) = +\infty$），因此必须小心处理 $L(q) = +\infty$ 的情形，并在不依赖超线性假设下自证一维双对偶 $L^* = H$。

### 分步解答（附每步意义与推广）

几何直观清晰明了：由第 1 题，$H^*(q)$ 是斜率为 $q$ 的最高下方支撑线的负截距，故该支撑线恰好在点 $p$ 处贴住 $H$（即 $q \in \partial H(p)$），等价于截距取到最大值 $pq - H(p) = L(q)$。严格证明以 $pq = H(p) + L(q)$ 为枢纽分两步完成：

**第一步：通过变量分离与 Fenchel–Young 不等式，证明 $q \in \partial H(p) \iff pq = H(p) + L(q)$。**

将次微分定义移项，把变量 $r$ 与固定点 $p$ 分到不等号两侧：
$$q \in \partial H(p) \iff \forall r \in \mathbb{R},\ qr - H(r) \le pq - H(p) \iff L(q) = \sup_{r \in \mathbb{R}}\{qr - H(r)\} \le pq - H(p).$$
另一方面，由 $L(q) = \sup_{r \in \mathbb{R}}\{qr - H(r)\}$ 的定义直接取 $r = p$，永远成立 **Fenchel–Young 不等式** $L(q) \ge pq - H(p)$。因此 $L(q) \le pq - H(p)$ 精确等价于等式 $pq = H(p) + L(q)$（且该等式自动蕴含 $L(q) < \infty$）。

*(意义与推广：这一步只用到了 $\sup$ 的定义和移项，**对任意维数 $\mathbb{R}^n$、任意函数（甚至不要求凸性）都一字不差地成立**！)*

**第二步：4 行自证一维双对偶 $L^* = H$，再对称翻转证 $p \in \partial L(q) \iff pq = H(p) + L(q)$。**

先证 $L$ 不恒为 $+\infty$ 且 $L^*(p) = H(p)$（$\forall p \in \mathbb{R}$）：对任意 $p \in \mathbb{R}$，因 $H: \mathbb{R} \to \mathbb{R}$ 凸，差商 $\frac{H(r) - H(p)}{r - p}$ 关于 $r$ 单调递增，故左右导数有限且 $H'_-(p) \le H'_+(p)$；任取 $a \in [H'_-(p), H'_+(p)]$ 即满足 $a \in \partial H(p)$。由第一步得 $L(a) = ap - H(p) < \infty$，故 $L$ 不恒为 $+\infty$，同时
$$L^*(p) := \sup_{r \in \mathbb{R}}\{pr - L(r)\} \ge ap - L(a) = H(p).$$
反向由 Fenchel–Young 不等式恒有 $pr - L(r) \le H(p)$（$\forall r \in \mathbb{R}$），取上确界得 $L^*(p) \le H(p)$，从而 $L^*(p) = H(p)$。

现在完成等价性证明：因 $L$ 不恒为 $+\infty$，当 $L(q) = +\infty$ 时，定义 $L(r) \ge L(q) + p(r - q)$ 对使 $L(r) < \infty$ 的点不成立，故 $p \in \partial L(q)$ 与 $pq = H(p) + L(q)$ 同时不成立。当 $L(q) < \infty$ 时，将第一步对 $L$ 对称走一遍并代入 $L^*(p) = H(p)$：
$$p \in \partial L(q) \iff \forall r \in \mathbb{R},\ pr - L(r) \le pq - L(q) \iff H(p) = L^*(p) \le pq - L(q) \iff pq = H(p) + L(q)$$
（最后一步再次结合 Fenchel–Young 不等式 $H(p) + L(q) \ge pq$）。综合两步证毕。$\square$

*(意义与推广：推广到高维 $\mathbb{R}^n$ 时，只需把“一维左右导数间取支撑斜率 $a \in \partial H(p)$”替换成高维凸函数的支撑超平面存在性（Hahn–Banach 分离定理），即得一般的 **Fenchel–Moreau 双对偶定理** $H^{**} = H$，其余步骤丝毫不改。)*

---

## 第 3 题：Hopf–Lax 解的 $L^\infty$ 压缩性

### 原题

3. [10 points] Use the Hopf–Lax formula to show that, if $u^i$, $i = 1, 2$, solve
   $$\begin{cases}
   u_t^i + H(\partial_x u^i) = 0, & (0, \infty) \times \mathbb{R}, \\
   u^i = g^i, & \{t = 0\} \times \mathbb{R},
   \end{cases}$$
   then the $L^\infty$-contraction holds
   $$\sup_{x \in \mathbb{R}} |u^1(t, x) - u^2(t, x)| \le \sup_{x \in \mathbb{R}} |g^1(x) - g^2(x)|, \qquad t > 0.$$

**[Total for Question 3: 10 points]**

### 一般结果、本题特例与记忆锚点

**一般结果**：**一阶非线性 Hamilton–Jacobi 方程粘性解的比较原理与 $L^\infty$ 非扩张稳定性**。和 HW6 第 1 题佩龙解完全同构：凡是演化算子 $g \mapsto S(t)g$ 同时具备**保序性**与**加常数平移不变性**，就必然满足最大模压缩 $\|S(t)g^1 - S(t)g^2\|_{L^\infty} \le \|g^1 - g^2\|_{L^\infty}$，保证初值的微小测量误差绝不会随时间放大。

**本题特例**：一维自治凸哈密顿量方程 $u_t + H(u_x) = 0$（$H$ 凸且超线性增长，$L = H^*$）的 **Hopf–Lax 显式解**：
$$u(t, x) = \inf_{y \in \mathbb{R}}\left\{t L\!\left(\frac{x - y}{t}\right) + g(y)\right\} \qquad (t > 0,\ x \in \mathbb{R}).$$
*(2 行记忆锚点：原始变分是对所有终点 $\gamma(t) = x$ 的曲线极小化作用量 $\int_0^t L(\dot\gamma)\,ds + g(\gamma(0))$；固定起点 $y = \gamma(0)$ 后，由 $L$ 凸和 Jensen 不等式有 $\frac{1}{t}\int_0^t L(\dot\gamma)\,ds \ge L(\frac{x - y}{t})$，匀速直线最省作用量，无穷维路径变分瞬间退化成对起点 $y$ 的一维下确界！)*

### 分步解答（附每步意义与推广）

**第一步：用 $\inf$ 的保序性与加常数外提性质，导出单边点态界 $u^1 \le u^2 + M$。**

记 $M := \sup_{y \in \mathbb{R}}|g^1(y) - g^2(y)|$（若 $M = +\infty$ 则结论平凡成立；下设 $M < \infty$）。对任意 $t > 0$ 与 $x, y \in \mathbb{R}$，由 $g^1(y) \le g^2(y) + M$ 及 Hopf–Lax 公式的定义有
$$u^1(t, x) \le t L\!\left(\frac{x - y}{t}\right) + g^1(y) \le t L\!\left(\frac{x - y}{t}\right) + g^2(y) + M.$$
固定 $(t, x)$ 对右端关于 $y \in \mathbb{R}$ 取下确界（常数 $M$ 直接提到 $\inf$ 之外），得
$$u^1(t, x) \le \inf_{y \in \mathbb{R}}\left\{t L\!\left(\frac{x - y}{t}\right) + g^2(y)\right\} + M = u^2(t, x) + M.$$

**第二步：对称交换 $u^1, u^2$ 并对 $x \in \mathbb{R}$ 取上确界。**

交换 $1, 2$ 对称得 $u^2(t, x) \le u^1(t, x) + M$，合并即 $|u^1(t, x) - u^2(t, x)| \le M$（$\forall x \in \mathbb{R}$）。最后对 $x \in \mathbb{R}$ 取上确界即证：
$$\sup_{x \in \mathbb{R}} |u^1(t, x) - u^2(t, x)| \le \sup_{x \in \mathbb{R}} |g^1(x) - g^2(x)|, \qquad t > 0. \quad \square$$

*(意义与推广：注意整个证明甚至没有用到 $L$ 的具体表达式！把 $\mathbb{R}$ 换成任意高维 $\mathbb{R}^n$、把 $tL(\frac{x-y}{t})$ 换成任意与初值 $g$ 无关的代价核 $K(t, x, y)$，证明一字不改，背后依赖的纯粹是 $\inf$ 算子的保序性与加常数不变性。)*

---

## 第 4 题：守恒律弱解的质量守恒

### 原题

4. [10 points] (Conservation law) Assume that $H(0) = 0$ and $u \in \mathcal{C}_c([0, \infty) \times \mathbb{R})$ is a weak solution to
   $$u_t + \bigl(H(u)\bigr)_x = 0, \qquad u(0, x) = g(x),$$
   that is, for every $v \in \mathcal{C}_c^\infty([0, \infty) \times \mathbb{R})$,
   $$\int_{\mathbb{R}} dx \int_0^\infty dt\,\bigl[u v_t + H(u) v_x\bigr] + \int_{\mathbb{R}} g(x)v(0, x)\,dx = 0.$$
   Show that
   $$\int_{-\infty}^\infty u(\cdot, t)\,dx = \text{constant},$$
   and identify the constant.
   *Hint:* take $v(t, x) = \phi(t)\chi(x)$ where $\chi(x) \approx \mathbb{1}_{[-R, R]}(x)$ for sufficiently large $R$.

**[Total for Question 4: 10 points]**

### 一般结果与本题特例

**一般结果**：**双曲守恒律 $u_t + \operatorname{div} F(u) = 0$（$F(0) = 0$）弱解的全局质量守恒定律**。对光滑解，直接对空间积分即可由散度定理消去 $\operatorname{div} F(u)$ 得 $\frac{d}{dt}\int u\,dx = 0$；而在实际双曲守恒律中解常出现激波不再可微，只能满足积分弱形式。本题展示了如何借光滑空间截断与时间原函数测试技巧，在**完全不对 $u$ 求导**的情况下严格证明总质量 $M(t) = \int u(t, x)\,dx$ 恒等于初始总质量 $\int g(x)\,dx$（也是下一题考场验算多激波终极位置的利器）。

**本题特例**：一维守恒律 $u_t + (H(u))_x = 0$（$H(0) = 0$）的紧支连续弱解 $u \in C_c([0, \infty) \times \mathbb{R})$。

### 分步解答（附每步意义与推广）

*(注：题干末行写作 $u(\cdot, t)$，与前文 $u(0, x) = g(x)$ 的自变量次序相反；下文统一记为 $u(t, x)$。)*

**第一步：取分离变量测试函数 $v(t, x) = \phi(t)\chi(x)$，借空间光滑截断与 $H(0) = 0$ 消去通量项。**

因 $u \in C_c([0, \infty) \times \mathbb{R})$ 紧支，存在 $R > 0$ 使对一切 $t \ge 0$ 与 $|x| \ge R$ 均有 $u(t, x) = 0$（特别地 $|x| \ge R$ 时 $g(x) = u(0, x) = 0$）。记总质量 $M(t) := \int_{-\infty}^\infty u(t, x)\,dx = \int_{-R}^R u(t, x)\,dx$（关于 $t \in [0, \infty)$ 连续）及初始总质量 $C := \int_{-\infty}^\infty g(x)\,dx$。

取光滑截断函数 $\chi \in C_c^\infty(\mathbb{R})$ 满足 $\chi \equiv 1$ 于 $[-R, R]$（将 $\mathbb{1}_{[-R - 1/2, R + 1/2]}$ 与半径 $\frac{1}{4}$ 的标准磨光核卷积即可得到）。对任意 $\phi \in C_c^\infty([0, \infty))$，令 $v(t, x) := \phi(t)\chi(x) \in C_c^\infty([0, \infty) \times \mathbb{R})$：

- 当 $|x| \le R$ 时 $\chi'(x) = 0$；当 $|x| > R$ 时 $u(t, x) = 0$，由 $H(0) = 0$ 得 $H(u(t, x)) = 0$，故处处有 $H(u)v_x = H(u)\phi(t)\chi'(x) \equiv 0$；
- 同理处处有 $u(t, x)\chi(x) = u(t, x)$ 与 $g(x)\chi(x) = g(x)$。

代入弱解方程并由 Fubini 定理先对 $x$ 积分，二维弱方程立即塌缩为一维积分等式：
$$\int_0^\infty M(t)\phi'(t)\,dt + C\phi(0) = 0, \qquad \forall \phi \in C_c^\infty([0, \infty)).$$
再因 $\phi$ 紧支有 $\phi(0) = -\int_0^\infty \phi'(t)\,dt$，合并为
$$\int_0^\infty \bigl(M(t) - C\bigr)\phi'(t)\,dt = 0, \qquad \forall \phi \in C_c^\infty([0, \infty)).$$

*(意义与推广：这是对弱解做“全空间积分”的标准翻译法——不能直接取 $\chi \equiv 1$（非紧支不合法），便改取包住支集的光滑截断 $\chi$；关键假设 $H(0) = 0$ 正是为了让 $\chi'$ 的非零过渡带与 $H(u)$ 的支集彻底错开。推广到高维 $u_t + \operatorname{div} F(u) = 0$ 时，只需把 $\chi$ 换成在大球 $B_R(0)$ 上恒为 $1$ 的径向光滑截断，同样彻底消去 $F(u)\cdot\nabla\chi$！)*

**第二步：构造原函数 $\phi(t) = -\int_t^\infty \psi(s)\,ds$，一步同时证明 $M(t)$ 为常数并锁定常数值 $C$。**

注意弱解允许测试函数 $\phi \in C_c^\infty([0, \infty))$ 在 $t = 0$ 处**非零**！任取 $\psi \in C_c^\infty(0, \infty)$（设 $\operatorname{supp}\psi \subset [a, b] \subset (0, \infty)$），定义
$$\phi(t) := -\int_t^\infty \psi(s)\,ds \qquad (t \ge 0).$$
当 $t \ge b$ 时 $\phi(t) = 0$，当 $0 \le t \le a$ 时 $\phi(t) = -\int_a^b \psi(s)\,ds$ 为常数，故 $\phi \in C_c^\infty([0, \infty))$ 合法且 $\phi'(t) = \psi(t)$。代入第一步的等式，立得
$$\int_0^\infty \bigl(M(t) - C\bigr)\psi(t)\,dt = 0, \qquad \forall \psi \in C_c^\infty(0, \infty).$$
因 $M(t) - C$ 连续，由变分法基本引理得 $M(t) \equiv C$ 于 $(0, \infty)$；再由 $t = 0$ 处的连续性即证
$$\int_{-\infty}^\infty u(t, x)\,dx \equiv \int_{-\infty}^\infty g(x)\,dx \qquad (\forall t \ge 0).$$

*(意义与推广：若只把 $\phi$ 限制在 $C_c^\infty(0, \infty)$ 上，还只能证出 $M(t)$ 为常数，之后还得再用逼近阶跃函数的办法去识别这个常数等于 $C$；而把 $C\phi(0)$ 并进积分再取 $\phi(t) = -\int_t^\infty \psi(s)\,ds$，一招直接把“常值”与“初值匹配”合并完成，极为干净。附注：若严格按 $u \in C_c([0, \infty) \times \mathbb{R})$ 要求时间也紧支，则 $t$ 充分大时 $M(t) = 0$，该常数必为 $0$；而上述证明不依赖时间紧支，同样适用于仅具紧空间支集的连续弱解，常数即为初始总质量 $\int_{\mathbb{R}} g(x)\,dx$。)* $\square$

---

## 第 5 题：用 Hopf–Lax 公式求解多激波 Burgers 方程

### 原题

5. [10 points] Use the Hopf–Lax formula to solve the Burgers equation
   $$u_t + u\cdot u_x = 0, \qquad u(0, x) = g(x),$$
   with the initial condition
   $$g(x) = \begin{cases}
   1, & x < -1, \\
   0, & -1 < x < 0, \\
   2, & 0 < x < 1, \\
   0, & x > 1,
   \end{cases}$$
   and verify all the RH conditions and entropy condition along the shocks.

**[Total for Question 5: 10 points]**

### 一般结果、本题特例与前置工具

**一般结果**：**一维严格凸通量标量守恒律 $u_t + (H(u))_x = 0$ 的全局熵解构造法（Hamilton–Jacobi 原函数 + Hopf–Lax 公式）**。遇到多段分段常数初值（多 Riemann 问题）时，若单靠特征线硬追碰撞后的波系极易出错；而引入空间原函数 $w_x = u$ 化为 Hamilton–Jacobi 方程 $w_t + H(w_x) = 0$ 并套 Hopf–Lax 取最小值，**会自动一次性选出全部稀疏扇、弯曲激波与多激波碰撞合并，且自动满足所有 RH 条件与 Lax 熵条件**！

**本题特例**：无粘 Burgers 方程 $u_t + (\frac{1}{2}u^2)_x = 0$（对应 $H(p) = \frac{1}{2}p^2$，由第 1 题（a）得 $L(q) = \frac{1}{2}q^2$），四段初值（$1, 0, 2, 0$）完整经历了“双激波 $+$ 中间稀疏扇 $\to$ 稀疏扇先后吞噬两片常数区导致两道激波弯曲 $\to$ 两道弯曲激波碰撞合并为单一终极激波”的四个阶段。

**就地封装前置（Burgers 方程的 Hopf–Lax 公式、RH 条件与 Lax 熵条件）**：

- Hopf–Lax 求解公式：令 $G(y) := \int_0^y g(s)\,ds$，则原函数 $w(t, x) = \min_{y \in \mathbb{R}}\Phi_{t, x}(y)$（其中 $\Phi_{t, x}(y) := \frac{(x - y)^2}{2t} + G(y)$），所求熵解为 $u(t, x) = w_x(t, x)$。
- Rankine–Hugoniot（RH）条件与 Lax 熵条件：沿光滑间断曲线 $x = s(t)$，记左、右极限 $u_\ell := u(t, s(t)^-)$、$u_r := u(t, s(t)^+)$。弱解在曲线两侧套二维时空散度定理给出一般 RH 条件 $\dot{s}(u_\ell - u_r) = H(u_\ell) - H(u_r)$，对 Burgers 方程 $H(u) = \frac{1}{2}u^2$ 即激波速度等于左右状态均值：
  $$\dot{s}(t) = \frac{u_\ell + u_r}{2}.$$
  物理可容许激波还须满足 Lax 熵条件（两侧特征线撞入激波而非从激波凭空生出）：$H'(u_\ell) > \dot{s} > H'(u_r)$，对 Burgers 方程即
  $$u_\ell > \dot{s}(t) > u_r \qquad (\Longleftrightarrow u_\ell > u_r).$$

### 分步解答（附每步意义与推广）

**第一步：积分出分片线性势 $G(y)$，按折点凹凸性列出全部有效候选分支，并预先算清交线与淘汰时刻。**

分段积分 $G(y) := \int_0^y g(s)\,ds$ 得连续分片线性函数：
$$G(y) = \begin{cases}
y + 1, & y \le -1, \\
0, & -1 \le y \le 0, \\
2y, & 0 \le y \le 1, \\
2, & y \ge 1.
\end{cases}$$

寻找 $\Phi_{t, x}(y) := \frac{(x - y)^2}{2t} + G(y)$ 的全部可能极小点：在四段开区间内部解驻点 $\Phi'_y = \frac{y - x}{t} + g(y) = 0$，得四个常值解分支；在三个折点处检查凹凸性——在**凹折点** $y = -1$（斜率从 $1$ 跌到 $0$）与 $y = 1$（斜率从 $2$ 跌到 $0$）处，$\Phi_{t, x}$ 绝不可能取得局部极小（它们正是初始激波的发源处）；仅在**凸折点** $y = 0$（斜率从 $0$ 跳到 $2$）处，当左导数 $-\frac{x}{t} \le 0$ 且右导数 $-\frac{x}{t} + 2 \ge 0$（即 $0 \le x \le 2t$）时取得局部极小，自动长出稀疏波分支！汇总全部 **5 个有效候选分支**：

- $W_1(t, x) = x - \frac{t}{2} + 1$（驻点 $y = x - t \le -1$，有效域 $x \le t - 1$，$u = 1$）；
- $W_2(t, x) = 0$（驻点 $y = x \in [-1, 0]$，有效域 $-1 \le x \le 0$，$u = 0$）；
- $W_0(t, x) = \frac{x^2}{2t}$（凸折点 $y = 0$，有效域 $0 \le x \le 2t$，稀疏波 $u = \frac{x}{t}$）；
- $W_3(t, x) = 2x - 2t$（驻点 $y = x - 2t \in [0, 1]$，有效域 $2t \le x \le 2t + 1$，$u = 2$）；
- $W_4(t, x) = 2$（驻点 $y = x \ge 1$，有效域 $x \ge 1$，$u = 0$）。

预先解出所有可能相邻分支的相等曲线（即激波候选轨迹）：

- $W_1 = W_2 \iff x = \frac{t}{2} - 1$；$W_3 = W_4 \iff x = t + 1$；
- $W_0 = W_4 \iff \frac{x^2}{2t} = 2 \iff x = 2\sqrt{t}$（$x > 0$）；
- $W_1 = W_0 \iff x - \frac{t}{2} + 1 = \frac{x^2}{2t} \iff (x - t)^2 = 2t \iff x = t - \sqrt{2t}$（由有效域 $x \le t - 1$ 取较小根）；
- $W_1 = W_4 \iff x = \frac{t}{2} + 1$。

并预先确认两条**永久淘汰结论**（直接读出前两次波系碰撞时刻 $t = 1$ 与 $t = 2$）：

- 当 $t > 1$ 时，在 $W_3$ 整个有效域 $x \ge 2t$ 上有 $x > 2 > 1$（$W_4$ 有效）且 $W_3 = 2x - 2t \ge 2t > 2 = W_4$，故 **$t > 1$ 后 $W_3$ 永久淘汰**（稀疏扇右缘 $2t$ 在 $t = 1$ 追上右激波 $t + 1$）；
- 当 $t > 2$ 时，在 $W_2$ 整个有效域 $-1 \le x \le 0$ 上有 $x \le 0 < t - 1$（$W_1$ 有效）且 $W_1 = x - \frac{t}{2} + 1 \le 1 - \frac{t}{2} < 0 = W_2$，故 **$t > 2$ 后 $W_2$ 永久淘汰**（左激波 $\frac{t}{2} - 1$ 在 $t = 2$ 撞上稀疏扇左缘 $0$）。

*(意义与推广：解任何分段常数初值的 Burgers 方程（无论考试分成几段、换什么常数），第一步永远是同一套机械算法——积分出分片线性 $G(y)$ $\to$ 区间内驻点给出常数分支、凸折点给出稀疏波分支、凹折点舍弃 $\to$ 先把相邻交线和淘汰时刻全部算清，再按时间顺序写分段解，绝不会漏掉任何一次碰撞！)*

---

**第二步：按三次碰撞时刻分四个时间阶段比较最小值，写出显式解 $u(t, x) = w_x(t, x)$。**

1. **阶段一（$0 < t \le 1$）**：此时 $\frac{t}{2} - 1 < 0 < 2t \le t + 1 \le 2t + 1$，且 $t - 1 \le 0$（$W_1$ 只在 $x \le 0$ 有效）。在 $0 < x < 2t$ 上 $W_0 < 2t \le 2 = W_4$；在 $2t \le x \le t + 1$ 上 $W_0$ 已无效且 $W_3 \le 2 = W_4$。最小分支自左向右依次为 $W_1, W_2, W_0, W_3, W_4$：
   $$u(t, x) = \begin{cases}
   1, & x < \frac{t}{2} - 1, \\
   0, & \frac{t}{2} - 1 < x < 0, \\
   \frac{x}{t}, & 0 < x < 2t, \\
   2, & 2t < x < t + 1, \\
   0, & x > t + 1.
   \end{cases}$$

2. **阶段二（$1 < t \le 2$）**：$W_3$ 已永久淘汰。在 $x < 0$ 上 $W_1, W_2$ 仍在 $x = \frac{t}{2} - 1 \le 0$ 交接；在 $0 < x \le t - 1$ 上，因 $W_1 - W_0 = \frac{2t - (x - t)^2}{2t}$，而 $t \le 2 \implies t - \sqrt{2t} \le 0 < x < t \implies (x - t)^2 < t^2 \le 2t$，故 $W_1 > W_0$ 恒成立。于是 $x > 0$ 上仅由 $W_0, W_4$ 在 $x = 2\sqrt{t} \in (2, 2t)$ 交接：
   $$u(t, x) = \begin{cases}
   1, & x < \frac{t}{2} - 1, \\
   0, & \frac{t}{2} - 1 < x < 0, \\
   \frac{x}{t}, & 0 < x < 2\sqrt{t}, \\
   0, & x > 2\sqrt{t}.
   \end{cases}$$

3. **阶段三（$2 < t \le t_*$，其中 $t_* := (2 + \sqrt{2})^2 = 6 + 4\sqrt{2}$）**：$W_2, W_3$ 均永久淘汰，仅剩 $W_1, W_0, W_4$ 竞争。比较两道弯曲激波的先后顺序，直接读出第三次碰撞时刻 $t_*$：
   $$t - \sqrt{2t} < 2\sqrt{t} \iff \sqrt{t} < 2 + \sqrt{2} \iff t < (2 + \sqrt{2})^2 = 6 + 4\sqrt{2} =: t_*.$$
   此时 $0 < t - \sqrt{2t} \le 2\sqrt{t} < 2t$ 且 $t - \sqrt{2t} < t - 1$、$2\sqrt{t} > 1$（且在 $W_1 = W_4$ 的交线 $x = \frac{t}{2} + 1$ 处，由 $t^2 - 12t + 4 < 0$ 有 $W_0 = \frac{(t + 2)^2}{8t} < 2 = W_1 = W_4$），故最小分支依次为 $W_1, W_0, W_4$：
   $$u(t, x) = \begin{cases}
   1, & x < t - \sqrt{2t}, \\
   \frac{x}{t}, & t - \sqrt{2t} < x < 2\sqrt{t}, \\
   0, & x > 2\sqrt{t}.
   \end{cases}$$

4. **阶段四（$t > 6 + 4\sqrt{2}$）**：此时 $2\sqrt{t} < t - \sqrt{2t}$，故当 $x \ge 2\sqrt{t}$ 时 $W_4 \le W_0$，当 $x < 2\sqrt{t}$ 时 $W_1 < W_0$，$W_0$ 永久淘汰！仅剩 $W_1$ 与 $W_4$ 在 $x = \frac{t}{2} + 1$（满足 $1 < \frac{t}{2} + 1 < t - 1$）交接：
   $$u(t, x) = \begin{cases}
   1, & x < \frac{t}{2} + 1, \\
   0, & x > \frac{t}{2} + 1.
   \end{cases}$$

---

**第三步：逐段检验全部 5 条激波弧的 RH 条件（$\dot{s} = \frac{u_\ell + u_r}{2}$）与 Lax 熵条件（$u_\ell > \dot{s} > u_r$）。**

| 激波弧 $x = s(t)$ | 时间范围 | $\dot{s}(t)$ | 左极限 $u_\ell$ | 右极限 $u_r$ | RH 条件 $\frac{u_\ell + u_r}{2}$ | Lax 熵条件 $u_\ell > \dot{s} > u_r$ |
|---|---|---|---|---|---|---|
| $s_1(t) = \frac{t}{2} - 1$ | $(0, 2)$ | $\frac{1}{2}$ | $1$ | $0$ | $\frac{1 + 0}{2} = \frac{1}{2}$ ✓ | $1 > \frac{1}{2} > 0$ ✓ |
| $s_2(t) = t + 1$ | $(0, 1)$ | $1$ | $2$ | $0$ | $\frac{2 + 0}{2} = 1$ ✓ | $2 > 1 > 0$ ✓ |
| $s_2(t) = 2\sqrt{t}$ | $(1, t_*)$ | $\frac{1}{\sqrt{t}}$ | $\frac{2\sqrt{t}}{t} = \frac{2}{\sqrt{t}}$ | $0$ | $\frac{2/\sqrt{t} + 0}{2} = \frac{1}{\sqrt{t}}$ ✓ | $\frac{2}{\sqrt{t}} > \frac{1}{\sqrt{t}} > 0$ ✓ |
| $s_1(t) = t - \sqrt{2t}$ | $(2, t_*)$ | $1 - \frac{1}{\sqrt{2t}}$ | $1$ | $1 - \sqrt{\frac{2}{t}}$ | $1 - \frac{1}{\sqrt{2t}}$ ✓ | $1 > 1 - \frac{1}{\sqrt{2t}} > 1 - \sqrt{\frac{2}{t}}$ ✓ |
| $s(t) = \frac{t}{2} + 1$ | $(t_*, \infty)$ | $\frac{1}{2}$ | $1$ | $0$ | $\frac{1 + 0}{2} = \frac{1}{2}$ ✓ | $1 > \frac{1}{2} > 0$ ✓ |

所有 5 段激波弧均严格满足 RH 条件与 Lax 熵条件（稀疏波边缘 $x = 0$ 与 $x = 2t$ 处 $u$ 连续，并非激波）。

*(考场 10 秒质量守恒交叉验算：调用第 4 题的守恒律质量守恒原理！把本题初值 $g$ 与从 $x = 0$ 出发、左 $1$ 右 $0$ 的标准阶跃初值（其激波为 $x = \frac{t}{2}$）比较，两者仅在 $[-1, 1]$ 上不同，净质量盈余为 $\int_{-1}^0 (0 - 1)\,dx + \int_0^1 (2 - 0)\,dx = +1$。由质量守恒，长时间合并后的单一终极激波必然正好右移 $+1$、落在 $x = \frac{t}{2} + 1$——瞬间确认全部阶段计算无误！)* $\square$
