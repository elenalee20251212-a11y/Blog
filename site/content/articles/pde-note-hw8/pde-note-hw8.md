---
title: PDE HW8 解答
date: 2026-12-30
tags:
category: mathematics/analysis-topology/pde-note
order: 27
---

# PDE HW8 精讲与解答（抛物方程能量法、不动点法与 Galerkin 逼近）

**定位与预设基础**：本文完全独立，假设读者熟悉微积分（分部积分、Taylor 展开）、基本常微分方程以及 $L^2(0, 1)$ 空间与 Cauchy–Schwarz 不等式，**不预设读过第六章讲义或学过泛函分析**。下文先封装 4 个简洁干净的黑盒（散度型能量法、Cauchy–Young 与 Gronwall、正弦基与最佳 Poincaré、Banach 不动点法与 Galerkin 机制），再逐题给出完整且便于临场复推的解答。

**全文记号**：空间区域统一为 $\Omega = (0, 1)$，$\|\cdot\|$ 始终表示 $L^2(0, 1)$ 范数 $\|f\| := \left(\int_0^1 |f(x)|^2\,dx\right)^{1/2}$。

---

## 核心前置工具（干净黑盒）

### 工具 1：散度形式抛物方程的能量恒等式（第 1、2、3 题通用）

考察 $(0, 1)$ 上零 Dirichlet 边界条件的散度型抛物方程：
$$w_t - \partial_x\bigl(a(x)\partial_x w\bigr) = F(t, x) + \partial_x G(t, x), \qquad w(t, 0) = w(t, 1) = 0,$$
其中扩散系数满足一致椭圆下界 $a(x) \ge \theta > 0$。两边乘以 $w$ 在 $(0, 1)$ 上积分，利用 $\int_0^1 w_t w\,dx = \frac{1}{2}\frac{d}{dt}\|w\|^2$ 并对两个散度项分部积分（边界项因 $w(t, 0) = w(t, 1) = 0$ 全消失），立得**抛物能量恒等式**：
$$\frac{1}{2}\frac{d}{dt}\|w(t)\|^2 + \int_0^1 a(x)|\partial_x w(t, x)|^2\,dx = \int_0^1 F(t, x)w(t, x)\,dx - \int_0^1 G(t, x)\,\partial_x w(t, x)\,dx.$$

**为何第 1 题必须保持散度形式？** 若把 $\partial_x(a_n\partial_x u_n)$ 硬展开成 $a_n u_{n,xx} + a_n' u_{n,x}$，就会对高频系数 $a_n(x) = 2 + n^{-1}\sin(n^2 x)$ 求导，爆出 $a_n'(x) = n\cos(n^2 x) = O(n)$；把误差项留在散度形式 $\partial_x\bigl((a_n - 2)\partial_x v\bigr)$ 里，分部积分把外层 $\partial_x$ 移到 $w_n$ 上，**彻底避开对 $a_n$ 求导**，只用到一致小量 $|a_n - 2| \le n^{-1}$！

---

### 工具 2：带参数 Cauchy–Young 与正/负系数 Gronwall 不等式（第 1、2、3 题）

1. **带参数 Cauchy–Young 不等式**：对任意 $a, b \in \mathbb{R}$ 与 $\delta > 0$，有 $|ab| \le \delta a^2 + \frac{1}{4\delta}b^2$。当右端出现交叉项 $G\,\partial_x w$ 时，按左端耗散项 $\theta\|\partial_x w\|^2$ 决定准备支出多少系数 $\delta$（如第 1 题取 $\delta = \frac{1}{2}$ 留一半，第 3 题 (e) 取 $\delta = 1$ 全消去）。
2. **Gronwall 不等式（增长与指数衰减统一版）**：若 $E \in C^1[0, T]$ 满足 $E'(t) \le \alpha E(t) + B(t)$（$\alpha \in \mathbb{R}$ **可正可负**），两边乘积分因子 $e^{-\alpha t}$ 得 $\frac{d}{dt}\bigl(e^{-\alpha t} E(t)\bigr) \le e^{-\alpha t} B(t)$，积分并乘回 $e^{\alpha t}$ 立得
   $$E(t) \le e^{\alpha t} E(0) + \int_0^t e^{\alpha(t - s)} B(s)\,ds.$$
   两个高频特例：当 $\alpha = -\lambda < 0,\ B \equiv 0$ 时（第 2 题），直接得**指数衰减** $E(t) \le e^{-\lambda t} E(0)$；当 $\alpha > 0,\ B \ge 0$ 时（第 3 题），得 $E(t) \le e^{\alpha t}\left(E(0) + \int_0^t B(s)\,ds\right)$。
3. **两步能量估计固定套路（第 3 题 (d)）**：遇到 $\frac{1}{2}\frac{d}{dt}\|u\|^2 + \|u_x\|^2 \le C\|u\|^2$ 时，先**丢掉左端非负的 $\|u_x\|^2$** 用 Gronwall 控住 $\|u(t)\|^2$，再把**完整不等式在 $[0, T]$ 上积分**、代回 $\|u\|^2$ 的界，即可同时控住耗散积分 $\int_0^T \|u_x\|^2\,dt$。

---

### 工具 3：$(0, 1)$ 上的正弦正交基、Parseval 恒等式与最佳 Poincaré 常数（第 2、3 题）

在区间 $(0, 1)$ 上，算子 $-\partial_{xx}$ 配零 Dirichlet 边值的特征函数为 $\{\sin(k\pi x)\}_{k=1}^\infty$，满足基本正交关系：
$$\int_0^1 \sin(k\pi x)\sin(j\pi x)\,dx = \frac{1}{2}\delta_{kj}, \qquad \int_0^1 \cos(k\pi x)\cos(j\pi x)\,dx = \frac{1}{2}\delta_{kj} \qquad (k, j \ge 1).$$

由此直接得到两条核心公式：
1. **有限展开的 Parseval 恒等式（第 3 题）**：对 $u_m(t, x) = \sum_{k=1}^m d_k(t)\sin(k\pi x)$，求导得 $\partial_x u_m(t, x) = \sum_{k=1}^m k\pi d_k(t)\cos(k\pi x)$，由正交关系立得
   $$\|u_m(t)\|^2 = \frac{1}{2}\sum_{k=1}^m |d_k(t)|^2, \qquad \|\partial_x u_m(t)\|^2 = \frac{1}{2}\sum_{k=1}^m (k\pi)^2 |d_k(t)|^2.$$
2. **$(0, 1)$ 上的最佳 Poincaré 不等式（第 2 题提示的来源）**：对任意 $w \in C_0^1(0, 1)$，记其正弦系数 $c_k := 2\int_0^1 w(x)\sin(k\pi x)\,dx$；因 $w(0) = w(1) = 0$，分部积分直接给出 $w_x$ 的余弦系数 $2\int_0^1 w_x(x)\cos(k\pi x)\,dx = k\pi c_k$（且 $0$ 阶系数 $\int_0^1 w_x\,dx = w(1) - w(0) = 0$），故由 Parseval 恒等式立得
   $$\|w_x\|^2 = \frac{1}{2}\sum_{k=1}^\infty (k\pi)^2 c_k^2 \ge \pi^2\cdot\frac{1}{2}\sum_{k=1}^\infty c_k^2 = \pi^2\|w\|^2.$$
   再由 $C_c^\infty(0, 1)$ 在 $H_0^1(0, 1)$ 中的稠密性，该不等式对一切 $w \in H_0^1(0, 1)$ 成立。（若是区间 $(0, L)$，第一特征值变为 $(\pi/L)^2$。）

---

### 工具 4：Banach 不动点法求周期解 & Galerkin 截断机制（第 2、3 题）

1. **Banach 不动点定理与周期返回映射（第 2 题）**：若 $(X, d)$ 是非空完备度量空间（如 Hilbert 空间 $L^2(0, 1)$），且 $A: X \to X$ 严格压缩：$d(A(g), A(h)) \le \gamma\,d(g, h)$（$\gamma \in [0, 1)$），则 $A$ 有唯一不动点 $g_* = A(g_*)$。（证明：任取 $g_0$ 迭代 $g_{n+1} = A(g_n)$，由 $d(g_{k+1}, g_k) \le \gamma^k d(g_1, g_0)$ 得 Cauchy 列收敛到 $g_*$，唯一性由 $d(g_*, \widetilde{g}_*) \le \gamma d(g_*, \widetilde{g}_*)$ 立得。）

   **找时间 $T$-周期解的标准套路**：若外力以 $T$ 为周期，定义走过一个周期的返回映射 $A(g) := u_g(T, \cdot)$。一旦证出 $A$ 严格压缩，不动点 $g_*$ 满足 $u_{g_*}(T, \cdot) = u_{g_*}(0, \cdot)$；再考察平移解 $v(t, x) := u_{g_*}(t + T, x)$，它与 $u_{g_*}$ 满足同一方程与同一初值，由初值唯一性立刻得 $u_{g_*}(t + T, \cdot) \equiv u_{g_*}(t, \cdot)$！

2. **Galerkin 逼近的核心机制（第 3 题）**：在有限维子空间 $V_m := \operatorname{span}\{\sin(\pi x), \dots, \sin(m\pi x)\}$ 中寻找 $u_m(t, x) = \sum_{k=1}^m d_k(t)\sin(k\pi x)$，要求残差 $R_m := (u_m)_t - (u_m)_{xx} - 2\cos(\pi x)u_m$ **与 $V_m$ 正交**（即 $\int_0^1 R_m\sin(j\pi x)\,dx = 0$，$1 \le j \le m$），初值取 $L^2$ 投影。这立刻带来两件事：一是投影方程化为关于 $(d_1, \dots, d_m)$ 的线性 ODE 组；二是因为 $u_m \in V_m \perp R_m$，测试 $u_m$ 时残差项自动为零，故 $u_m$ 享有与真解同构的能量估计。

---

## 第 1 题

### 原题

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

### 解题脉络

$v$ 是常系数热方程 $\partial_t v = \partial_x(2\partial_x v)$ 同初边值的精确解。两方程相减拆出散度型 $\partial_t w_n - \partial_x(a_n\partial_x w_n) = \partial_x\bigl((a_n - 2)\partial_x v\bigr)$（避免对 $a_n$ 求导！），乘 $w_n$ 分部积分后用 $a_n \ge 1$、$|a_n - 2| \le \frac{1}{n}$ 与 Cauchy–Young（取 $\delta = \frac{1}{2}$ 留一半耗散）即得（a）；在 $[0, t]$ 上积分并算 $\|\partial_x v(s)\|^2 = \frac{\pi^2}{2}e^{-4\pi^2 s}$ 即得（b）。

### 完整解答

**(a)** 直接求导得 $\partial_t v = -2\pi^2 v = \partial_x(2\partial_x v)$，且 $v(t, 0) = v(t, 1) = 0$、$v(0, x) = \sin(\pi x)$。两方程相减并配出 $a_n\partial_x w_n$：
$$\partial_t w_n = \partial_x(a_n\partial_x u_n - 2\partial_x v) = \partial_x(a_n\partial_x w_n) + \partial_x\bigl((a_n - 2)\partial_x v\bigr),$$
即 $w_n$ 满足如下散度形式方程与零初边值：
$$\partial_t w_n - \partial_x(a_n\partial_x w_n) = \partial_x\bigl((a_n - 2)\partial_x v\bigr), \qquad w_n(t, 0) = w_n(t, 1) = 0,\quad w_n(0, x) = 0,$$
其中 $a_n(x) - 2 = n^{-1}\sin(n^2 x)$。

两边乘以 $w_n$ 在 $(0, 1)$ 上积分，套用散度型能量恒等式（工具 1）：
$$\frac{1}{2}\frac{d}{dt}\|w_n(t)\|^2 + \int_0^1 a_n(x)|\partial_x w_n|^2\,dx = -\int_0^1 (a_n(x) - 2)\,\partial_x v\,\partial_x w_n\,dx.$$
因为 $n \ge 1$，有 $a_n(x) \ge 2 - \frac{1}{n} \ge 1$ 且 $|a_n(x) - 2| \le \frac{1}{n}$。左端用 $a_n \ge 1$ 放缩，右端套用 Cauchy–Young 不等式（工具 2，取 $\delta = \frac{1}{2}$）：
$$\frac{1}{2}\frac{d}{dt}\|w_n(t)\|^2 + \|\partial_x w_n(t)\|^2 \le \int_0^1 \frac{1}{n}|\partial_x v|\,|\partial_x w_n|\,dx \le \frac{1}{2n^2}\|\partial_x v(t)\|^2 + \frac{1}{2}\|\partial_x w_n(t)\|^2.$$
将 $\frac{1}{2}\|\partial_x w_n(t)\|^2$ 移到左端并两边乘以 $2$，立得
$$\frac{d}{dt}\|w_n(t)\|^2 + \|\partial_x w_n(t)\|^2 \le \frac{1}{n^2}\|\partial_x v(t)\|^2.$$

**(b)** 利用 $w_n(0) = 0$，将（a）的不等式在 $[0, t]$ 上积分：
$$\|w_n(t)\|^2 + \int_0^t \|\partial_x w_n(s)\|^2\,ds \le \frac{1}{n^2}\int_0^t \|\partial_x v(s)\|^2\,ds.$$
因 $\partial_x v(s, x) = \pi e^{-2\pi^2 s}\cos(\pi x)$ 且 $\int_0^1 \cos^2(\pi x)\,dx = \frac{1}{2}$，有 $\|\partial_x v(s)\|^2 = \frac{\pi^2}{2}e^{-4\pi^2 s}$，积分即证：
$$\|u_n(t) - v(t)\|^2 + \int_0^t \|\partial_x u_n(s) - \partial_x v(s)\|^2\,ds \le \frac{1}{n^2}\int_0^t \frac{\pi^2}{2}e^{-4\pi^2 s}\,ds = \frac{1 - e^{-4\pi^2 t}}{8n^2}. \quad \square$$

---

## 第 2 题

### 原题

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

### 解题脉络

记忆锚点是**耗散率与 Lipschitz 常数的拔河**：对两解之差 $w = u_g - u_h$，周期外力 $\cos(2\pi t)$ 消去；扩散耗散由最佳 Poincaré 不等式给出衰减率 $\pi^2$，非线性项 $\sin u$ 的 Lipschitz 常数仅为 $1$，净衰减率 $\pi^2 - 1 > 0$ 给出（a）的指数压缩（若考试改区间 $(0, L)$ 或改 $\sin(ku)$，阈值即是 $(\pi/L)^2 > k$）。取 $t = 1$ 得 $A$ 严格压缩，套用工具 4 的 Banach 不动点与平移唯一性即得（b）；在（a）中取 $h = u_*(0)$ 一行出（c）。

### 完整解答

**(a)** 记 $w := u_g - u_h$，两方程相减消去 $\cos(2\pi t)$，故 $w$ 满足 $w_t - w_{xx} = \sin u_g - \sin u_h$、$w(t, 0) = w(t, 1) = 0$ 与 $w(0) = g - h$。由通常能量恒等式（工具 1）：
$$\frac{1}{2}\frac{d}{dt}\|w(t)\|^2 + \|w_x(t)\|^2 = \int_0^1 (\sin u_g - \sin u_h)\,w\,dx.$$
右端由 $|\sin a - \sin b| \le |a - b|$ 有 $(\sin u_g - \sin u_h)w \le |w|^2$，积分得右端 $\le \|w(t)\|^2$；左端由题目提示的尖锐 Poincaré 不等式（经 $C_c^\infty(0, 1)$ 稠密性延拓到 $H_0^1(0, 1)$；工具 3）有 $\|w_x(t)\|^2 \ge \pi^2\|w(t)\|^2$。合并整理得
$$\frac{d}{dt}\|w(t)\|^2 \le -2(\pi^2 - 1)\|w(t)\|^2.$$
由指数衰减 Gronwall 不等式（工具 2，两边乘 $e^{2(\pi^2 - 1)t}$ 积分），立得 $\|w(t)\|^2 \le e^{-2(\pi^2 - 1)t}\|g - h\|^2$，开方即证 $\|u_g(t) - u_h(t)\| \le e^{-(\pi^2 - 1)t}\|g - h\|$（$t > 0$）。

**(b)** 在（a）中令 $t = 1$，得 $\|A(g) - A(h)\| = \|u_g(1, \cdot) - u_h(1, \cdot)\| \le \gamma\|g - h\|$，其中 $\gamma := e^{-(\pi^2 - 1)} \in (0, 1)$（因 $\pi^2 > 1$）。因为 $L^2(0, 1)$ 是完备度量空间，由 Banach 不动点定理（工具 4），$A$ 存在唯一不动点 $g_* \in L^2(0, 1)$，满足 $u_*(1, \cdot) = A(g_*) = g_* = u_*(0, \cdot)$。

令 $v(t, x) := u_*(t + 1, x)$（$t \ge 0$）。因 $\cos\bigl(2\pi(t + 1)\bigr) = \cos(2\pi t)$，$v$ 满足与 $u_*$ 完全相同的方程和零边值条件，且在 $t = 0$ 处有 $v(0, \cdot) = u_*(1, \cdot) = g_* = u_*(0, \cdot)$。由初值问题解的唯一性立得 $u_*(t + 1, \cdot) = u_*(t, \cdot)$（$\forall t \ge 0$）。

**(c)** 在（a）中直接取 $h = g_* = u_*(0)$，即得 $\|u_g(t) - u_*(t)\| \le e^{-(\pi^2 - 1)t}\|g - u_*(0)\|$（$t > 0$）。$\square$

---

## 第 3 题

### 原题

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

### 解题脉络

五小问紧扣成一条清晰的逻辑链，记住四个锚点即可完整复现：
- **(a) & (c) 同源于一条积化和差**：$2\cos(\pi x)\sin(k\pi x) = \sin((k + 1)\pi x) + \sin((k - 1)\pi x)$（只耦合最近邻模态！）。重排指标展开残差 $R_m$，前 $m$ 项归零得（a）的 ODE 组，溢出到第 $m + 1$ 阶的唯一一项就是（c）的精确残差 $-d_m\sin((m + 1)\pi x)$；
- **(b) 模态传播直觉**：初值只在 $k = 1$（$d_1(0) = 1$），每次求导通过最近邻项 $d_{k-1}$ 至多把非零前锋往右推进 $1$ 格，故 $d_k$ 直到 $k - 1$ 阶导数才首次非零且等于 $1$（对导数阶数 $j$ 归纳最干净）；
- **(d) 提取第一重因子 $m^{-1}$**：利用 $R_m \perp u_m$ 做两步能量估计（先 Gronwall 控 $\|u_m\|^2$，再积分控 $\int_0^T \|\partial_x u_m\|^2\,dt$），由 Parseval 抽出第 $m$ 项 $m^2|d_m|^2$；
- **(e) 提取第二重因子 $(m + 1)^{-1}$**：对高频振荡 $\sin((m + 1)\pi x)$ 分部积分提出 $\frac{1}{m + 1}$ 乘以 $\|z_x\|$，代入误差 $z = u - u_m$ 的能量方程后用 Cauchy–Young（$\delta = 1$）把 $\|z_x\|^2$ 恰好全部吸收回左端耗散项，Gronwall 合并两重因子即得 $O\bigl(\frac{1}{m(m + 1)}\bigr)$。

### 完整解答

**(a)** 由积化和差恒等式 $2\cos(\pi x)\sin(k\pi x) = \sin((k + 1)\pi x) + \sin((k - 1)\pi x)$（$k = 1$ 时 $\sin 0 = 0$ 同样成立），约定 $d_0 \equiv d_{m+1} \equiv 0$ 并重排求和指标：
$$\begin{aligned}
2\cos(\pi x)u_m(t, x)
&= \sum_{k=1}^m d_k\sin\bigl((k + 1)\pi x\bigr) + \sum_{k=1}^m d_k\sin\bigl((k - 1)\pi x\bigr) \\
&= \sum_{k=1}^m (d_{k-1} + d_{k+1})\sin(k\pi x) + d_m(t)\sin\bigl((m + 1)\pi x\bigr).
\end{aligned}$$
由此写出残差 $R_m := (u_m)_t - (u_m)_{xx} - 2\cos(\pi x)u_m$ 的精确展开：
$$R_m(t, x) = \sum_{k=1}^m \Bigl(d_k' + (k\pi)^2 d_k - d_{k-1} - d_{k+1}\Bigr)\sin(k\pi x) - d_m(t)\sin\bigl((m + 1)\pi x\bigr).$$
按 Galerkin 定义（工具 4），对每个 $1 \le j \le m$ 要求 $\int_0^1 R_m(t, x)\sin(j\pi x)\,dx = 0$。由正弦基的正交性（工具 3；$\sin((m + 1)\pi x)$ 与前 $m$ 个基正交），立即得到系数方程：
$$d_k'(t) + (k\pi)^2 d_k(t) = d_{k-1}(t) + d_{k+1}(t), \qquad 1 \le k \le m \quad (d_0 = d_{m+1} = 0).$$
由 $u_m(0, x) = \sum_{k=1}^m d_k(0)\sin(k\pi x) = \sin(\pi x)$ 得初值 $d_1(0) = 1$，$d_k(0) = 0$（$2 \le k \le m$）。

**(b)** 常系数线性 ODE 组的解光滑（$d_k \in C^\infty$）。将 $d_k' = d_{k-1} + d_{k+1} - (k\pi)^2 d_k$ 求 $j$ 阶导数并于 $t = 0$ 取值，得递推关系（约定 $d_0^{(j)}(0) = d_{m+1}^{(j)}(0) = 0$）：
$$d_k^{(j+1)}(0) = d_{k-1}^{(j)}(0) + d_{k+1}^{(j)}(0) - (k\pi)^2 d_k^{(j)}(0) \qquad (1 \le k \le m,\ j \ge 0).$$
对导数阶数 $j \ge 0$ 归纳证明断言 $P(j)$：“对 $j + 2 \le k \le m$ 有 $d_k^{(j)}(0) = 0$，且当 $j + 1 \le m$ 时有 $d_{j+1}^{(j)}(0) = 1$”。
- $j = 0$ 即（a）中的初值，显然成立。
- 设 $P(j)$ 成立。对 $k \ge j + 3$，递推式右端三项下标 $k - 1, k, k + 1$ 均 $\ge j + 2$（若 $k + 1 = m + 1$ 则 $d_{m+1} \equiv 0$），故全为零，得 $d_k^{(j+1)}(0) = 0$；对 $k = j + 2 \le m$，右端依次为 $d_{j+1}^{(j)}(0) + 0 - 0 = 1$，得 $d_{j+2}^{(j+1)}(0) = 1$。

归纳完成。对任意 $2 \le k \le m$，当 $0 \le j < k - 1$ 时 $k \ge j + 2$ 故 $d_k^{(j)}(0) = 0$；取 $j = k - 1$ 得 $d_k^{(k-1)}(0) = 1$。由 $d_k \in C^\infty$ 在 $t = 0$ 处的 Taylor 展开立得 $d_k(t) = \frac{t^{k-1}}{(k - 1)!} + O(t^k)$（$t \downarrow 0$）。

**(c)** 将（a）的系数方程代入（a）已写出的 $R_m$ 展开式，前 $m$ 项逐项抵消，立得
$$R_m(t, x) = -d_m(t)\sin\bigl((m + 1)\pi x\bigr).$$

**(d)** 将等式 $(u_m)_t - (u_m)_{xx} - 2\cos(\pi x)u_m = R_m$ 两边乘以 $u_m$ 在 $(0, 1)$ 上积分。因 $R_m$ 与 $u_m \in \operatorname{span}\{\sin(k\pi x)\}_{k=1}^m$ 正交，右端为 $0$；左端对 $-(u_m)_{xx} u_m$ 分部积分（边界项消失）并利用 $\cos(\pi x) \le 1$，得
$$\frac{1}{2}\frac{d}{dt}\|u_m(t)\|^2 + \|\partial_x u_m(t)\|^2 = \int_0^1 2\cos(\pi x)|u_m|^2\,dx \le 2\|u_m(t)\|^2.$$

套用两步能量估计（工具 2）：先丢弃 $\|\partial_x u_m\|^2 \ge 0$ 得 $\frac{d}{dt}\|u_m\|^2 \le 4\|u_m\|^2$，由 Gronwall 不等式与 $\|u_m(0)\|^2 = \int_0^1 \sin^2(\pi x)\,dx = \frac{1}{2}$ 得 $\|u_m(t)\|^2 \le \frac{1}{2}e^{4t}$。再将完整不等式在 $[0, T]$ 上积分，得
$$\int_0^T \|\partial_x u_m(t)\|^2\,dt \le \frac{1}{2}\|u_m(0)\|^2 + 2\int_0^T \frac{1}{2}e^{4t}\,dt = \frac{1}{4} + \frac{e^{4T} - 1}{4} = \frac{e^{4T}}{4}.$$
由有限正弦展开的 Parseval 恒等式（工具 3），$\|\partial_x u_m(t)\|^2 = \frac{1}{2}\sum_{k=1}^m (k\pi)^2 |d_k(t)|^2 \ge \frac{\pi^2}{2}m^2|d_m(t)|^2$，在 $[0, T]$ 上积分立得
$$\int_0^T m^2|d_m(t)|^2\,dt \le \frac{2}{\pi^2}\int_0^T \|\partial_x u_m(t)\|^2\,dt \le \frac{e^{4T}}{2\pi^2} =: C_T^{(1)},$$
其中 $C_T^{(1)}$ 与 $m$ 无关。

**(e)** 对满足 $z(0) = z(1) = 0$ 的 $z \in C^\infty([0, 1])$，分部积分（边界项消失）并套用 Cauchy–Schwarz 不等式（结合 $\|\cos((m + 1)\pi\cdot)\| = \frac{1}{\sqrt{2}}$）：
$$\left|\int_0^1 z(x)\sin\bigl((m + 1)\pi x\bigr)\,dx\right| = \left|\frac{1}{(m + 1)\pi}\int_0^1 z_x(x)\cos\bigl((m + 1)\pi x\bigr)\,dx\right| \le \frac{1}{\sqrt{2}\,\pi(m + 1)}\|z_x\|.$$

现令误差 $z := u - u_m$，则 $z(t, 0) = z(t, 1) = 0$、$z(0, x) = 0$，且将真解方程与（c）的残差方程相减得
$$z_t - z_{xx} - 2\cos(\pi x)z = -R_m = d_m(t)\sin\bigl((m + 1)\pi x\bigr).$$
两边乘以 $z$ 积分并分部积分，右端第一项 $\le 2\|z\|^2$，第二项依次套用刚证的估计与带参数 Cauchy–Young 不等式（工具 2，取 $\delta = 1$ 以恰好消去左端 $\|z_x\|^2$）：
$$\frac{1}{2}\frac{d}{dt}\|z\|^2 + \|z_x\|^2 \le 2\|z\|^2 + \frac{|d_m(t)|}{\sqrt{2}\,\pi(m + 1)}\|z_x\| \le 2\|z\|^2 + \|z_x\|^2 + \frac{|d_m(t)|^2}{8\pi^2(m + 1)^2}.$$
消去 $\|z_x\|^2$ 后乘以 $2$，得 $\frac{d}{dt}\|z(t)\|^2 \le 4\|z(t)\|^2 + \frac{|d_m(t)|^2}{4\pi^2(m + 1)^2}$。由 Gronwall 不等式（工具 2）、$z(0) = 0$ 与（d）的一致界，对一切 $t \in [0, T]$：
$$\|z(t)\|^2 \le \frac{e^{4T}}{4\pi^2(m + 1)^2}\int_0^T |d_m(s)|^2\,ds \le \frac{e^{4T}C_T^{(1)}}{4\pi^2 m^2(m + 1)^2} = \frac{e^{8T}}{8\pi^4 m^2(m + 1)^2}.$$
对 $t \in [0, T]$ 取最大值并开方，即证 $\max_{0 \le t \le T}\|u(t) - u_m(t)\| \le \dfrac{C_T}{m(m + 1)}$（取 $C_T := \dfrac{e^{4T}}{2\sqrt{2}\,\pi^2}$，与 $m$ 无关）。$\square$
