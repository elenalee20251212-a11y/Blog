---
title: PDE HW8 解答
date: 2026-12-30
tags:
category: mathematics/analysis-topology/pde-note
order: 27
---

# HW8 解答

题目见 [hw8.pdf](</D:/Vibe Coding/Book/books/Li Liying - Honor PDE (Course Notes & Homework)/hw8.pdf>)，“讲义”指 [PDE-note.pdf](</D:/Vibe Coding/Book/books/Li Liying - Honor PDE (Course Notes & Homework)/PDE-note.pdf>)（对应第六章 §6.1–6.5 抛物型偏微分方程、能量估计、Galerkin 逼近与 Banach 不动点法）。

**全文记号**：空间区域统一为区间 $(0, 1)$，$\|\cdot\|$ 始终表示 $L^2(0, 1)$ 范数 $\|f\| := \left(\int_0^1 |f(x)|^2\,dx\right)^{1/2}$。

**预设读者基础与阅读说明**：本文假设读者熟悉微积分（分部积分、Taylor 展开）、常微分方程基础及 $L^2(0, 1)$ 空间与 Cauchy–Schwarz 不等式，**不预设读者已学过讲义第六章**。下文先将本次作业用到的五套一般工具完整封装，阐明散度形式能量法、最优 Poincaré 常数、Banach 不动点法求周期解以及 Galerkin 截断误差分析的核心原理。

---

## 核心前置与一般工具封装

### 工具 1：散度形式抛物方程的能量方法（对应讲义 §6.2–6.3）

考察区间 $(0, 1)$ 上零 Dirichlet 边界条件的散度形式抛物方程：
$$w_t - \partial_x\bigl(a(x)\partial_x w\bigr) = F(t, x) + \partial_x G(t, x), \qquad w(t, 0) = w(t, 1) = 0,$$
其中扩散系数满足一致椭圆下界 $a(x) \ge \theta > 0$。将方程两边乘以 $w$ 并在 $(0, 1)$ 上积分：
- 时间导数项满足 $\int_0^1 w_t w\,dx = \frac{1}{2}\frac{d}{dt}\|w(t)\|^2$；
- 扩散项与散度右端项均作分部积分，因 $w(t, 0) = w(t, 1) = 0$，端点边界项全部消失：
  $$-\int_0^1 \partial_x(a\partial_x w)\,w\,dx = \int_0^1 a(x)|\partial_x w|^2\,dx \ge \theta\|\partial_x w\|^2, \qquad \int_0^1 (\partial_x G)\,w\,dx = -\int_0^1 G\,\partial_x w\,dx.$$

由此得到**抛物能量恒等式**：
$$\frac{1}{2}\frac{d}{dt}\|w(t)\|^2 + \int_0^1 a(x)|\partial_x w(t, x)|^2\,dx = \int_0^1 F(t, x)w(t, x)\,dx - \int_0^1 G(t, x)\,\partial_x w(t, x)\,dx.$$

**为何“散度形式”在变系数问题中至关重要（第 1 题核心洞察）**？若把 $\partial_x(a_n\partial_x u_n)$ 强行展开成 $a_n u_{n,xx} + a_n' u_{n,x}$，就会对高频振荡系数 $a_n(x) = 2 + n^{-1}\sin(n^2 x)$ 求导，长出随 $n \to \infty$ 发散的导数项 $a_n'(x) = n\cos(n^2 x) = O(n)$！而把误差方程保持在**散度形式** $\partial_x\bigl((a_n - 2)\partial_x v\bigr)$ 中，分部积分会把外层导数 $\partial_x$ 转移到测试函数 $w_n$ 上，**完全避免对 $a_n(x)$ 求导**，只用到一致小量 $|a_n(x) - 2| \le n^{-1}$。

---

### 工具 2：Cauchy–Young 不等式与 Gronwall 不等式（增长与指数衰减统一版）

1. **带参数 Cauchy–Young 不等式**：对任意 $a, b \in \mathbb{R}$ 与 $\delta > 0$，
   $$|ab| \le \delta a^2 + \frac{1}{4\delta}b^2.$$
   在抛物能量估计中，只要右端出现交叉项 $G\,\partial_x w$，就选取合适参数 $\delta$ 使 $\delta\|\partial_x w\|^2$ 被左端耗散项 $\theta\|\partial_x w\|^2$ 吸收。
2. **Gronwall 不等式（含负系数指数衰减）**：设 $E \in C^1[0, T]$（或绝对连续）满足微分不等式
   $$E'(t) \le \alpha E(t) + B(t), \qquad t \in [0, T],$$
   其中常数 $\alpha \in \mathbb{R}$（可正可负！），$B$ 可积。两边同乘正的积分因子 $e^{-\alpha t}$，左侧恰合为全导数 $\frac{d}{dt}\bigl(e^{-\alpha t} E(t)\bigr) \le e^{-\alpha t} B(t)$。在 $[0, t]$ 上积分并乘回 $e^{\alpha t}$ 立得
   $$E(t) \le e^{\alpha t} E(0) + \int_0^t e^{\alpha(t - s)} B(s)\,ds.$$
   两个高频特例：
   - 当 $\alpha = -\lambda < 0$ 且 $B \equiv 0$ 时（第 2 题）：$E'(t) \le -\lambda E(t) \implies E(t) \le e^{-\lambda t} E(0)$（**指数衰减**）；
   - 当 $\alpha > 0$ 且 $B \ge 0$ 时（第 3 题）：$E(t) \le e^{\alpha t}\left(E(0) + \int_0^t B(s)\,ds\right)$（**指数增长控界**）。

   在能量估计中（如第 3 题 (d)），标准两步顺序是：**先丢弃左端非负耗散项 $\|\partial_x u\|^2$ 用 Gronwall 控住 $\|u(t)\|^2$，再将原能量不等式在 $[0, T]$ 上积分，代回 $\|u(t)\|^2$ 上界即可同时控住耗散积分 $\int_0^T \|\partial_x u(t)\|^2\,dt$**。

---

### 工具 3：区间 $(0, 1)$ 上的正弦正交基、Parseval 恒等式与最佳 Poincaré 不等式

在区间 $(0, 1)$ 上，算子 $-\partial_{xx}$ 配零 Dirichlet 边界条件的特征函数构成 $L^2(0, 1)$ 的正交基 $\{\sin(k\pi x)\}_{k=1}^\infty$，满足基本正交关系（由积化和差直接验证）：
$$\int_0^1 \sin(k\pi x)\sin(j\pi x)\,dx = \frac{1}{2}\delta_{kj}, \qquad \int_0^1 \cos(k\pi x)\cos(j\pi x)\,dx = \frac{1}{2}\delta_{kj} \qquad (k, j \ge 1).$$

由此直接读出两条极实用的公式：
1. **有限正弦展开的 Parseval 恒等式（第 3 题核心）**：对 $u_m(t, x) = \sum_{k=1}^m d_k(t)\sin(k\pi x)$，逐项求导得 $\partial_x u_m(t, x) = \sum_{k=1}^m k\pi d_k(t)\cos(k\pi x)$，利用上面两组正交关系立得
   $$\|u_m(t)\|^2 = \frac{1}{2}\sum_{k=1}^m |d_k(t)|^2, \qquad \|\partial_x u_m(t)\|^2 = \frac{1}{2}\sum_{k=1}^m (k\pi)^2 |d_k(t)|^2.$$
2. **$(0, 1)$ 上的最佳 Poincaré 不等式（第 2 题提示的来源）**：对任意 $w \in C_0^1(0, 1)$，将其展开为正弦级数 $w(x) = \sum_{k=1}^\infty c_k\sin(k\pi x)$，由 Parseval 恒等式得
   $$\|w_x\|^2 = \frac{1}{2}\sum_{k=1}^\infty (k\pi)^2 c_k^2 \ge \pi^2\cdot\frac{1}{2}\sum_{k=1}^\infty c_k^2 = \pi^2\|w\|^2.$$
   再由 $H_0^1(0, 1) = \overline{C_c^\infty(0, 1)}^{\|\cdot\|_{H^1}}$ 的稠密性，该不等式 $\pi^2\|w\|^2 \le \|w_x\|^2$ 对一切 $w \in H_0^1(0, 1)$ 均成立。这里常数 $\pi^2$ 正是 $-\partial_{xx}$ 的第一 Dirichlet 特征值（对 $w(x) = \sin(\pi x)$ 恰好取等）。

---

### 工具 4：Banach 不动点定理与庞加莱回归映射（对应讲义 §6.5，第 2 题）

**定理（Banach 不动点定理 / 压缩映射原理）**：设 $(X, d)$ 是非空完备度量空间（特别地，Hilbert 空间 $L^2(0, 1)$），映射 $A: X \to X$ 满足严格压缩条件
$$d\bigl(A(g), A(h)\bigr) \le \gamma\,d(g, h) \qquad (\forall g, h \in X),$$
其中常数 $\gamma \in [0, 1)$。则 $A$ 在 $X$ 中存在唯一不动点 $g_* = A(g_*)$。

*简明自证*：任取 $g_0 \in X$，迭代定义 $g_{n+1} := A(g_n)$，归纳得 $d(g_{k+1}, g_k) \le \gamma^k d(g_1, g_0)$，由三角不等式对一切 $m \ge 1$ 有 $d(g_n, g_{n+m}) \le \frac{\gamma^n}{1 - \gamma}d(g_1, g_0) \to 0$，故 $\{g_n\}$ 是完备空间 $X$ 中的 Cauchy 列，收敛到某 $g_* \in X$；由 $A$ 连续在 $g_{n+1} = A(g_n)$ 两边取极限得 $g_* = A(g_*)$。若 $g_*, \widetilde{g}_*$ 均为不动点，则 $d(g_*, \widetilde{g}_*) = d(A(g_*), A(\widetilde{g}_*)) \le \gamma\,d(g_*, \widetilde{g}_*)$，由 $\gamma < 1$ 迫使 $g_* = \widetilde{g}_*$。$\square$

**如何用它找时间周期解（庞加莱回归映射思想）**？考虑受 $1$-周期外力驱动的抛物方程，以 $u_g(t, \cdot)$ 记初值为 $g$ 的解。定义走过一个周期的**时间-$1$ 演化算子（Poincaré map）** $A(g) := u_g(1, \cdot)$。如果能证明 $A$ 在 $L^2(0, 1)$ 上严格压缩，它就有唯一不动点 $g_*$，满足 $u_{g_*}(1, \cdot) = g_* = u_{g_*}(0, \cdot)$；由于外力 $1$-周期，平移后的函数 $v(t, x) := u_{g_*}(t + 1, x)$ 与 $u_{g_*}(t, x)$ 满足完全相同的方程与初值，由初值唯一性立得 $u_{g_*}(t + 1, \cdot) \equiv u_{g_*}(t, \cdot)$，即存在全局唯一的 $1$-周期解！

---

### 工具 5：Galerkin 逼近法的核心机制（对应讲义 §6.4，第 3 题）

**Galerkin 方法**把无穷维 PDE 截断到有限维正交子空间 $V_m := \operatorname{span}\{\sin(\pi x), \dots, \sin(m\pi x)\}$ 中求解：寻找形如 $u_m(t, x) = \sum_{k=1}^m d_k(t)\sin(k\pi x)$ 的函数，使得：
1. **残差与 $V_m$ 正交（投影方程）**：记方程残差 $R_m := (u_m)_t - (u_m)_{xx} - 2\cos(\pi x)u_m$，要求
   $$\int_0^1 R_m(t, x)\sin(j\pi x)\,dx = 0, \qquad j = 1, 2, \dots, m;$$
2. **初值取 $L^2$ 正交投影**：$u_m(0, \cdot) = \pi_{V_m} u(0, \cdot)$（本题 $u(0, x) = \sin(\pi x)$ 已经落在 $V_m$ 内，故 $u_m(0, x) = \sin(\pi x)$ 精确成立）。

这个机制自动带来两个关键后果：
- 投影方程直接化为关于系数向量 $(d_1(t), \dots, d_m(t))$ 的有限维线性 ODE 组；
- 由于 $u_m(t, \cdot) \in V_m$ 而 $R_m(t, \cdot) \perp V_m$，在能量估计中必有 $\int_0^1 R_m(t, x)u_m(t, x)\,dx = 0$，因此逼近解 $u_m$ 满足与真解完全平行的能量不等式（且常数与 $m$ 无关），而残差 $R_m$ 完全落在高频溢出模态中。

---

## 第 1 题

**原题**：

1. In this problem we consider a heat equation with a spatially varying diffusion coefficient.
   For $n \ge 1$, let $a_n(x) = 2 + n^{-1}\sin(n^2 x)$. Let $u_n$ be the classical solution of
   $$\begin{cases}
   \partial_t u_n = \partial_x(a_n \partial_x u_n), & t > 0,\ 0 < x < 1, \\
   u_n(t, 0) = u_n(t, 1) = 0, & t > 0, \\
   u_n(0, x) = \sin(\pi x), & 0 \le x \le 1.
   \end{cases}$$
   Let $v(t, x) = e^{-2\pi^2 t}\sin(\pi x)$ and write $w_n = u_n - v$.
   **(a)** [10 points] Derive the equation for $w_n$ in divergence form. Prove that
   $$\frac{d}{dt}\|w_n(t)\|^2 + \|\partial_x w_n(t)\|^2 \le \frac{1}{n^2}\|\partial_x v(t)\|^2.$$
   **(b)** [10 points] Deduce that for every $t \ge 0$,
   $$\|u_n(t) - v(t)\|^2 + \int_0^t \|\partial_x u_n(s) - \partial_x v(s)\|^2\,ds \le \frac{1 - e^{-4\pi^2 t}}{8n^2}.$$

**[Total for Question 1: 20 points]**

**解答**：

**核心思路**：直接观察 $v(t, x) = e^{-2\pi^2 t}\sin(\pi x)$ 正是常系数热方程 $\partial_t v = \partial_x(2\partial_x v)$ 具有相同初边值的精确解。把 $u_n$ 与 $v$ 的方程相减并配凑出 $\partial_x(a_n \partial_x w_n)$，右端自然留在散度形式 $\partial_x\bigl((a_n - 2)\partial_x v\bigr)$ 中，从而分部积分时完全不必对高频振荡系数 $a_n(x)$ 求导（工具 1）。再利用一致下界 $a_n(x) \ge 1$、偏差界 $|a_n(x) - 2| \le \frac{1}{n}$ 以及 Cauchy–Young 不等式吸收右端交叉项，即得（a）；将（a）从 $0$ 积分到 $t$ 并显式计算 $\|\partial_x v(s)\|^2$ 即得（b）。

**(a)** 先验证 $v(t, x) = e^{-2\pi^2 t}\sin(\pi x)$ 满足的方程：直接求导有
$$\partial_t v = -2\pi^2 e^{-2\pi^2 t}\sin(\pi x), \qquad \partial_{xx} v = -\pi^2 e^{-2\pi^2 t}\sin(\pi x),$$
因此 $\partial_t v = 2\partial_{xx} v = \partial_x(2\partial_x v)$，且满足相同的初边值条件 $v(t, 0) = v(t, 1) = 0$ 与 $v(0, x) = \sin(\pi x)$。

令 $w_n := u_n - v$，将两方程相减并拆出 $a_n\partial_x w_n$：
$$\begin{aligned}
\partial_t w_n
&= \partial_t u_n - \partial_t v \\
&= \partial_x(a_n\partial_x u_n) - \partial_x(2\partial_x v) \\
&= \partial_x\bigl(a_n\partial_x(u_n - v)\bigr) + \partial_x\bigl((a_n - 2)\partial_x v\bigr).
\end{aligned}$$
移项即得 $w_n$ 的**散度形式方程**（附带零初边值）：
$$\boxed{\partial_t w_n - \partial_x(a_n\partial_x w_n) = \partial_x\bigl((a_n - 2)\partial_x v\bigr), \qquad w_n(t, 0) = w_n(t, 1) = 0,\quad w_n(0, x) = 0,}$$
其中 $a_n(x) - 2 = n^{-1}\sin(n^2 x)$。

将方程两边乘以 $w_n$ 在 $(0, 1)$ 上积分，对两边散度项均分部积分（因 $w_n(t, 0) = w_n(t, 1) = 0$，边界项消失；工具 1），得到
$$\frac{1}{2}\frac{d}{dt}\|w_n(t)\|^2 + \int_0^1 a_n(x)|\partial_x w_n(t, x)|^2\,dx = -\int_0^1 \bigl(a_n(x) - 2\bigr)\,\partial_x v(t, x)\,\partial_x w_n(t, x)\,dx.$$
利用 $n \ge 1$ 时的两条逐点界：
$$a_n(x) = 2 + \frac{\sin(n^2 x)}{n} \ge 2 - \frac{1}{n} \ge 1, \qquad |a_n(x) - 2| = \frac{|\sin(n^2 x)|}{n} \le \frac{1}{n}.$$
左端扩散项有下界 $\int_0^1 a_n|\partial_x w_n|^2\,dx \ge \|\partial_x w_n\|^2$；右端套用 Cauchy–Young 不等式（工具 2，取 $\delta = \frac{1}{2}$ 以把一半耗散项用于吸收）：
$$\begin{aligned}
\left|-\int_0^1 (a_n - 2)\,\partial_x v\,\partial_x w_n\,dx\right|
&\le \int_0^1 \frac{1}{n}|\partial_x v|\,|\partial_x w_n|\,dx \\
&\le \frac{1}{2}\int_0^1 |\partial_x w_n|^2\,dx + \frac{1}{2n^2}\int_0^1 |\partial_x v|^2\,dx \\
&= \frac{1}{2}\|\partial_x w_n(t)\|^2 + \frac{1}{2n^2}\|\partial_x v(t)\|^2.
\end{aligned}$$
代入能量恒等式并移去 $\frac{1}{2}\|\partial_x w_n(t)\|^2$，得
$$\frac{1}{2}\frac{d}{dt}\|w_n(t)\|^2 + \frac{1}{2}\|\partial_x w_n(t)\|^2 \le \frac{1}{2n^2}\|\partial_x v(t)\|^2.$$
两边同乘 $2$，即证
$$\boxed{\frac{d}{dt}\|w_n(t)\|^2 + \|\partial_x w_n(t)\|^2 \le \frac{1}{n^2}\|\partial_x v(t)\|^2.}$$

**(b)** 将第（a）问的不等式在时间区间 $[0, t]$ 上积分。因初始差 $w_n(0, x) = u_n(0, x) - v(0, x) \equiv 0$，有 $\|w_n(0)\|^2 = 0$，故
$$\|w_n(t)\|^2 + \int_0^t \|\partial_x w_n(s)\|^2\,ds \le \frac{1}{n^2}\int_0^t \|\partial_x v(s)\|^2\,ds.$$
直接计算 $\partial_x v(s, x) = \pi e^{-2\pi^2 s}\cos(\pi x)$ 的 $L^2$ 范数平方（由 $\int_0^1 \cos^2(\pi x)\,dx = \frac{1}{2}$；工具 3）：
$$\|\partial_x v(s)\|^2 = \pi^2 e^{-4\pi^2 s}\int_0^1 \cos^2(\pi x)\,dx = \frac{\pi^2}{2}e^{-4\pi^2 s}.$$
对 $s \in [0, t]$ 积分：
$$\int_0^t \|\partial_x v(s)\|^2\,ds = \frac{\pi^2}{2}\int_0^t e^{-4\pi^2 s}\,ds = \frac{\pi^2}{2}\cdot\frac{1 - e^{-4\pi^2 t}}{4\pi^2} = \frac{1 - e^{-4\pi^2 t}}{8}.$$
代回上式并还原 $w_n = u_n - v$，即证对一切 $t \ge 0$ 有
$$\boxed{\|u_n(t) - v(t)\|^2 + \int_0^t \|\partial_x u_n(s) - \partial_x v(s)\|^2\,ds \le \frac{1 - e^{-4\pi^2 t}}{8n^2}.}$$

---

## 第 2 题

**原题**：

2. Consider a nonlinear heat equation with a time-periodic source term:
   $$\begin{cases}
   u_t - u_{xx} = \sin u + \cos(2\pi t), & t > 0,\ 0 < x < 1, \\
   u(t, 0) = u(t, 1) = 0.
   \end{cases}$$
   For each $g \in L^2(0, 1)$, let $u_g$ denote the weak solution with $u_g(0) = g$. In this problem we assume initial-value existence and uniqueness, and the usual energy identity.
   **(a)** [10 points] Show that for all $g, h \in L^2(0, 1)$,
   $$\|u_g(t) - u_h(t)\| \le e^{-(\pi^2 - 1)t}\|g - h\|, \qquad t > 0.$$
   *Hint:* for $w \in \mathcal{C}_0^1(0, 1)$, $\pi^2\|w\|^2 \le \|w_x\|^2$.

   **(b)** [10 points] Define
   $$A : L^2(0, 1) \to L^2(0, 1), \qquad g \mapsto u_g(1, \cdot).$$
   Show that $A$ has a unique fixed point $g_*$. Writing $u_* = u_{g_*}$, prove that $u_*(t + 1, \cdot) = u_*(t, \cdot)$ for every $t \ge 0$. That is, there is an initial value $g_*$ such that the solution is $1$-periodic in time.

   **(c)** [10 points] Show that for every $g \in L^2(0, 1)$,
   $$\|u_g(t) - u_*(t)\| \le e^{-(\pi^2 - 1)t}\|g - u_*(0)\|, \qquad t > 0.$$

**[Total for Question 2: 30 points]**

**解答**：

**核心思路**：本题综合运用最佳 Poincaré 耗散（工具 3）与 Banach 不动点定理 + 庞加莱回归映射（工具 4）：

- （a）取两解之差 $w := u_g - u_h$，时间周期源项 $\cos(2\pi t)$ 精确消去。由中值定理，非线性项 $\sin u$ 的 Lipschitz 常数仅为 $1$，而区间的扩散耗散项由最佳 Poincaré 不等式提供速率 $\pi^2 \approx 9.87 > 1$ 的阻尼——耗散压过非线性增长，从而得到净衰减率 $\pi^2 - 1 > 0$ 的全局 $L^2$ 指数压缩；
- （b）取 $t = 1$ 即知 $A(g) = u_g(1, \cdot)$ 是完备空间 $L^2(0, 1)$ 上的严格压缩映射（压缩因子 $e^{-(\pi^2 - 1)} < 1$），由 Banach 不动点定理得唯一不动点 $g_*$；再验证平移函数 $v(t, \cdot) := u_*(t + 1, \cdot)$ 满足完全相同的方程与初值，由唯一性立得 $1$-周期性；
- （c）直接把（a）中的 $h$ 取成不动点 $g_* = u_*(0)$ 即可，说明唯一周期解 $u_*$ 全局指数吸引一切初值的解。

**(a)** 对任意 $g, h \in L^2(0, 1)$，记差函数 $w(t, x) := u_g(t, x) - u_h(t, x)$。两方程相减，外源 $\cos(2\pi t)$ 抵消，故 $w$ 是以下零边值初值问题的弱解：
$$w_t - w_{xx} = \sin(u_g) - \sin(u_h), \qquad w(t, 0) = w(t, 1) = 0, \qquad w(0) = g - h.$$
由题设的通常能量恒等式（将方程乘以 $w$ 积分并对 $-w_{xx}w$ 分部积分；工具 1），对几乎处处的 $t > 0$ 有
$$\frac{1}{2}\frac{d}{dt}\|w(t)\|^2 + \|w_x(t)\|^2 = \int_0^1 \bigl(\sin(u_g(t, x)) - \sin(u_h(t, x))\bigr)\,w(t, x)\,dx.$$
分别估计左、右两端：
- **右端（Lipschitz 控制）**：因为 $\frac{d}{ds}\sin s = \cos s$ 满足 $|\cos s| \le 1$，由中值定理对任意实数 $a, b$ 有 $|\sin a - \sin b| \le |a - b|$，从而
  $$\bigl(\sin(u_g) - \sin(u_h)\bigr)\,w \le |\sin(u_g) - \sin(u_h)|\,|u_g - u_h| \le |u_g - u_h|^2 = |w|^2.$$
  积分得右端 $\le \|w(t)\|^2$。
- **左端（最佳 Poincaré 耗散）**：由题目提示，不等式 $\pi^2\|w\|^2 \le \|w_x\|^2$ 对一切 $w \in C_0^1(0, 1)$ 成立（亦可由正弦级数 Parseval 恒等式直接证得；工具 3）；因 $C_c^\infty(0, 1) \subset C_0^1(0, 1)$ 在 $H_0^1(0, 1)$ 中稠密，取逼近列过极限知它对一切 $w(t) \in H_0^1(0, 1)$ 成立，故 $\|w_x(t)\|^2 \ge \pi^2\|w(t)\|^2$。

合并两式得
$$\frac{1}{2}\frac{d}{dt}\|w(t)\|^2 + \pi^2\|w(t)\|^2 \le \|w(t)\|^2 \implies \frac{d}{dt}\|w(t)\|^2 \le -2(\pi^2 - 1)\|w(t)\|^2.$$
两边同乘积分因子 $e^{2(\pi^2 - 1)t}$ 得 $\frac{d}{dt}\bigl(e^{2(\pi^2 - 1)t}\|w(t)\|^2\bigr) \le 0$（指数衰减 Gronwall 不等式；工具 2），在 $[0, t]$ 上积分即得对一切 $t > 0$ 有
$$\|w(t)\|^2 \le e^{-2(\pi^2 - 1)t}\|w(0)\|^2 = e^{-2(\pi^2 - 1)t}\|g - h\|^2.$$
两边开平方即证
$$\boxed{\|u_g(t) - u_h(t)\| \le e^{-(\pi^2 - 1)t}\|g - h\|, \qquad t > 0.}$$

**(b)** **第一步：证明 $A$ 存在唯一不动点 $g_*$。** 空间 $L^2(0, 1)$ 是完备的度量空间（Hilbert 空间）。由题设的弱解存在性（结合讲义 §6.2 引理 6.1 的时间连续性 $u_g \in C([0, T]; L^2(0, 1))$），$A(g) = u_g(1, \cdot) \in L^2(0, 1)$ 良定义。在（a）的估计中取 $t = 1$，得对任意 $g, h \in L^2(0, 1)$：
$$\|A(g) - A(h)\| = \|u_g(1, \cdot) - u_h(1, \cdot)\| \le \gamma\,\|g - h\|, \qquad \gamma := e^{-(\pi^2 - 1)}.$$
由于 $\pi^2 > 1$，压缩常数满足 $0 < \gamma < 1$，故 $A: L^2(0, 1) \to L^2(0, 1)$ 是严格压缩映射。由 Banach 不动点定理（工具 4），存在唯一的 $g_* \in L^2(0, 1)$ 使得 $A(g_*) = g_*$，即 $u_{g_*}(1, \cdot) = g_*$。

**第二步：证明 $u_* := u_{g_*}$ 是时间 $1$-周期解。** 对任意 $t \ge 0$ 定义时间平移函数
$$v(t, x) := u_*(t + 1, x).$$
检验 $v$ 所满足的方程、边值与初值：
1. 方程与边值：因外力项满足 $\cos\bigl(2\pi(t + 1)\bigr) = \cos(2\pi t)$，把原方程的弱形式在时间轴上平移 $1$ 个单位，立即得到 $v$ 满足同一个非线性抛物方程 $v_t - v_{xx} = \sin v + \cos(2\pi t)$ 以及零边界条件 $v(t, 0) = v(t, 1) = 0$；
2. 初值：在 $t = 0$ 处，由 $g_*$ 是 $A$ 的不动点有
   $$v(0, \cdot) = u_*(1, \cdot) = A(g_*) = g_* = u_*(0, \cdot).$$

于是 $v$ 与 $u_*$ 是同一个初边值问题、具有完全相同初值 $g_*$ 的两个弱解。由题设的初值唯一性（亦可直接对 $v$ 与 $u_*$ 套用（a）的估计，初值差 $\|v(0) - u_*(0)\| = 0$ 迫使 $\|v(t) - u_*(t)\| = 0$），必有 $v(t, \cdot) = u_*(t, \cdot)$ 对一切 $t \ge 0$ 成立，即
$$\boxed{u_*(t + 1, \cdot) = u_*(t, \cdot), \qquad \forall t \ge 0.}$$

**(c)** 因为 $u_* = u_{g_*}$ 满足 $u_*(0) = g_* \in L^2(0, 1)$，对任意 $g \in L^2(0, 1)$ 直接在第（a）问的估计中取 $h = g_* = u_*(0)$，立得
$$\boxed{\|u_g(t) - u_*(t)\| = \|u_g(t) - u_{g_*}(t)\| \le e^{-(\pi^2 - 1)t}\|g - g_*\| = e^{-(\pi^2 - 1)t}\|g - u_*(0)\|, \qquad t > 0.}$$

*(注：此不等式说明 $1$-周期解 $u_*$ 是全局指数吸引子——无论从什么初始状态 $g \in L^2(0, 1)$ 出发，解的初始记忆都以 $e^{-(\pi^2 - 1)t}$ 的速率迅速衰减，最终同步趋近于唯一的周期响应 $u_*$。)*

---

## 第 3 题

**原题**：

3. Let $u$ be a classical solution to
   $$\begin{cases}
   u_t - u_{xx} = 2\cos(\pi x)u, & 0 < x < 1,\ t > 0, \\
   u(t, 0) = u(t, 1) = 0, \\
   u(0, x) = \sin(\pi x).
   \end{cases}$$
   For $m \ge 2$, let
   $$u_m(t, x) = \sum_{k=1}^m d_k(t)\sin(k\pi x), \qquad u_m(0, x) = \sin(\pi x),$$
   be its Galerkin approximation. You may assume $u$ is smooth.
   **(a)** [10 points] Derive the coefficient equations
   $$d_k' + (k\pi)^2 d_k = d_{k-1} + d_{k+1}, \qquad 1 \le k \le m,$$
   where $d_0 = d_{m+1} = 0$. Determine the initial values $d_k(0)$.

   **(b)** [10 points] Prove that for $2 \le k \le m$,
   $$d_k^{(j)}(0) = 0 \quad (0 \le j < k - 1), \qquad d_k^{(k-1)}(0) = 1.$$
   Deduce that $d_k(t) = t^{k-1}/(k - 1)! + O(t^k)$ as $t \downarrow 0$.

   **(c)** [10 points] Define the residual $R_m = (u_m)_t - (u_m)_{xx} - 2\cos(\pi x)u_m$. Prove the exact identity
   $$R_m(t, x) = -d_m(t)\sin\bigl((m + 1)\pi x\bigr).$$

   **(d)** [10 points] Show that
   $$\frac{1}{2}\frac{d}{dt}\|u_m(t)\|^2 + \|\partial_x u_m(t)\|^2 \le 2\|u_m(t)\|^2,$$
   and deduce that for every $T > 0$,
   $$\int_0^T m^2 |d_m(t)|^2\,dt \le C_T,$$
   where $C_T$ is independent of $m$.

   **(e)** [10 points] For every $z \in \mathcal{C}^\infty([0, 1])$ with $z(0) = z(1) = 0$, show that
   $$\left|\int_0^1 z(x)\sin\bigl((m + 1)\pi x\bigr)\,dx\right| \le \frac{1}{\sqrt{2}\,\pi(m + 1)}\|z_x\|.$$
   By setting $z = u - u_m$, show that for some $C_T$ independent of $m$,
   $$\max_{0 \le t \le T}\|u(t) - u_m(t)\| \le \frac{C_T}{m(m + 1)}.$$

**[Total for Question 3: 50 points]**

**解答**：

**核心思路**：本题完整展示 Galerkin 逼近的定量误差分析。

- **（a）与（c）共享同一条精确三角恒等式**：乘以势函数 $2\cos(\pi x)$ 在正弦基下只做**最近邻模态耦合**——$2\cos(\pi x)\sin(k\pi x) = \sin((k + 1)\pi x) + \sin((k - 1)\pi x)$。把残差 $R_m = (u_m)_t - (u_m)_{xx} - 2\cos(\pi x)u_m$ 直接展开重排指标，立刻同时看到两件事：前 $m$ 个模态系数归零给出（a）的 ODE 组，而第 $m$ 个模态往右“溢出”到第 $m + 1$ 阶的唯一一项就是（c）的精确残差 $-d_m(t)\sin((m + 1)\pi x)$；
- **（b）的清晰结构**：因为初始能量全部在 $k = 1$ 模态（$d_1(0) = 1$，其余为 $0$），而耦合每次只能把模态编号推高 $1$ 格（$k - 1 \to k$），对导数阶数 $j$ 做归纳立刻证明第 $k$ 个模态直到第 $k - 1$ 阶导数才首次被点亮且系数恰好为 $1$；
- **（d）与（e）如何合出 $O\bigl(\frac{1}{m(m + 1)}\bigr)$ 的二阶收敛率**：
  1. （d）利用残差与逼近空间正交（$R_m \perp u_m$；工具 5）做能量估计，先舍耗散项用 Gronwall 控住 $\|u_m\|^2$，再积分回代控住与 $m$ 无关的 $\int_0^T \|\partial_x u_m\|^2\,dt$（工具 2），最后由正弦展开的 Parseval 恒等式提取第 $m$ 项 $(m\pi)^2|d_m|^2$（工具 3），获得第一重衰减因子 $\frac{1}{m}$；
  2. （e）用一次分部积分把高频残差 $\sin((m + 1)\pi x)$ 对误差 $z = u - u_m$ 的配对转给 $z_x$，借助高频振荡抵消多榨出第二重衰减因子 $\frac{1}{m + 1}$（即 $H^{-1}$ 范数下的衰减）；再将 $\|z_x\|$ 吸收回误差方程左端的耗散项 $\|z_x\|^2$，用 Gronwall 合并两重衰减因子即得 $O\bigl(\frac{1}{m(m + 1)}\bigr)$。

**(a)** 先用积化和差恒等式计算势函数 $2\cos(\pi x)$ 在每个基函数上的作用：对任意正整数 $k \ge 1$，
$$2\cos(\pi x)\sin(k\pi x) = \sin\bigl((k + 1)\pi x\bigr) + \sin\bigl((k - 1)\pi x\bigr)$$
（当 $k = 1$ 时，$\sin(0) = 0$，恒等式 $2\cos(\pi x)\sin(\pi x) = \sin(2\pi x) + 0$ 依然精确成立）。

将 $u_m(t, x) = \sum_{k=1}^m d_k(t)\sin(k\pi x)$ 代入算子，并约定 $d_0(t) \equiv 0$、$d_{m+1}(t) \equiv 0$，重排求和指标：
$$\begin{aligned}
2\cos(\pi x)u_m(t, x)
&= \sum_{k=1}^m d_k(t)\sin\bigl((k + 1)\pi x\bigr) + \sum_{k=1}^m d_k(t)\sin\bigl((k - 1)\pi x\bigr) \\
&= \sum_{j=2}^{m+1} d_{j-1}(t)\sin(j\pi x) + \sum_{j=0}^{m-1} d_{j+1}(t)\sin(j\pi x) \\
&= \sum_{k=1}^m \bigl(d_{k-1}(t) + d_{k+1}(t)\bigr)\sin(k\pi x) + d_m(t)\sin\bigl((m + 1)\pi x\bigr)
\end{aligned}$$
（最后一步用到 $d_0 = 0$ 补齐第一项的 $k = 1$、$\sin(0) = 0$ 去掉第二项的 $j = 0$、以及 $d_{m+1} = 0$ 补齐第二项的 $k = m$）。

由此直接得到残差 $R_m := (u_m)_t - (u_m)_{xx} - 2\cos(\pi x)u_m$ 的**精确展开式**：
$$R_m(t, x) = \sum_{k=1}^m \Bigl(d_k'(t) + (k\pi)^2 d_k(t) - d_{k-1}(t) - d_{k+1}(t)\Bigr)\sin(k\pi x) - d_m(t)\sin\bigl((m + 1)\pi x\bigr).$$
按 Galerkin 逼近定义（工具 5），对每个 $1 \le j \le m$ 要求 $\int_0^1 R_m(t, x)\sin(j\pi x)\,dx = 0$。利用正弦基的正交关系 $\int_0^1 \sin(k\pi x)\sin(j\pi x)\,dx = \frac{1}{2}\delta_{kj}$（工具 3；特别地，最后一项 $\sin((m + 1)\pi x)$ 与所有 $1 \le j \le m$ 的 $\sin(j\pi x)$ 正交），立得系数方程组：
$$\boxed{d_k'(t) + (k\pi)^2 d_k(t) = d_{k-1}(t) + d_{k+1}(t), \qquad 1 \le k \le m \quad (d_0 = d_{m+1} = 0).}$$

**初值确定**：由 $u_m(0, x) = \sum_{k=1}^m d_k(0)\sin(k\pi x) = \sin(\pi x)$ 及 $\{\sin(k\pi x)\}_{k=1}^m$ 的线性无关性（或两边与 $\sin(j\pi x)$ 作内积），立得
$$\boxed{d_1(0) = 1, \qquad d_k(0) = 0 \quad (2 \le k \le m).}$$

**(b)** 因为 $(d_1, \dots, d_m)$ 求解常系数线性常微分方程组，每个 $d_k$ 均属于 $C^\infty([0, \infty))$。将（a）中的方程改写为 $d_k' = d_{k-1} + d_{k+1} - (k\pi)^2 d_k$，两边对 $t$ 连续求 $j$ 阶导数并在 $t = 0$ 取值，得到递推关系（约定 $d_0^{(j)}(0) = d_{m+1}^{(j)}(0) = 0$）：
$$d_k^{(j+1)}(0) = d_{k-1}^{(j)}(0) + d_{k+1}^{(j)}(0) - (k\pi)^2 d_k^{(j)}(0), \qquad 1 \le k \le m,\ j \ge 0.$$

对导数阶数 $j \ge 0$ 作数学归纳，证明如下更统一的命题 $P(j)$：
1. 对一切满足 $j + 2 \le k \le m$ 的指标 $k$，均有 $d_k^{(j)}(0) = 0$；
2. 若 $j + 1 \le m$，则 $d_{j+1}^{(j)}(0) = 1$。

- **基础步（$j = 0$）**：由（a）已求出的初值，$d_1^{(0)}(0) = d_1(0) = 1$，且对一切 $2 \le k \le m$ 有 $d_k^{(0)}(0) = d_k(0) = 0$，故 $P(0)$ 成立。
- **归纳步**：设 $P(j)$ 对某个 $j \ge 0$ 成立，验证 $P(j + 1)$：
  1. 若 $(j + 1) + 2 \le k \le m$（即 $k \ge j + 3$），则 $k - 1 \ge j + 2$、$k \ge j + 3 > j + 2$，且 $k + 1$ 要么在 $[j + 4, m]$ 内（由归纳假设 $d_{k+1}^{(j)}(0) = 0$），要么等于 $m + 1$（由约定 $d_{m+1} \equiv 0$）。故递推式右端三项全为零，得 $d_k^{(j+1)}(0) = 0$。
  2. 若 $k = j + 2 \le m$，则 $k - 1 = j + 1 \le m$，由归纳假设有 $d_{k-1}^{(j)}(0) = d_{j+1}^{(j)}(0) = 1$；同时 $k = j + 2$ 满足 $d_k^{(j)}(0) = 0$，而 $k + 1 = j + 3$ 同样满足 $d_{k+1}^{(j)}(0) = 0$（无论 $j + 3 \le m$ 还是 $j + 3 = m + 1$）。代入递推式立得
     $$d_{j+2}^{(j+1)}(0) = 1 + 0 - \bigl((j + 2)\pi\bigr)^2\cdot 0 = 1.$$

由此归纳完成。对任意给定的 $2 \le k \le m$：当 $0 \le j < k - 1$ 时有 $k \ge j + 2$，由 $P(j)$ 第 1 条得 $d_k^{(j)}(0) = 0$；取 $j = k - 1$，由 $P(k - 1)$ 第 2 条得 $d_k^{(k-1)}(0) = 1$。即证
$$\boxed{d_k^{(j)}(0) = 0 \quad (0 \le j < k - 1), \qquad d_k^{(k-1)}(0) = 1 \qquad (2 \le k \le m).}$$

**推论（$t \downarrow 0$ 渐近式）**：因 $d_k \in C^\infty([0, \infty))$，在 $t = 0$ 处作 $k - 1$ 阶带 Peano / Lagrange 余项的 Taylor 展开：
$$d_k(t) = \sum_{j=0}^{k-1} \frac{d_k^{(j)}(0)}{j!} t^j + O(t^k) = \frac{t^{k-1}}{(k - 1)!} + O(t^k) \qquad (t \downarrow 0).$$

**(c)** 在第（a）问已经建立的精确展开式
$$R_m(t, x) = \sum_{k=1}^m \Bigl(d_k'(t) + (k\pi)^2 d_k(t) - d_{k-1}(t) - d_{k+1}(t)\Bigr)\sin(k\pi x) - d_m(t)\sin\bigl((m + 1)\pi x\bigr)$$
中，将（a）的系数方程 $d_k'(t) + (k\pi)^2 d_k(t) - d_{k-1}(t) - d_{k+1}(t) = 0$（$1 \le k \le m$）直接代入，求和项逐项归零，立刻得到精确恒等式：
$$\boxed{R_m(t, x) = -d_m(t)\sin\bigl((m + 1)\pi x\bigr).}$$

**(d)** **第一步：建立 $u_m$ 的能量微分不等式。** 将残差等式 $(u_m)_t - (u_m)_{xx} - 2\cos(\pi x)u_m = R_m$ 两边乘以 $u_m$ 并在 $(0, 1)$ 上积分。
- 右端积分 $\int_0^1 R_m(t, x)u_m(t, x)\,dx = 0$，因为由（c）知 $R_m$ 是 $\sin((m + 1)\pi x)$ 的倍数，而 $u_m(t, \cdot) \in \operatorname{span}\{\sin(\pi x), \dots, \sin(m\pi x)\}$，由正交性内积为零；
- 左端对 $-(u_m)_{xx} u_m$ 分部积分（因 $u_m(t, 0) = u_m(t, 1) = 0$，边界项消失），得到
  $$\frac{1}{2}\frac{d}{dt}\|u_m(t)\|^2 + \|\partial_x u_m(t)\|^2 = \int_0^1 2\cos(\pi x)|u_m(t, x)|^2\,dx.$$
因为 $\cos(\pi x) \le 1$，右端不超过 $2\int_0^1 |u_m(t, x)|^2\,dx = 2\|u_m(t)\|^2$，即证
$$\boxed{\frac{1}{2}\frac{d}{dt}\|u_m(t)\|^2 + \|\partial_x u_m(t)\|^2 \le 2\|u_m(t)\|^2.}$$

**第二步：先控 $L^2$ 范数再回代控 $H^1$ 耗散，提取 $m^2|d_m|^2$ 的一致界（工具 2）。**
1. 舍去左端非负项 $\|\partial_x u_m(t)\|^2$，得 $\frac{d}{dt}\|u_m(t)\|^2 \le 4\|u_m(t)\|^2$。由 Gronwall 不等式及 $\|u_m(0)\|^2 = \int_0^1 \sin^2(\pi x)\,dx = \frac{1}{2}$，得
   $$\|u_m(t)\|^2 \le e^{4t}\|u_m(0)\|^2 = \frac{1}{2}e^{4t} \qquad (\forall t \ge 0).$$
2. 将第一步的完整能量不等式在 $[0, T]$ 上积分，利用 $\|u_m(T)\|^2 \ge 0$ 与上面的上界：
   $$\int_0^T \|\partial_x u_m(t)\|^2\,dt \le \frac{1}{2}\|u_m(0)\|^2 + 2\int_0^T \|u_m(t)\|^2\,dt \le \frac{1}{4} + \int_0^T e^{4t}\,dt = \frac{1}{4} + \frac{e^{4T} - 1}{4} = \frac{e^{4T}}{4}.$$
3. 对 $\partial_x u_m(t, x) = \sum_{k=1}^m k\pi d_k(t)\cos(k\pi x)$ 套用余弦基的正交关系 $\int_0^1 \cos(k\pi x)\cos(j\pi x)\,dx = \frac{1}{2}\delta_{kj}$（Parseval 恒等式；工具 3），有 $\|\partial_x u_m(t)\|^2 = \frac{1}{2}\sum_{k=1}^m (k\pi)^2|d_k(t)|^2$。只保留最后一项 $k = m$（其余项均非负），得
   $$\|\partial_x u_m(t)\|^2 \ge \frac{\pi^2}{2}m^2|d_m(t)|^2.$$
   在 $[0, T]$ 上积分即得
   $$\boxed{\int_0^T m^2|d_m(t)|^2\,dt \le \frac{2}{\pi^2}\int_0^T \|\partial_x u_m(t)\|^2\,dt \le \frac{e^{4T}}{2\pi^2} =: C_T,}$$
   其中 $C_T = \frac{e^{4T}}{2\pi^2}$ 完全不依赖于 $m$。

**(e)** **第一步：高频振荡配对的 $H^{-1}$ 估计。** 任取 $z \in C^\infty([0, 1])$ 且 $z(0) = z(1) = 0$。将 $\sin\bigl((m + 1)\pi x\bigr) = \frac{d}{dx}\left(-\frac{\cos((m + 1)\pi x)}{(m + 1)\pi}\right)$ 代入并分部积分（边界项因 $z(0) = z(1) = 0$ 消失）：
$$\int_0^1 z(x)\sin\bigl((m + 1)\pi x\bigr)\,dx = \left[-z(x)\frac{\cos\bigl((m + 1)\pi x\bigr)}{(m + 1)\pi}\right]_0^1 + \frac{1}{(m + 1)\pi}\int_0^1 z_x(x)\cos\bigl((m + 1)\pi x\bigr)\,dx.$$
套用 Cauchy–Schwarz 不等式，并利用 $\|\cos\bigl((m + 1)\pi\cdot\bigr)\| = \left(\int_0^1 \cos^2((m + 1)\pi x)\,dx\right)^{1/2} = \frac{1}{\sqrt{2}}$，立得
$$\boxed{\left|\int_0^1 z(x)\sin\bigl((m + 1)\pi x\bigr)\,dx\right| \le \frac{1}{\pi(m + 1)}\|z_x\|\,\bigl\|\cos\bigl((m + 1)\pi\cdot\bigr)\bigr\| = \frac{1}{\sqrt{2}\,\pi(m + 1)}\|z_x\|.}$$

**第二步：建立误差方程并证明 $O\bigl(\frac{1}{m(m + 1)}\bigr)$ 收敛率。** 记误差函数 $z(t, x) := u(t, x) - u_m(t, x)$。由题设 $u$ 光滑且 $u_m$ 光滑，对每个 $t \in [0, T]$ 均有 $z(t, \cdot) \in C^\infty([0, 1])$ 且 $z(t, 0) = z(t, 1) = 0$，初值满足 $z(0, x) = \sin(\pi x) - \sin(\pi x) = 0$。

将真解方程 $u_t - u_{xx} - 2\cos(\pi x)u = 0$ 与（c）的残差等式 $(u_m)_t - (u_m)_{xx} - 2\cos(\pi x)u_m = -d_m(t)\sin((m + 1)\pi x)$ 相减，得误差方程：
$$z_t - z_{xx} - 2\cos(\pi x)z = d_m(t)\sin\bigl((m + 1)\pi x\bigr).$$
两边乘以 $z$ 在 $(0, 1)$ 上积分并分部积分（边界项因 $z(t, 0) = z(t, 1) = 0$ 消失）：
$$\frac{1}{2}\frac{d}{dt}\|z(t)\|^2 + \|z_x(t)\|^2 = \int_0^1 2\cos(\pi x)|z(t, x)|^2\,dx + d_m(t)\int_0^1 z(t, x)\sin\bigl((m + 1)\pi x\bigr)\,dx.$$
逐项估计右端两项：
- 第一项不超过 $2\|z(t)\|^2$；
- 第二项先套用第一步刚证好的不等式，再套用带参数 Cauchy–Young 不等式（工具 2，取 $\delta = 1$ 使 $\|z_x(t)\|^2$ 恰好全部被左端耗散项吸收）：
  $$\left|d_m(t)\int_0^1 z(t, x)\sin\bigl((m + 1)\pi x\bigr)\,dx\right| \le \frac{|d_m(t)|}{\sqrt{2}\,\pi(m + 1)}\|z_x(t)\| \le \|z_x(t)\|^2 + \frac{|d_m(t)|^2}{8\pi^2(m + 1)^2}.$$

代回并消去两端的 $\|z_x(t)\|^2$，整理得
$$\frac{1}{2}\frac{d}{dt}\|z(t)\|^2 \le 2\|z(t)\|^2 + \frac{|d_m(t)|^2}{8\pi^2(m + 1)^2} \implies \frac{d}{dt}\|z(t)\|^2 \le 4\|z(t)\|^2 + \frac{|d_m(t)|^2}{4\pi^2(m + 1)^2}.$$
因为 $\|z(0)\|^2 = 0$，由 Gronwall 不等式（工具 2），对一切 $t \in [0, T]$ 均有
$$\|z(t)\|^2 \le \frac{e^{4T}}{4\pi^2(m + 1)^2}\int_0^T |d_m(s)|^2\,ds = \frac{e^{4T}}{4\pi^2 m^2(m + 1)^2}\int_0^T m^2|d_m(s)|^2\,ds.$$
代入第（d）问已证的一致界 $\int_0^T m^2|d_m(s)|^2\,ds \le \frac{e^{4T}}{2\pi^2}$，得
$$\|z(t)\|^2 \le \frac{e^{8T}}{8\pi^4 m^2(m + 1)^2} \qquad (\forall t \in [0, T]).$$
两边开平方并对 $t \in [0, T]$ 取最大值，即证
$$\boxed{\max_{0 \le t \le T}\|u(t) - u_m(t)\| \le \frac{\widetilde{C}_T}{m(m + 1)}, \qquad \widetilde{C}_T := \frac{e^{4T}}{2\sqrt{2}\,\pi^2},}$$
其中常数 $\widetilde{C}_T$ 仅依赖 $T$，与 $m$ 无关。$\square$

*结构性注记*：从上述推导可以清晰看出二阶收敛率 $O(m^{-2})$ 的两个独立来源：第一个因子 $m^{-1}$ 来自（d）中 $H^1$ 耗散积分对高频系数 $d_m$ 的控制；第二个因子 $(m + 1)^{-1}$ 来自（e）中高频振荡项 $\sin((m + 1)\pi x)$ 在与光滑误差 $z$ 配对时的正负抵消（本质上是 $H^{-1}$ 范数比 $L^2$ 范数小一阶）。
