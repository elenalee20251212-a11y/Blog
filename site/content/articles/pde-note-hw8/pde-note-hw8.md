---
title: PDE HW8 解答
date: 2026-12-30
tags:
category: mathematics/analysis-topology/pde-note
order: 27
---

# PDE HW8 精讲与解答（抛物方程能量法、周期解与 Galerkin 逼近）

阅读说明：本文不预设读过第六章讲义或学过泛函分析，也不在开头堆砌抽象空间框架，而是直接从每道具体作业题出发。每题先说明它要建立什么**一般结果**、本题是其中的哪个**具体特例**，再在分步解答中逐一讲清每步具体在做什么、推广到一般情形时对应什么、它在一般框架里的意义是什么，以及考试改参数时如何应对。

全文记号：空间区域统一为 $(0, 1)$，$\|\cdot\|$ 始终表示 $L^2(0, 1)$ 范数 $\|f\| := \left(\int_0^1 |f(x)|^2\,dx\right)^{1/2}$。

---

## 第 1 题：高频振荡扩散系数热方程的能量收敛估计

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

### 一般结果与本题特例

**一般结果**：**一般散度型抛物方程的先验能量稳定/误差估计（$L^\infty_t L^2_x + L^2_t H_0^1$ 控制）**。考虑一般 $d$ 维有界域 $\Omega$ 上带变系数矩阵 $A(t, x)$ 和散度型外力 $\operatorname{div} G$ 的抛物方程：
$$\partial_t w - \operatorname{div}\bigl(A(t, x)\nabla w\bigr) = \operatorname{div} G(t, x), \qquad w|_{\partial\Omega} = 0.$$
只要系数矩阵满足一致椭圆性 $(A\xi)\cdot\xi \ge \theta|\xi|^2$（$\theta > 0$），**哪怕 $A$ 高频剧烈振荡、梯度 $\nabla A$ 很大甚至不可微**，完全不对 $A$ 求导就能直接推出能量稳定估计：
$$\sup_{0 \le s \le t}\|w(s)\|_{L^2}^2 + \theta\int_0^t \|\nabla w(s)\|_{L^2}^2\,ds \le \|w(0)\|_{L^2}^2 + \frac{1}{\theta}\int_0^t \|G(s)\|_{L^2}^2\,ds.$$
这正是抛物方程能量法、唯一性与连续依赖性、以及高频扰动扩散系数收敛率分析的核心原型。

**本题特例**：维数 $d = 1$、区域 $\Omega = (0, 1)$；参考解 $v$ 解常系数热方程 $\partial_t v = \partial_x(2\partial_x v)$，而扰动系数 $A = a_n(x) = 2 + n^{-1}\sin(n^2 x)$ 虽然一致趋于 $2$（$|a_n - 2| \le \frac{1}{n}$），导数 $a_n'(x) = n\cos(n^2 x) = O(n)$ 却在发散！这里一致椭圆下界为 $\theta = 1$（$a_n \ge 2 - \frac{1}{n} \ge 1$），误差 $w_n = u_n - v$ 满足零初边值，外力通量为 $G = (a_n - 2)\partial_x v$（满足 $|G| \le \frac{1}{n}|\partial_x v|$）。

### 分步解答（附每步意义与推广）

**（a）分四步导出微分能量不等式：**

**第一步：认出 $v$ 的常系数方程，作差并把 $w_n$ 的方程配成散度形式。**

直接求导得 $\partial_t v = -2\pi^2 v = \partial_x(2\partial_x v)$，且 $v(t, 0) = v(t, 1) = 0$、$v(0, x) = \sin(\pi x)$。两方程相减并添减 $a_n\partial_x v$：
$$\partial_t w_n = \partial_x(a_n\partial_x u_n - 2\partial_x v) = \partial_x(a_n\partial_x w_n) + \partial_x\bigl((a_n - 2)\partial_x v\bigr).$$
于是 $w_n$ 满足散度形式方程与零初边值（其中 $a_n(x) - 2 = n^{-1}\sin(n^2 x)$）：
$$\partial_t w_n - \partial_x(a_n\partial_x w_n) = \partial_x\bigl((a_n - 2)\partial_x v\bigr), \qquad w_n(t, 0) = w_n(t, 1) = 0,\quad w_n(0, x) = 0.$$

*(意义与推广：千万不要把 $\partial_x(a_n\partial_x u_n)$ 展开成 $a_n u_{n,xx} + a_n' u_{n,x}$，否则发散的 $a_n' = O(n)$ 会立刻把估计炸毁。一般地，比较两个散度算子 $\operatorname{div}(A_n\nabla u_n)$ 与 $\operatorname{div}(A\nabla v)$ 时，永远按 $\operatorname{div}(A_n\nabla w_n) + \operatorname{div}((A_n - A)\nabla v)$ 拆分——把系数差 $A_n - A$ 留在散度号**里面**，只需用到 $\|A_n - A\|_{L^\infty}$ 而绝不碰 $\nabla A_n$。)*

**第二步：方程两边乘以 $w_n$ 在 $(0, 1)$ 上积分，并对两边散度项均作分部积分。**

由 $\int_0^1 (\partial_t w_n)w_n\,dx = \frac{1}{2}\frac{d}{dt}\|w_n(t)\|^2$，以及零边值 $w_n(t, 0) = w_n(t, 1) = 0$ 消去边界项，得到能量恒等式：
$$\frac{1}{2}\frac{d}{dt}\|w_n(t)\|^2 + \int_0^1 a_n(x)|\partial_x w_n|^2\,dx = -\int_0^1 \bigl(a_n(x) - 2\bigr)\,\partial_x v\,\partial_x w_n\,dx.$$

*(意义与推广：在一般高维抛物方程里，这一步就是把弱形式 $(\partial_t w, \varphi)_{L^2} + B[w, \varphi] = \langle \operatorname{div} G, \varphi\rangle$ 的测试函数取成解本身 $\varphi = w$：左端扩散项变成正定双线性型 $B[w, w] = \int_\Omega (A\nabla w)\cdot\nabla w\,dx$，右端散度外力通过分部积分变成 $-\int_\Omega G\cdot\nabla w\,dx$（即 $H^{-1}$ 泛函配对）。这一步把二阶导数全部降为一阶导数，既显出扩散耗散的正定性，又彻底避开了对 $a_n$ 求导！)*

**第三步：用一致椭圆下界保住左端耗散项。**

对一切 $n \ge 1$ 与 $x \in [0, 1]$，有 $a_n(x) = 2 + n^{-1}\sin(n^2 x) \ge 2 - \frac{1}{n} \ge 1$ 且 $|a_n(x) - 2| \le \frac{1}{n}$。于是左端扩散项至少为 $\|\partial_x w_n(t)\|^2$：
$$\frac{1}{2}\frac{d}{dt}\|w_n(t)\|^2 + \|\partial_x w_n(t)\|^2 \le \int_0^1 \frac{1}{n}|\partial_x v|\,|\partial_x w_n|\,dx.$$

*(意义与推广：在一般高维问题中，这一步对应**一致椭圆条件** $(A\nabla w)\cdot\nabla w \ge \theta|\nabla w|^2$（$\theta > 0$）。它的作用是保证系统本身提供至少 $\theta\|\nabla w\|^2$ 的正定耗散，为下一步“吃掉”右端交叉项备好筹码。)*

**第四步：用带参 Cauchy–Young 不等式把右端未知梯度吸回左端耗散项。**

右端积分里出现了未知解的梯度 $|\partial_x w_n|$。套用 Cauchy–Young 不等式 $|ab| \le \delta a^2 + \frac{1}{4\delta}b^2$，从左端系数 $1$ 里划出一半 $\delta = \frac{1}{2}$（即 $|ab| \le \frac{1}{2}a^2 + \frac{1}{2}b^2$）：
$$\int_0^1 \frac{1}{n}|\partial_x v|\,|\partial_x w_n|\,dx \le \frac{1}{2n^2}\|\partial_x v(t)\|^2 + \frac{1}{2}\|\partial_x w_n(t)\|^2.$$
将 $\frac{1}{2}\|\partial_x w_n(t)\|^2$ 移到左端吸收掉一半耗散，再两边乘以 $2$，立得
$$\frac{d}{dt}\|w_n(t)\|^2 + \|\partial_x w_n(t)\|^2 \le \frac{1}{n^2}\|\partial_x v(t)\|^2.$$

*(意义与推广：在一般情形（椭圆下界为 $\theta$）中，划出一半 $\delta = \frac{\theta}{2}$ 使右端 $\int |G|\,|\nabla w| \le \frac{\theta}{2}\|\nabla w\|^2 + \frac{1}{2\theta}\|G\|^2$，把前一项移到左端抵消掉一半耗散，左端还净剩 $\frac{\theta}{2}\|\nabla w\|^2$！这样既把未知梯度从右端彻底解耦，又保住了左端的梯度耗散控制。考试若把 $a_n$ 改为 $c + n^{-1}\sin(n^2 x)$，只需找到一致下界 $\theta$ 并取 $\delta = \frac{\theta}{2}$ 即可。)*

**（b）对时间 $[0, t]$ 积分并代入参考解的显式梯度范数。**

因 $w_n(0) = 0$，将（a）的不等式在 $[0, t]$ 上积分，得
$$\|w_n(t)\|^2 + \int_0^t \|\partial_x w_n(s)\|^2\,ds \le \frac{1}{n^2}\int_0^t \|\partial_x v(s)\|^2\,ds.$$
直接计算 $\partial_x v(s, x) = \pi e^{-2\pi^2 s}\cos(\pi x)$，利用 $\int_0^1 \cos^2(\pi x)\,dx = \frac{1}{2}$ 得 $\|\partial_x v(s)\|^2 = \frac{\pi^2}{2}e^{-4\pi^2 s}$，积分即证：
$$\begin{aligned}
\|u_n(t) - v(t)\|^2 + \int_0^t \|\partial_x u_n(s) - \partial_x v(s)\|^2\,ds
&\le \frac{1}{n^2}\int_0^t \frac{\pi^2}{2}e^{-4\pi^2 s}\,ds \\
&= \frac{1 - e^{-4\pi^2 t}}{8n^2}. \quad \square
\end{aligned}$$

*(意义与推广：对时间积分把微分能量不等式升级为抛物方程标准的 **$L^\infty_t L^2_x + L^2_t H_0^1$ 双范数控制**——一次同时证出每一时刻的 $L^2$ 误差和全时段的 $H^1$ 梯度累计误差都以 $O(n^{-1})$ 速率趋于 $0$（平方为 $O(n^{-2})$）。)*

---

## 第 2 题：周期强迫半线性热方程的周期解与全局吸引性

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

### 一般结果、本题特例与前置工具

**一般结果**：**周期强迫耗散半线性抛物方程的唯一全局吸引周期解定理**。考虑一般方程
$$u_t - \Delta u = f(u) + F(t, x) \quad \text{于 }\Omega, \qquad u|_{\partial\Omega} = 0,$$
其中外力 $F$ 关于时间 $t$ 以 $T$ 为周期，非线性项 $f$ 的 Lipschitz 常数 $K$ 严格小于区域第一 Dirichlet 特征值 $\lambda_1(\Omega)$（即尖锐 Poincaré 常数）。则：任意两解之差以指数速率 $\lambda_1 - K > 0$ 衰减，从而**时间-$T$ 返回映射（Poincaré 映射）** $g \mapsto u_g(T)$ 在 $L^2(\Omega)$ 上是严格压缩映射；由 Banach 不动点定理立得唯一 $T$-周期解 $u_*$，并且它全局指数吸引一切初值的解！

**本题特例**：一维区间 $\Omega = (0, 1)$（第一特征值 $\lambda_1 = \pi^2$），非线性项 $f(u) = \sin u$（Lipschitz 常数 $K = 1 < \pi^2$），外力 $F(t) = \cos(2\pi t)$（周期 $T = 1$）。

**就地封装前置（尖锐 Poincaré 与 Banach 不动点定理）**：

- 尖锐 Poincaré 不等式：对 $(0, 1)$ 上满足零边值的 $w \in H_0^1(0, 1)$ 有 $\pi^2\|w\|^2 \le \|w_x\|^2$（来自正弦展开 $w = \sum_{k \ge 1} c_k\sin(k\pi x)$ 满足 $\|w_x\|^2 = \frac{1}{2}\sum (k\pi)^2 c_k^2 \ge \pi^2\cdot\frac{1}{2}\sum c_k^2 = \pi^2\|w\|^2$，由 $C_0^1(0, 1)$ 稠密性延拓到 $H_0^1(0, 1)$）。
- Banach 不动点定理：在非空完备度量空间 $(X, d)$ 上，若 $A: X \to X$ 满足 $d(A(g), A(h)) \le \gamma\,d(g, h)$（$\gamma \in [0, 1)$），则 $A$ 有唯一不动点 $g_* = A(g_*)$。（自证：取迭代 $g_{n+1} = A(g_n)$，由 $d(g_{k+1}, g_k) \le \gamma^k d(g_1, g_0)$ 得 Cauchy 列收敛到 $g_*$，唯一性由 $d(g_*, \widetilde{g}_*) \le \gamma d(g_*, \widetilde{g}_*)$ 立得。）

### 分步解答（附每步意义与推广）

**（a）两解作差消外力 $\to$ 尖锐 Poincaré 压过 Lipschitz 常数 $\to$ 负系数 Gronwall 得指数压缩。**

记 $w := u_g - u_h$。两方程相减精确消去时间周期外力 $\cos(2\pi t)$，故 $w$ 满足
$$w_t - w_{xx} = \sin u_g - \sin u_h, \qquad w(t, 0) = w(t, 1) = 0, \qquad w(0) = g - h.$$
由题设通常的能量恒等式（对应方程乘以 $w$ 分部积分）：
$$\frac{1}{2}\frac{d}{dt}\|w(t)\|^2 + \|w_x(t)\|^2 = \int_0^1 (\sin u_g - \sin u_h)\,w\,dx.$$

右端用 $\sin$ 的 Lipschitz 性质控增长：由 $|\sin a - \sin b| \le |a - b|$ 有 $(\sin u_g - \sin u_h)w \le |w|^2$，积分得右端 $\le \|w(t)\|^2$。

左端用尖锐 Poincaré 控耗散：由题干提示经 $C_0^1(0, 1)$ 在 $H_0^1(0, 1)$ 中的稠密性，有 $\|w_x(t)\|^2 \ge \pi^2\|w(t)\|^2$。

合并两项，净衰减率 $\pi^2 - 1 > 0$ 为正：
$$\frac{1}{2}\frac{d}{dt}\|w(t)\|^2 \le -(\pi^2 - 1)\|w(t)\|^2 \implies \frac{d}{dt}\|w(t)\|^2 \le -2(\pi^2 - 1)\|w(t)\|^2.$$
两边乘积分因子 $e^{2(\pi^2 - 1)t}$ 化为 $\frac{d}{dt}\bigl(e^{2(\pi^2 - 1)t}\|w(t)\|^2\bigr) \le 0$，在 $[0, t]$ 上积分并开方，即证
$$\|u_g(t) - u_h(t)\| \le e^{-(\pi^2 - 1)t}\|g - h\|, \qquad t > 0.$$

*(意义与推广：这是耗散系统里“**线性扩散压制非线性放大**”的经典机制——扩散项以第一特征值 $\lambda_1$ 衰减误差，非线性项最多以 Lipschitz 常数 $K$ 放大误差，只要 $\lambda_1 > K$ 误差就必然指数塌缩！考试若把区间改为 $(0, L)$、把 $\sin u$ 改为 Lipschitz 常数为 $K$ 的 $f(u)$，只需把 $\pi^2$ 换成 $(\pi/L)^2$、$1$ 换成 $K$，只要 $(\pi/L)^2 > K$，衰减率就是 $(\pi/L)^2 - K$。)*

**（b）对时间-$1$ 返回映射套 Banach 不动点定理，再用时间平移与初值唯一性推出全时周期性。**

第一步找不动点：在（a）中取 $t = 1$（外力周期），对任意 $g, h \in L^2(0, 1)$ 得
$$\|A(g) - A(h)\| = \|u_g(1, \cdot) - u_h(1, \cdot)\| \le \gamma\|g - h\|, \qquad \gamma := e^{-(\pi^2 - 1)} \in (0, 1)$$
（因 $\pi^2 > 1$）。因为 $L^2(0, 1)$ 是完备度量空间，由 Banach 不动点定理，$A$ 有唯一不动点 $g_* \in L^2(0, 1)$，即 $u_*(1, \cdot) = A(g_*) = g_* = u_*(0, \cdot)$。

第二步把“单点首尾相接”升级为“全时周期解”：定义时间平移函数 $v(t, x) := u_*(t + 1, x)$（$t \ge 0$）。因强迫项 $1$-周期：$\cos\bigl(2\pi(t + 1)\bigr) = \cos(2\pi t)$，故 $v$ 与 $u_*$ 满足完全相同的方程与零边值条件；且在初始时刻有 $v(0, \cdot) = u_*(1, \cdot) = g_* = u_*(0, \cdot)$。由初值问题解的唯一性立得 $v(t, \cdot) = u_*(t, \cdot)$，即 $u_*(t + 1, \cdot) = u_*(t, \cdot)$（$\forall t \ge 0$）。

*(意义与推广：这是动力系统与周期强迫 PDE 寻找周期解的标准 **Poincaré 返回映射法**——不必显式求解方程，只需证明演化一个周期 $T$ 是压缩映射，再借方程关于 $t \mapsto t + T$ 的平移不变性与初值唯一性，不动点立即自动长成全局 $T$-周期解。)*

**（c）在（a）中代入周期解初值 $h = g_* = u_*(0)$ 导出全局指数吸引性。**

直接在（a）中取 $h = g_* = u_*(0)$，立得
$$\|u_g(t) - u_*(t)\| \le e^{-(\pi^2 - 1)t}\|g - u_*(0)\|, \qquad t > 0. \quad \square$$

*(意义与推广：无论初始状态 $g \in L^2(0, 1)$ 取什么，初始记忆都会随时间指数抹去，所有解最终同步收敛到由周期外力唯一决定的周期解 $u_*$。)*

---

## 第 3 题：Galerkin 逼近的定量二阶收敛速率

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

### 一般结果、本题特例与前置工具

**一般结果**：**抛物方程谱 Galerkin 方法的定量收敛速率分析**。在抽象弱解存在性证明中，Galerkin 逼近通常只靠一致能量界抽取弱收敛子列，不给收敛速度；但只要把逼近解代回原方程得到的**残差 $R_m$**（溢出到正交补 $V_m^\perp$ 的分量）显式控住，再把“$L^2_t H_0^1$ 一致能量界压低截断模态振幅（第一重衰减因子 $m^{-1}$）”与“高频基函数的 $H^{-1}$ 对偶估计（第二重衰减因子 $(m + 1)^{-1}$）”相乘，就能直接得出不抽子列的**定量强收敛速率**！

**本题特例**：一维热方程配上余弦势项 $2\cos(\pi x)u$，取拉普拉斯正弦特征基 $V_m = \operatorname{span}\{\sin(\pi x), \dots, \sin(m\pi x)\}$。因为积化和差只耦合最近邻模态 $k \leftrightarrow k \pm 1$，截断残差奇迹般地只剩单个 $(m + 1)$ 阶高频模态 $-d_m(t)\sin((m + 1)\pi x)$，让上述两重衰减因子清清楚楚地呈现出来。

**就地封装前置（Galerkin 正交条件、Parseval 与正系数 Gronwall）**：

- Galerkin 逼近定义：在 $V_m$ 中寻 $u_m = \sum_{k=1}^m d_k(t)\sin(k\pi x)$，要求残差 $R_m := (u_m)_t - (u_m)_{xx} - 2\cos(\pi x)u_m$ 与 $V_m$ 中所有基函数正交：$\int_0^1 R_m(t, x)\sin(j\pi x)\,dx = 0$（$1 \le j \le m$）。线性组合立得 $R_m$ 与 $u_m \in V_m$ 正交：$\int_0^1 R_m u_m\,dx = 0$。
- 正弦/余弦正交性与 Parseval 恒等式：$\int_0^1 \sin(k\pi x)\sin(j\pi x)\,dx = \int_0^1 \cos(k\pi x)\cos(j\pi x)\,dx = \frac{1}{2}\delta_{kj}$；故对 $\partial_x u_m = \sum_{k=1}^m k\pi d_k\cos(k\pi x)$ 有 $\|\partial_x u_m\|^2 = \frac{1}{2}\sum_{k=1}^m (k\pi)^2 |d_k|^2$。
- 正系数 Gronwall 不等式：若 $E'(t) \le \alpha E(t) + B(t)$（$\alpha > 0,\ B \ge 0$），乘 $e^{-\alpha t}$ 积分得 $E(t) \le e^{\alpha t}\bigl(E(0) + \int_0^t B(s)\,ds\bigr)$。

### 分步解答（附每步意义与推广）

**（a）用积化和差展开残差并投影到 $V_m$，导出有限维 ODE 组与初值。**

由积化和差 $2\cos(\pi x)\sin(k\pi x) = \sin((k + 1)\pi x) + \sin((k - 1)\pi x)$（$k = 1$ 时 $\sin 0 = 0$ 同样成立），约定 $d_0 \equiv d_{m+1} \equiv 0$ 并重排指标：
$$\begin{aligned}
2\cos(\pi x)u_m(t, x)
&= \sum_{k=1}^m d_k\sin\bigl((k + 1)\pi x\bigr) + \sum_{k=1}^m d_k\sin\bigl((k - 1)\pi x\bigr) \\
&= \sum_{k=1}^m (d_{k-1} + d_{k+1})\sin(k\pi x) + d_m(t)\sin\bigl((m + 1)\pi x\bigr).
\end{aligned}$$
代入 $R_m := (u_m)_t - (u_m)_{xx} - 2\cos(\pi x)u_m$，得到完整展开式：
$$R_m(t, x) = \sum_{k=1}^m \Bigl(d_k' + (k\pi)^2 d_k - d_{k-1} - d_{k+1}\Bigr)\sin(k\pi x) - d_m(t)\sin\bigl((m + 1)\pi x\bigr).$$

由 Galerkin 投影条件 $\int_0^1 R_m(t, x)\sin(j\pi x)\,dx = 0$（$1 \le j \le m$）及正弦基正交性（$\sin((m + 1)\pi x)$ 与前 $m$ 个基正交），前 $m$ 项系数全为零：
$$d_k'(t) + (k\pi)^2 d_k(t) = d_{k-1}(t) + d_{k+1}(t), \qquad 1 \le k \le m \quad (d_0 = d_{m+1} = 0).$$
由 $u_m(0, x) = \sum_{k=1}^m d_k(0)\sin(k\pi x) = \sin(\pi x)$ 比较系数，得初值 $d_1(0) = 1$，$d_k(0) = 0$（$2 \le k \le m$）。

*(意义与推广：一般 Galerkin 方法把无穷维 PDE 投影成有限维常微分方程组 $d'(t) + A_m d(t) = F_m(t)$；当势函数或系数是有限项傅里叶多项式时，刚度矩阵 $A_m$ 呈稀疏带状（本题为三对角），只有边界处的有限个模态会溢出到 $V_m^\perp$。)*

**（b）按导数阶数 $j$ 归纳，刻画初始能量沿模态链的短时逐级传递。**

因（a）是常系数线性 ODE 组，解 $d_k \in C^\infty([0, \infty))$。将 $d_k' = d_{k-1} + d_{k+1} - (k\pi)^2 d_k$ 求 $j$ 阶导数并在 $t = 0$ 取值，得递推（约定 $d_0^{(j)}(0) = d_{m+1}^{(j)}(0) = 0$）：
$$d_k^{(j+1)}(0) = d_{k-1}^{(j)}(0) + d_{k+1}^{(j)}(0) - (k\pi)^2 d_k^{(j)}(0) \qquad (1 \le k \le m,\ j \ge 0).$$

对 $j \ge 0$ 归纳证明断言 $P(j)$：“对 $j + 2 \le k \le m$ 有 $d_k^{(j)}(0) = 0$，且当 $j + 1 \le m$ 时 $d_{j+1}^{(j)}(0) = 1$”。

- 当 $j = 0$ 时，$P(0)$ 即（a）中的初值 $d_1(0) = 1$ 与 $d_k(0) = 0$（$2 \le k \le m$），成立。
- 设 $P(j)$ 成立。当 $k \ge j + 3$ 时，递推式右端三项下标均 $\ge j + 2$（若 $k + 1 = m + 1$ 则 $d_{m+1} \equiv 0$），由归纳假设全为零，故 $d_k^{(j+1)}(0) = 0$；当 $k = j + 2 \le m$ 时，右端依次为 $d_{j+1}^{(j)}(0) + d_{j+3}^{(j)}(0) - (k\pi)^2 d_{j+2}^{(j)}(0) = 1 + 0 - 0 = 1$，故 $d_{j+2}^{(j+1)}(0) = 1$。

归纳完成。对任意 $2 \le k \le m$，当 $0 \le j < k - 1$ 时有 $k \ge j + 2$，故 $d_k^{(j)}(0) = 0$；取 $j = k - 1$ 得 $d_k^{(k-1)}(0) = 1$。由 $d_k \in C^\infty$ 在 $t = 0$ 处的 Taylor 展开立得 $d_k(t) = \frac{t^{k-1}}{(k - 1)!} + O(t^k)$（$t \downarrow 0$）。

*(意义与推广：直觉极其清晰——初始能量全集中在第 $1$ 模态，三对角耦合每次求导最多把非零信息向右传递 $1$ 格，故第 $k$ 模态要经过 $k - 1$ 次耦合才首次被点亮，短时行为恰好是 $t^{k-1}/(k - 1)!$。)*

**（c）把系数方程代回（a）的残差展开式，立得精确残差。**

将（a）的系数方程代入（a）中的 $R_m$ 展开式，前 $m$ 项逐项抵消，立得
$$R_m(t, x) = -d_m(t)\sin\bigl((m + 1)\pi x\bigr).$$

*(意义与推广：一般谱 Galerkin 方法中，残差 $R_m = (I - P_m)(Lu_m)$ 就是 PDE 作用在有限维近似解上后逃逸出子空间 $V_m$ 的唯一误差源；下面两问就是先估出系数 $d_m(t)$ 的衰减、再估出高频基 $\sin((m + 1)\pi x)$ 的弱配对衰减。)*

**（d）两步抛物能量估计 + Parseval 恒等式，抽出第一重衰减因子 $m^{-1}$。**

第一步推导微分能量不等式：将 $(u_m)_t - (u_m)_{xx} - 2\cos(\pi x)u_m = R_m$ 两边乘以 $u_m$ 在 $(0, 1)$ 上积分。因 $R_m$ 与 $u_m \in V_m$ 正交，右端精确为 $0$；左端对 $-(u_m)_{xx}u_m$ 分部积分（零边值消去边界项）并利用 $\cos(\pi x) \le 1$，得
$$\frac{1}{2}\frac{d}{dt}\|u_m(t)\|^2 + \|\partial_x u_m(t)\|^2 = \int_0^1 2\cos(\pi x)|u_m|^2\,dx \le 2\|u_m(t)\|^2.$$

第二步按抛物能量法的固定两步先控 $L^\infty_t L^2_x$、再控 $L^2_t H_0^1$：先丢弃左端 $\|\partial_x u_m\|^2 \ge 0$ 得 $\frac{d}{dt}\|u_m\|^2 \le 4\|u_m\|^2$；由 Gronwall 不等式与 $\|u_m(0)\|^2 = \int_0^1 \sin^2(\pi x)\,dx = \frac{1}{2}$ 得 $\|u_m(t)\|^2 \le \frac{1}{2}e^{4t}$。再把完整微分不等式在 $[0, T]$ 上积分并代回该界，得与 $m$ 无关的总梯度耗散界：
$$\int_0^T \|\partial_x u_m(t)\|^2\,dt \le \frac{1}{2}\|u_m(0)\|^2 + 2\int_0^T \frac{1}{2}e^{4t}\,dt = \frac{1}{4} + \frac{e^{4T} - 1}{4} = \frac{e^{4T}}{4}.$$

第三步用 Parseval 恒等式抽出截断模态 $k = m$：因 $\|\partial_x u_m(t)\|^2 = \frac{1}{2}\sum_{k=1}^m (k\pi)^2 |d_k(t)|^2 \ge \frac{\pi^2}{2}m^2|d_m(t)|^2$，在 $[0, T]$ 上积分立得
$$\int_0^T m^2|d_m(t)|^2\,dt \le \frac{2}{\pi^2}\int_0^T \|\partial_x u_m(t)\|^2\,dt \le \frac{e^{4T}}{2\pi^2} =: C_T^{(1)}$$
（$C_T^{(1)}$ 与 $m$ 无关）。

*(意义与推广：这正是抛物 Galerkin 存在性证明的核心一致估计——$L^2_t H_0^1$ 一致能量界不仅用于抽弱收敛子列，在定量上它通过 Parseval 恒等式自动把第 $m$ 阶截断模态的 $L^2_t$ 振幅压低到 $O(m^{-1})$！)*

**（e）高频分部积分（$H^{-1}$ 对偶估计）+ 误差方程能量吸收，抽出第二重衰减因子 $(m + 1)^{-1}$。**

第一步证明高频配对估计：对满足 $z(0) = z(1) = 0$ 的 $z \in C^\infty([0, 1])$，将 $\sin((m + 1)\pi x) = \frac{d}{dx}\bigl(-\frac{\cos((m + 1)\pi x)}{(m + 1)\pi}\bigr)$ 代入分部积分（零边值消去边界项），再套 Cauchy–Schwarz 不等式（$\|\cos((m + 1)\pi\cdot)\| = \frac{1}{\sqrt{2}}$）：
$$\begin{aligned}
\left|\int_0^1 z(x)\sin\bigl((m + 1)\pi x\bigr)\,dx\right|
&= \left|\frac{1}{(m + 1)\pi}\int_0^1 z_x(x)\cos\bigl((m + 1)\pi x\bigr)\,dx\right| \\
&\le \frac{1}{\sqrt{2}\,\pi(m + 1)}\|z_x\|.
\end{aligned}$$

*(意义与推广：这一步本质上是在计算高频模态 $\sin((m + 1)\pi x)$ 的 **$H^{-1}(0, 1)$ 对偶范数**——频率越高，与任意 $H_0^1$ 函数配对时正负抵消越剧烈，白赚一个 $(m + 1)^{-1}$ 的衰减因子！与 HW6 第 4 题（a）的 Riemann–Lebesgue 分部积分完全同源。)*

第二步对误差 $z := u - u_m$ 做能量吸收与 Gronwall 估计：由真解方程减去（c）的残差方程，知 $z$ 满足零初边值 $z(t, 0) = z(t, 1) = 0$、$z(0, x) = 0$ 及误差方程
$$z_t - z_{xx} - 2\cos(\pi x)z = -R_m = d_m(t)\sin\bigl((m + 1)\pi x\bigr).$$
两边乘以 $z$ 在 $(0, 1)$ 上积分并分部积分；右端第一项 $\le 2\|z\|^2$，第二项先套刚证的高频估计，再套带参 Cauchy–Young 不等式（$|ab| \le \delta a^2 + \frac{1}{4\delta}b^2$，取 $\delta = 1$ 以恰好把 $\|z_x\|^2$ 全部吸回左端耗散项）：
$$\frac{1}{2}\frac{d}{dt}\|z\|^2 + \|z_x\|^2 \le 2\|z\|^2 + \frac{|d_m(t)|}{\sqrt{2}\,\pi(m + 1)}\|z_x\| \le 2\|z\|^2 + \|z_x\|^2 + \frac{|d_m(t)|^2}{8\pi^2(m + 1)^2}.$$
消去两端 $\|z_x\|^2$ 后乘以 $2$，得 $\frac{d}{dt}\|z(t)\|^2 \le 4\|z(t)\|^2 + \frac{|d_m(t)|^2}{4\pi^2(m + 1)^2}$。由 Gronwall 不等式、$z(0) = 0$ 与（d）的一致界，对一切 $t \in [0, T]$ 有
$$\|z(t)\|^2 \le \frac{e^{4T}}{4\pi^2(m + 1)^2}\int_0^T |d_m(s)|^2\,ds \le \frac{e^{4T}C_T^{(1)}}{4\pi^2 m^2(m + 1)^2} = \frac{e^{8T}}{8\pi^4 m^2(m + 1)^2}.$$
对 $t \in [0, T]$ 取最大值并开方，即证
$$\max_{0 \le t \le T}\|u(t) - u_m(t)\| \le \frac{C_T}{m(m + 1)} \qquad \left(C_T := \frac{e^{4T}}{2\sqrt{2}\,\pi^2}\text{ 与 }m\text{ 无关}\right). \quad \square$$

*(意义与推广：这里两重衰减因子一目了然——（d）的能量耗散界贡献 $m^{-1}$，（e）的高频 $H^{-1}$ 抵消再贡献 $(m + 1)^{-1}$，两者在误差能量估计中相乘，合出二阶收敛速率 $O\bigl(\frac{1}{m(m + 1)}\bigr)$！这也是为什么（e）的吸收参数可以取满 $\delta = 1$（因为目标只求 $L^\infty_t L^2_x$ 误差，不需要左端再留下 $\|z_x\|^2$）；若考题还要同时控 $\int_0^T \|z_x\|^2\,dt$，只需改取 $\delta = \frac{1}{2}$ 留下一半耗散即可！)*
