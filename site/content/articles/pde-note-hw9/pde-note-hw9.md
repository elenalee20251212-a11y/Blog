---
title: PDE HW9 解答
date: 2026-12-30
tags:
category: mathematics/analysis-topology/pde-note
order: 28
---

# PDE HW9 精讲与解答（勒让德变换、Hopf–Lax 公式与守恒律）

**定位与预设基础**：本文完全独立，假设读者熟悉微积分（凸函数定义、分部积分、散度定理）与线性代数（对称正定矩阵与逆矩阵），**不预设读过第七章讲义**。下文先封装 4 个简洁干净的黑盒（勒让德变换与次微分对偶、Hopf–Lax 公式、守恒律的 RH/熵条件、用 Hopf–Lax 解 Burgers 方程），再逐题给出清晰、紧凑且便于临场复推的完整解答。

---

## 核心前置工具（干净黑盒）

### 工具 1：勒让德变换、次微分与一维双对偶定理（第 1、2 题）

**定义（勒让德变换 / 凸对偶）**：对凸函数 $H: \mathbb{R}^n \to \mathbb{R}$，定义其勒让德变换为
$$L(q) := H^*(q) := \sup_{p \in \mathbb{R}^n}\{p\cdot q - H(p)\}, \qquad q \in \mathbb{R}^n.$$
若 $H$ 还满足超线性增长 $\lim_{|p|\to\infty}\frac{H(p)}{|p|} = +\infty$，则 $L(q)$ 处处取有限值且同样凸、超线性增长；若不假定超线性增长，$L(q)$ 允许在某些点取 $+\infty$。

**几何直观（下方支撑超平面的负截距）**：斜率为 $q$ 的仿射函数 $p \mapsto p\cdot q - c$ 落在 $H$ 下方等价于 $c \ge p\cdot q - H(p)$（$\forall p$）。把这张超平面向上顶到刚触及 $H$ 为止，最小的 $c$ 正是 $H^*(q)$；相切于点 $p$ 恰好等价于 $p\cdot q - H(p) = H^*(q)$！

由此直接对应出三条严格性质：
1. **Fenchel–Young 不等式**（由 $\sup$ 定义立得）：$H(p) + L(q) \ge p\cdot q$（$\forall p, q$）。
2. **次微分（subdifferential）**：定义 $q \in \partial H(p) \iff H(r) \ge H(p) + q\cdot(r - p)$（$\forall r$），几何上即斜率为 $q$、过 $(p, H(p))$ 的支撑超平面落在 $H$ 下方。
3. **一维有限凸函数的双对偶 $L^* = H$（无需超线性增长假设）**：对任意凸函数 $H: \mathbb{R} \to \mathbb{R}$，由凸函数弦斜率单调性，每点 $p$ 的左、右导数有限且满足 $H'_-(p) \le H'_+(p)$，任取 $a \in [H'_-(p), H'_+(p)]$ 即有 $a \in \partial H(p)$（每点必有支撑线）。一方面 Fenchel–Young 给出 $L^*(p) = \sup_q\{pq - L(q)\} \le H(p)$；另一方面把 $H(r) \ge H(p) + a(r - p)$ 移项取 $\sup_r$ 得 $L(a) \le ap - H(p) < \infty$，从而 $L^*(p) \ge ap - L(a) \ge H(p)$，故 $L^*(p) = H(p)$ 处处成立。$\square$

---

### 工具 2：Hamilton–Jacobi 方程与 Hopf–Lax 公式（第 3、5 题）

对一维自治 Hamilton–Jacobi 初值问题
$$u_t + H(\partial_x u) = 0 \quad ((0, \infty) \times \mathbb{R}), \qquad u(0, x) = g(x),$$
其中 $H$ 凸且超线性增长、$L := H^*$ 为其勒让德变换，**Hopf–Lax 公式**给出解为
$$u(t, x) = \min_{y \in \mathbb{R}}\left\{t L\!\left(\frac{x - y}{t}\right) + g(y)\right\} \qquad (t > 0,\ x \in \mathbb{R}).$$
*(考场 3 行记忆锚点：原始变分是极小化路径作用量 $\int_0^t L(\dot\gamma(s))\,ds + g(\gamma(0))$，其中 $\gamma(t) = x$；固定起点 $y = \gamma(0)$ 后，由 $L$ 的凸性与 Jensen 不等式有 $\frac{1}{t}\int_0^t L(\dot\gamma)\,ds \ge L(\frac{x - y}{t})$，匀速直线最省作用量，无穷维路径极小化瞬间塌缩为对起点 $y$ 的一维极小化！)*

---

### 工具 3：一维守恒律、弱解、Rankine–Hugoniot 条件与 Lax 熵条件（第 4、5 题）

考虑一维标量**守恒律** $u_t + \bigl(H(u)\bigr)_x = 0$（$t > 0,\ x \in \mathbb{R}$）、初值 $u(0, x) = g(x)$（Burgers 方程对应 $H(u) = \frac{1}{2}u^2$）。由于非线性特征线会交叉产生跳跃间断（激波），乘以测试函数 $v \in C_c^\infty([0, \infty) \times \mathbb{R})$ 分部积分，定义**弱解**满足
$$\int_{\mathbb{R}} dx\int_0^\infty dt\,\bigl[u v_t + H(u) v_x\bigr] + \int_{\mathbb{R}} g(x)v(0, x)\,dx = 0.$$

设 $u$ 跨过光滑间断曲线 $C: x = s(t)$ 时存在左、右极限 $u_\ell(t) := u(t, s(t)^-)$ 与 $u_r(t) := u(t, s(t)^+)$，且两侧 $C^1$ 光滑：
1. **Rankine–Hugoniot（RH）条件**：在曲线 $C$ 两侧分别套用二维时空散度定理（左侧沿 $C$ 的外法向与 $(-\dot{s}, 1)$ 同向，右侧相反），内部项因满足经典方程消失，只剩曲线上的通量跳跃为零：
   $$\dot{s}(t)(u_\ell - u_r) = H(u_\ell) - H(u_r) \qquad \left(\text{对 Burgers 方程 } H(u) = \frac{1}{2}u^2\text{，即 } \dot{s}(t) = \frac{u_\ell + u_r}{2}\right).$$
2. **Lax 熵条件**：物理可容许激波必须由两侧特征线**撞入**激波（而非凭空生出），即左侧特征速度高于激波速度、右侧低于激波速度：
   $$H'(u_\ell) > \dot{s}(t) > H'(u_r) \qquad \bigl(\text{对 Burgers 方程即 } u_\ell > \dot{s}(t) > u_r \iff u_\ell > u_r\bigr).$$

---

### 工具 4：用 Hopf–Lax 公式求解 Burgers 方程的操作流程（第 5 题）

Burgers 方程 $u_t + (\frac{1}{2}u^2)_x = 0$ 是 Hamilton–Jacobi 方程 $w_t + \frac{1}{2}(w_x)^2 = 0$ 关于 $x$ 求导的结果！令 $w_x = u$ 并取初始原函数 $G(y) := \int_0^y g(s)\,ds$。由第 1 题 (a)（$r = s = 2$）知 $H(p) = \frac{1}{2}p^2$ 的勒让德变换仍为 $L(q) = \frac{1}{2}q^2$，故 Hopf–Lax 公式给出
$$w(t, x) = \min_{y \in \mathbb{R}}\Phi_{t, x}(y), \qquad \Phi_{t, x}(y) := \frac{(x - y)^2}{2t} + G(y), \qquad u(t, x) = w_x(t, x).$$

**记忆锚点（看 $G(y)$ 折点凹凸性，一眼预判波系）**：
- 在 $G$ 光滑区间上，驻点 $\Phi'_y = \frac{y - x}{t} + g(y) = 0$ 给出普通特征线 $u = g(y)$；
- 在 $G$ 的**凸折点**（$g(y_0^-) < g(y_0^+)$）：极小点钉在 $y_0$ 上，给出 $w = \frac{(x - y_0)^2}{2t} + G(y_0)$，求导自动长出**稀疏波** $u = \frac{x - y_0}{t}$；
- 在 $G$ 的**凹折点**（$g(y_0^-) > g(y_0^+)$）：$\Phi_{t, x}$ 绝不可能在 $y_0$ 取局部极小，而是由左右分支竞争出相等曲线 $W_i = W_j$，直接给出**激波**（且 Hopf–Lax 自动保证 RH 与 Lax 熵条件成立）。

---

## 第 1 题

### 原题

1. Recall for $H : \mathbb{R}^n \to \mathbb{R}$ convex with superlinear growth, its convex dual (Legendre transform) is given by
   $$L(q) := H^*(q) = \sup_{p \in \mathbb{R}^n}\{p\cdot q - H(p)\},$$
   where $p\cdot q = p_1 q_1 + \cdots + p_n q_n$ is the dot product in $\mathbb{R}^n$.
   **(a)** [5 points] Show that if $H(p) = \frac{1}{r}|p|^r$, $r \in (1, \infty)$, then $L(q) = \frac{1}{s}|q|^s$, with $r^{-1} + s^{-1} = 1$.

   **(b)** [5 points] Let
   $$H(p) = \frac{1}{2}\sum_{i, j=1}^n a_{ij} p_i p_j + \sum_{i=1}^n b_i p_i,$$
   where $A = (a_{ij})$ is symmetric, positive definite. Compute $L(q)$.

**[Total for Question 1: 10 points]**

### 解题脉络

算 $\sup_p\{p\cdot q - H(p)\}$ 最干净严格的办法是**上界不等式 + 构造取等点**（无需再验二阶 Hessian）：（a）用 Cauchy–Schwarz + 标量 Young 不等式得上界，取与 $q$ 同向的 $p_* = |q|^{s-2}q$ 取等；（b）直接矩阵配方一步读出全局最大值与取等点 $p_* = A^{-1}(q - b)$。

### 完整解答

**(a)** 先回忆标量 Young 不等式：对任意 $a, b \ge 0$ 与满足 $r^{-1} + s^{-1} = 1$ 的 $r, s \in (1, \infty)$，有 $ab \le \frac{1}{r}a^r + \frac{1}{s}b^s$（$a, b > 0$ 时由 $\ln$ 凹性得 $\ln(ab) = \frac{1}{r}\ln(a^r) + \frac{1}{s}\ln(b^s) \le \ln(\frac{1}{r}a^r + \frac{1}{s}b^s)$ 取指数即得）。

对任意 $p, q \in \mathbb{R}^n$，依次套用 Cauchy–Schwarz 与 Young 不等式：
$$p\cdot q - \frac{1}{r}|p|^r \le |p|\,|q| - \frac{1}{r}|p|^r \le \frac{1}{s}|q|^s,$$
对 $p$ 取上确界得 $L(q) \le \frac{1}{s}|q|^s$。反向构造取等点：若 $q = 0$ 取 $p_* = 0$；若 $q \ne 0$ 取 $p_* := |q|^{s - 2}q$，因 $r^{-1} + s^{-1} = 1 \implies r(s - 1) = s$，有 $p_*\cdot q = |q|^s$ 且 $|p_*|^r = |q|^{r(s - 1)} = |q|^s$，代入得 $p_*\cdot q - \frac{1}{r}|p_*|^r = (1 - \frac{1}{r})|q|^s = \frac{1}{s}|q|^s$。故 $L(q) = \frac{1}{s}|q|^s$。$\square$

**(b)** 写成列向量形式 $H(p) = \frac{1}{2}p^{\mathsf{T}} A p + b^{\mathsf{T}} p$。因 $A$ 对称正定，故 $A^{-1}$ 存在且对称正定。记 $p_* := A^{-1}(q - b)$（满足 $A p_* = q - b$），利用对称性直接矩阵配方：
$$p\cdot q - H(p) = p^{\mathsf{T}} A p_* - \frac{1}{2}p^{\mathsf{T}} A p = \frac{1}{2}p_*^{\mathsf{T}} A p_* - \frac{1}{2}(p - p_*)^{\mathsf{T}} A (p - p_*).$$
由 $A$ 正定，第二项恒 $\le 0$ 且当且仅当 $p = p_*$ 时取 $0$，因此全局最大值为
$$L(q) = \frac{1}{2}p_*^{\mathsf{T}} A p_* = \frac{1}{2}(q - b)^{\mathsf{T}} A^{-1}(q - b) = \frac{1}{2}\sum_{i, j=1}^n (A^{-1})_{ij}(q_i - b_i)(q_j - b_j). \quad \square$$

---

## 第 2 题

### 原题

2. [10 points] Let $H : \mathbb{R} \to \mathbb{R}$ be convex and $L = H^*$. We say $q \in \partial H(p)$, if
   $$H(r) \ge H(p) + q\cdot(r - p), \qquad \forall r \in \mathbb{R}.$$
   Show that
   $$q \in \partial H(p) \iff p \in \partial L(q) \iff p\cdot q = H(p) + L(q).$$

**[Total for Question 2: 10 points]**

### 解题脉络

以 Fenchel–Young 等式 $pq = H(p) + L(q)$ 为中转枢纽：第一段把 $q \in \partial H(p)$ 移项分离 $r$ 与 $p$，立得 $L(q) \le pq - H(p)$，配 Fenchel–Young 不等式即等价于等号；第二段对 $L$ 做完全对称的移项，关键是调用工具 1 中**无需超线性假设的一维双对偶恒等式 $L^* = H$**（顺手排掉 $L(q) = +\infty$ 的平凡情形）。

### 完整解答

**第一步：证 $q \in \partial H(p) \iff pq = H(p) + L(q)$。** 将次微分定义等价变形：
$$q \in \partial H(p) \iff \forall r \in \mathbb{R},\ qr - H(r) \le pq - H(p) \iff L(q) = \sup_{r \in \mathbb{R}}\{qr - H(r)\} \le pq - H(p).$$
由 Fenchel–Young 不等式（工具 1）恒有 $L(q) \ge pq - H(p)$，故 $L(q) \le pq - H(p)$ 精确等价于 $pq = H(p) + L(q)$（且自动蕴含 $L(q) < \infty$）。

**第二步：证 $p \in \partial L(q) \iff pq = H(p) + L(q)$。** 注意因 $H$ 凸在每点有支撑线，$L$ 不恒为 $+\infty$（工具 1），故当 $L(q) = +\infty$ 时两边均不成立。下设 $L(q) < \infty$：利用一维有限凸函数的双对偶 $L^*(p) = H(p)$（工具 1，无需超线性假设），作与第一步完全对称的变形：
$$p \in \partial L(q) \iff \forall r \in \mathbb{R},\ pr - L(r) \le pq - L(q) \iff H(p) = L^*(p) \le pq - L(q) \iff pq = H(p) + L(q)$$
（最后一步再次结合 Fenchel–Young 不等式 $H(p) + L(q) \ge pq$）。两步合并即证毕。$\square$

---

## 第 3 题

### 原题

3. [10 points] Use the Hopf–Lax formula to show that, if $u^i$, $i = 1, 2$, solve
   $$\begin{cases}
   u_t^i + H(\partial_x u^i) = 0, & (0, \infty) \times \mathbb{R}, \\
   u^i = g^i, & \{t = 0\} \times \mathbb{R},
   \end{cases}$$
   then the $L^\infty$-contraction holds
   $$\sup_{x \in \mathbb{R}} |u^1(t, x) - u^2(t, x)| \le \sup_{x \in \mathbb{R}} |g^1(x) - g^2(x)|, \qquad t > 0.$$

**[Total for Question 3: 10 points]**

### 解题脉络

与 HW6 第 1 题完全同构：Hopf–Lax 公式的下确界运算保序且与加常数交换，三行即证。

### 完整解答

记 $M := \sup_{y \in \mathbb{R}} |g^1(y) - g^2(y)|$（若 $M = +\infty$ 则平凡成立；下设 $M < \infty$）。由 Hopf–Lax 公式（工具 2），对任意 $t > 0$ 与 $x, y \in \mathbb{R}$，结合 $g^1(y) \le g^2(y) + M$ 有
$$u^1(t, x) \le t L\!\left(\frac{x - y}{t}\right) + g^1(y) \le t L\!\left(\frac{x - y}{t}\right) + g^2(y) + M.$$
右端关于 $y \in \mathbb{R}$ 取下确界得 $u^1(t, x) \le u^2(t, x) + M$。交换 $1, 2$ 对称得 $u^2(t, x) \le u^1(t, x) + M$，从而 $|u^1(t, x) - u^2(t, x)| \le M$（$\forall x \in \mathbb{R}$）。最后对 $x \in \mathbb{R}$ 取上确界即证：
$$\sup_{x \in \mathbb{R}} |u^1(t, x) - u^2(t, x)| \le \sup_{x \in \mathbb{R}} |g^1(x) - g^2(x)|, \qquad t > 0. \quad \square$$

---

## 第 4 题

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

### 解题脉络

记住两步最干净的操作：
1. 取光滑空间截断 $\chi \in C_c^\infty(\mathbb{R})$ 使在 $u$ 的空间支集 $[-R, R]$ 上 $\chi \equiv 1$——因过渡区上 $u = 0$ 配 $H(0) = 0$，通量项 $H(u)\chi'$ 恒为零，弱解方程直接化为 $\int_0^\infty (M(t) - C)\phi'(t)\,dt = 0$（利用 $\phi(0) = -\int_0^\infty \phi'(t)\,dt$）；
2. **一招同时证常数并定值**：因为测试函数允许 $\phi(0) \ne 0$，对**任意** $\psi \in C_c^\infty(0, \infty)$ 直接取原函数 $\phi(t) := -\int_t^\infty \psi(s)\,ds \in C_c^\infty([0, \infty))$ 使 $\phi' = \psi$，套变分法基本引理一步得 $M(t) \equiv C = \int_{\mathbb{R}} g(x)\,dx$！

### 完整解答

*(注：题干末行写作 $u(\cdot, t)$，与前文 $u(0, x) = g(x)$ 的自变量次序相反；下文统一记为 $u(t, x)$。)*

因 $u \in C_c([0, \infty) \times \mathbb{R})$ 紧支，存在 $R > 0$ 使对一切 $t \ge 0$ 与 $|x| \ge R$ 均有 $u(t, x) = 0$（特别地 $g(x) = u(0, x) = 0$ 于 $|x| \ge R$）。记总质量 $M(t) := \int_{-\infty}^\infty u(t, x)\,dx = \int_{-R}^R u(t, x)\,dx$（在 $[0, \infty)$ 上连续）及常数 $C := \int_{-\infty}^\infty g(x)\,dx$。

取光滑截断函数 $\chi \in C_c^\infty(\mathbb{R})$ 满足 $\chi \equiv 1$ 于 $[-R, R]$（例如将 $\mathbb{1}_{[-R - 1/2, R + 1/2]}$ 与半径 $1/4$ 的标准磨光核卷积）。对任意 $\phi \in C_c^\infty([0, \infty))$，取 $v(t, x) := \phi(t)\chi(x) \in C_c^\infty([0, \infty) \times \mathbb{R})$：
- 当 $|x| \le R$ 时 $\chi'(x) = 0$；当 $|x| > R$ 时 $u(t, x) = 0$，结合 $H(0) = 0$ 得 $H(u(t, x)) = 0$。故处处有 $H(u)v_x = H(u)\phi(t)\chi'(x) \equiv 0$；
- 同理处处有 $u(t, x)\chi(x) = u(t, x)$ 与 $g(x)\chi(x) = g(x)$。

代入弱解方程并由 Fubini 定理先积 $x$，得
$$\int_0^\infty M(t)\phi'(t)\,dt + C\phi(0) = 0, \qquad \forall \phi \in C_c^\infty([0, \infty)).$$
因 $\phi$ 紧支，由微积分基本定理有 $\phi(0) = -\int_0^\infty \phi'(t)\,dt$，代入整理为
$$\int_0^\infty \bigl(M(t) - C\bigr)\phi'(t)\,dt = 0, \qquad \forall \phi \in C_c^\infty([0, \infty)).$$

现任取 $\psi \in C_c^\infty(0, \infty)$（设 $\operatorname{supp}\psi \subset [a, b] \subset (0, \infty)$），构造 $\phi(t) := -\int_t^\infty \psi(s)\,ds$（$t \ge 0$）。当 $t \ge b$ 时 $\phi(t) = 0$，当 $0 \le t \le a$ 时 $\phi(t) = -\int_a^b \psi(s)\,ds$ 为常数，故 $\phi \in C_c^\infty([0, \infty))$ 且 $\phi'(t) = \psi(t)$。代入上式立得
$$\int_0^\infty \bigl(M(t) - C\bigr)\psi(t)\,dt = 0, \qquad \forall \psi \in C_c^\infty(0, \infty).$$
因 $M(t) - C$ 连续，由变分法基本引理（若某点 $t_0 > 0$ 处非零，取支集在同号小区间内的非负非零 $\psi \in C_c^\infty(0, \infty)$ 即矛盾）得 $M(t) \equiv C$ 于 $(0, \infty)$，再由 $t = 0$ 处连续性即证
$$\int_{-\infty}^\infty u(t, x)\,dx \equiv \int_{-\infty}^\infty g(x)\,dx \qquad (\forall t \ge 0).$$
*(注：若按 $u \in C_c([0, \infty) \times \mathbb{R})$ 的字面含义要求 $u$ 在时间上也紧支，则 $t$ 充分大时 $M(t) = 0$，该常数必为 $0$；而上述证明同样直接适用于仅具紧空间支集的连续弱解，常数即为初始总质量 $\int_{\mathbb{R}} g(x)\,dx$。)* $\square$

---

## 第 5 题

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

### 解题脉络（3 步可复现算法）

遇到分段常数初值的 Burgers 方程，按固定三步走绝不混乱：
1. **积分出 $G(y)$ 并列出全部有效分支**：先看 $G(y) = \int_0^y g$ 的折点凹凸性，预判两个凹折点 $y = -1, 1$（生两道激波，不能作极小点）与一个凸折点 $y = 0$（生稀疏扇 $u = x/t$），写出 5 个候选分支 $W_1, W_2, W_0, W_3, W_4$ 及两两相等曲线；
2. **按时间追踪 3 次碰撞（4 个阶段）**：$t = 1$（稀疏扇右缘 $2t$ 追上右激波 $t + 1$，$W_3$ 消失）$\to$ $t = 2$（左激波 $\frac{t}{2} - 1$ 撞上稀疏扇左缘 $0$，$W_2$ 消失）$\to$ $t_* = (2 + \sqrt{2})^2 = 6 + 4\sqrt{2}$（弯曲双激波 $t - \sqrt{2t}$ 与 $2\sqrt{t}$ 撞毁稀疏扇，$W_0$ 消失，合为单一激波 $\frac{t}{2} + 1$）；
3. **逐段核验全部 5 条激波弧的 RH 条件与 Lax 熵条件**（文末附质量守恒 10 秒验算终极激波位置）。

### 完整解答

**第一步：构造初始势函数 $G(y)$ 与全部候选分支。** 按工具 4 令 $G(y) := \int_0^y g(s)\,ds$，分段积分得连续分片线性函数：
$$G(y) = \begin{cases}
y + 1, & y \le -1, \\
0, & -1 \le y \le 0, \\
2y, & 0 \le y \le 1, \\
2, & y \ge 1.
\end{cases}$$
由 Hopf–Lax 公式，$w(t, x) = \min_{y \in \mathbb{R}}\Phi_{t, x}(y)$，其中 $\Phi_{t, x}(y) := \frac{(x - y)^2}{2t} + G(y)$，且 $u(t, x) = w_x(t, x)$。

先看三个折点：$y = -1$ 处左斜率 $1 > 0 =$ 右斜率，$y = 1$ 处左斜率 $2 > 0 =$ 右斜率，均为凹折点，故 $\Phi_{t, x}$ 绝不可能在 $y = \pm 1$ 取得局部极小（只产生内部驻点或凸折点）；仅在凸折点 $y = 0$ 处，当左导数 $-\frac{x}{t} \le 0$ 且右导数 $-\frac{x}{t} + 2 \ge 0$（即 $0 \le x \le 2t$）时取局部极小。再求四段开区间上的驻点 $\Phi'_y = \frac{y - x}{t} + g(y) = 0$，得到全部 **5 个有效候选分支**：
- $W_1(t, x) = x - \frac{t}{2} + 1$（驻点 $y = x - t \le -1$，有效域 $x \le t - 1$，$u = 1$）；
- $W_2(t, x) = 0$（驻点 $y = x \in [-1, 0]$，有效域 $-1 \le x \le 0$，$u = 0$）；
- $W_0(t, x) = \frac{x^2}{2t}$（凸折点 $y = 0$，有效域 $0 \le x \le 2t$，稀疏波 $u = \frac{x}{t}$）；
- $W_3(t, x) = 2x - 2t$（驻点 $y = x - 2t \in [0, 1]$，有效域 $2t \le x \le 2t + 1$，$u = 2$）；
- $W_4(t, x) = 2$（驻点 $y = x \ge 1$，有效域 $x \ge 1$，$u = 0$）。

预先算出相邻分支的相等曲线：
- $W_1 = W_2 \iff x = \frac{t}{2} - 1$；$W_3 = W_4 \iff x = t + 1$；
- $W_0 = W_4 \iff \frac{x^2}{2t} = 2 \iff x = 2\sqrt{t}$（$x > 0$）；
- $W_1 = W_0 \iff x - \frac{t}{2} + 1 = \frac{x^2}{2t} \iff (x - t)^2 = 2t \iff x = t - \sqrt{2t}$（由 $x \le t - 1$ 取较小根）；
- $W_1 = W_4 \iff x = \frac{t}{2} + 1$。

同时注意两条直接淘汰关系：
- 当 $t > 1$ 时，在 $W_3$ 的整个有效域 $x \ge 2t$ 上有 $x > 2 > 1$（$W_4$ 有效）且 $W_3 = 2x - 2t \ge 2t > 2 = W_4$，故 **$t > 1$ 后 $W_3$ 永久淘汰**；
- 当 $t > 2$ 时，在 $W_2$ 的整个有效域 $-1 \le x \le 0$ 上有 $x \le 0 < t - 1$（$W_1$ 有效）且 $W_1 = x - \frac{t}{2} + 1 \le 1 - \frac{t}{2} < 0 = W_2$，故 **$t > 2$ 后 $W_2$ 永久淘汰**。

---

**第二步：分四个时间阶段比较最小值，写出显式解 $u(t, x) = w_x(t, x)$。**

1. **阶段一（$0 < t \le 1$）**：此时 $\frac{t}{2} - 1 < 0 < 2t \le t + 1 \le 2t + 1$，且 $t - 1 \le 0$（$W_1$ 只在 $x \le 0$ 有效）。自左向右最小分支依次为 $W_1, W_2, W_0, W_3, W_4$（在 $W_3$ 有效域上 $W_0$ 已无效，且在 $0 < x < 2t$ 上有 $W_0 < 2t \le 2 = W_4$）：
   $$u(t, x) = \begin{cases}
   1, & x < \frac{t}{2} - 1, \\
   0, & \frac{t}{2} - 1 < x < 0, \\
   \frac{x}{t}, & 0 < x < 2t, \\
   2, & 2t < x < t + 1, \\
   0, & x > t + 1.
   \end{cases}$$
   （$t = 1$ 时 $2t = t + 1 = 2$，稀疏波右缘追上右激波，常数区 $u = 2$ 消失。）

2. **阶段二（$1 < t \le 2$）**：$W_3$ 永久淘汰。在 $x < 0$ 上 $W_1, W_2$ 仍在 $x = \frac{t}{2} - 1 \le 0$ 交接；在 $0 < x \le t - 1$ 上，因 $W_1 - W_0 = \frac{2t - (x - t)^2}{2t}$ 而 $t - \sqrt{2t} \le 0 < x < t \implies (x - t)^2 < t^2 \le 2t$，故 $W_1 > W_0$ 恒成立，因此 $x > 0$ 上仅由 $W_0$ 与 $W_4$ 在 $x = 2\sqrt{t} \in (2, 2t)$ 交接：
   $$u(t, x) = \begin{cases}
   1, & x < \frac{t}{2} - 1, \\
   0, & \frac{t}{2} - 1 < x < 0, \\
   \frac{x}{t}, & 0 < x < 2\sqrt{t}, \\
   0, & x > 2\sqrt{t}.
   \end{cases}$$
   （$t = 2$ 时 $\frac{t}{2} - 1 = 0$，左激波抵达 $x = 0$，中间常数区 $u = 0$ 消失。）

3. **阶段三（$2 < t \le t_*$，其中 $t_* := (2 + \sqrt{2})^2 = 6 + 4\sqrt{2}$）**：$W_2, W_3$ 均永久淘汰，仅剩 $W_1, W_0, W_4$ 竞争。比较左右两道弯曲激波的顺序：
   $$t - \sqrt{2t} < 2\sqrt{t} \iff \sqrt{t} < 2 + \sqrt{2} \iff t < (2 + \sqrt{2})^2 = 6 + 4\sqrt{2} =: t_*.$$
   当 $2 < t \le t_*$ 时，有 $0 < t - \sqrt{2t} \le 2\sqrt{t} < 2t$ 且 $t - \sqrt{2t} < t - 1$、$2\sqrt{t} > 1$（且在 $W_1 = W_4$ 的交线 $x = \frac{t}{2} + 1$ 处，由 $t^2 - 12t + 4 < 0$ 有 $W_0 = \frac{(t + 2)^2}{8t} < 2 = W_1 = W_4$），故最小分支依次为 $W_1, W_0, W_4$：
   $$u(t, x) = \begin{cases}
   1, & x < t - \sqrt{2t}, \\
   \frac{x}{t}, & t - \sqrt{2t} < x < 2\sqrt{t}, \\
   0, & x > 2\sqrt{t}.
   \end{cases}$$
   （$t = t_* = 6 + 4\sqrt{2}$ 时两道激波在 $x_* = 2\sqrt{t_*} = 4 + 2\sqrt{2}$ 处相撞，稀疏波彻底消失。）

4. **阶段四（$t > 6 + 4\sqrt{2}$）**：此时 $2\sqrt{t} < t - \sqrt{2t}$，故当 $x \ge 2\sqrt{t}$ 时 $W_4 \le W_0$，当 $x < 2\sqrt{t}$ 时 $W_1 < W_0$，$W_0$ 永久淘汰！仅剩 $W_1$ 与 $W_4$ 在 $x = \frac{t}{2} + 1$（满足 $1 < \frac{t}{2} + 1 < t - 1$）交接：
   $$u(t, x) = \begin{cases}
   1, & x < \frac{t}{2} + 1, \\
   0, & x > \frac{t}{2} + 1.
   \end{cases}$$

---

**第三步：检验全部 5 段激波弧的 RH 条件与 Lax 熵条件。**

对 Burgers 方程（工具 3），需验证 $\dot{s}(t) = \frac{u_\ell + u_r}{2}$（RH 条件）以及 $u_\ell > \dot{s}(t) > u_r$（Lax 熵条件）：

| 激波弧 $x = s(t)$ | 时间范围 | $\dot{s}(t)$ | 左极限 $u_\ell$ | 右极限 $u_r$ | RH 条件 $\frac{u_\ell + u_r}{2}$ | Lax 熵条件 $u_\ell > \dot{s} > u_r$ |
|---|---|---|---|---|---|---|
| $s_1(t) = \frac{t}{2} - 1$ | $(0, 2)$ | $\frac{1}{2}$ | $1$ | $0$ | $\frac{1 + 0}{2} = \frac{1}{2}$ ✓ | $1 > \frac{1}{2} > 0$ ✓ |
| $s_2(t) = t + 1$ | $(0, 1)$ | $1$ | $2$ | $0$ | $\frac{2 + 0}{2} = 1$ ✓ | $2 > 1 > 0$ ✓ |
| $s_2(t) = 2\sqrt{t}$ | $(1, t_*)$ | $\frac{1}{\sqrt{t}}$ | $\frac{2\sqrt{t}}{t} = \frac{2}{\sqrt{t}}$ | $0$ | $\frac{2/\sqrt{t} + 0}{2} = \frac{1}{\sqrt{t}}$ ✓ | $\frac{2}{\sqrt{t}} > \frac{1}{\sqrt{t}} > 0$ ✓ |
| $s_1(t) = t - \sqrt{2t}$ | $(2, t_*)$ | $1 - \frac{1}{\sqrt{2t}}$ | $1$ | $1 - \sqrt{\frac{2}{t}}$ | $1 - \frac{1}{\sqrt{2t}}$ ✓ | $1 > 1 - \frac{1}{\sqrt{2t}} > 1 - \sqrt{\frac{2}{t}}$ ✓ |
| $s(t) = \frac{t}{2} + 1$ | $(t_*, \infty)$ | $\frac{1}{2}$ | $1$ | $0$ | $\frac{1 + 0}{2} = \frac{1}{2}$ ✓ | $1 > \frac{1}{2} > 0$ ✓ |

所有 5 段激波弧均严格满足 Rankine–Hugoniot 条件与 Lax 熵条件（稀疏波边缘 $x = 0$ 与 $x = 2t$ 处 $u$ 连续，无激波）。

*(考场质量守恒验算：与从 $x = 0$ 出发、左 $1$ 右 $0$ 的标准激波 $x = \frac{t}{2}$ 相比，初值 $g$ 在 $[-1, 1]$ 上的净质量盈余为 $\int_{-1}^0 (0 - 1)\,dx + \int_0^1 (2 - 0)\,dx = +1$；因总质量守恒，合并后的终极激波必然右移 $+1$ 落在 $x = \frac{t}{2} + 1$，瞬间交叉确认计算无误！)* $\square$
