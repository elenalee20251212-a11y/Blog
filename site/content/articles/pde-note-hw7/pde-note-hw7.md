---
title: PDE HW7 解答
date: 2026-12-30
tags:
category: mathematics/analysis-topology/pde-note
order: 26
---

# HW7 解答

题目见 [hw7 (1).pdf](</D:/Vibe Coding/Book/books/Li Liying - Honor PDE (Course Notes & Homework)/hw7 (1).pdf>)，“讲义”指 [PDE-note.pdf](</D:/Vibe Coding/Book/books/Li Liying - Honor PDE (Course Notes & Homework)/PDE-note.pdf>)（对应第五章 §5.1–5.4 波动方程）。

**预设读者基础与阅读说明**：本文假设读者对多元微积分（链式法则、散度定理、分部积分、球坐标与含参积分求导）有一定了解，**不预设读者已学过讲义第五章**。下文先把波动方程最核心的四套一般工具——特征线分解与达朗贝尔公式、收缩波锥能量法、高维球面平均与降维法、以及 Duhamel 原理与推迟势——从零完整封装，使没学过第五章的读者也能顺畅读懂并掌握全部推导。

---

## 核心前置与一般工具封装

全空间 $\mathbb{R}^d$ 上的波动方程初值问题为
$$\begin{cases}
u_{tt} - \Delta u = f(t, x), & t > 0,\ x \in \mathbb{R}^d, \\
u(0, x) = g(x),\quad u_t(0, x) = h(x), & x \in \mathbb{R}^d,
\end{cases}$$
其中 $\Delta = \sum_{j=1}^d \partial_{x_j}^2$ 只作用于空间变量 $x$。物理上它刻画振动弦、振动膜或三维介质中小振幅波的传播（波速为 $1$）；但下文所有结论都完全来自算子 $\Box := \partial_{tt} - \Delta$ 的数学结构。

### 工具 1：一维波动方程的特征线分解、达朗贝尔公式与半直线奇延拓（对应讲义 §5.1）

在一维空间中，达朗贝尔算子可以直接因式分解为两个常系数一阶输运算子的乘积：
$$\partial_{tt} - \partial_{xx} = (\partial_t - \partial_x)(\partial_t + \partial_x) = (\partial_t + \partial_x)(\partial_t - \partial_x).$$

回忆一阶输运方程的几何意义：方程 $(\partial_t + \partial_x)w = 0$ 说明沿直线 $x - t = c$，全导数 $\frac{d}{dt}w(t, c + t) = (w_t + w_x)(t, c + t) = 0$，因此 $w$ 沿每条特征线 $x - t = c$ 为常数，是一支向右以速度 $1$ 平移的行波；对称地，$(\partial_t - \partial_x)w = 0$ 的解沿每条特征线 $x + t = c$ 为常数，是一支向左以速度 $1$ 平移的行波。

将这一分解直接作用到全直线上的齐次波动方程 $u_{tt} - u_{xx} = 0$（设 $u \in C^2((0, \infty) \times \mathbb{R})$），立刻得到三条核心结论：

1. **全直线通解形式（$F(x - t) + G(x + t)$）**：因每条特征线 $x + t = c$ 与 $x - t = c$ 在上半平面 $(0, \infty) \times \mathbb{R}$ 中都是一条连通射线，由 $(\partial_t - \partial_x)(u_t + u_x) = 0$ 与 $(\partial_t + \partial_x)(u_t - u_x) = 0$，存在 $C^1$ 函数 $a, b$ 使得
   $$u_t(t, x) + u_x(t, x) = a(x + t), \qquad u_t(t, x) - u_x(t, x) = b(x - t).$$
   相加减解出 $u_t = \frac{1}{2}[a(x + t) + b(x - t)]$ 与 $u_x = \frac{1}{2}[a(x + t) - b(x - t)]$，取原函数 $G'(s) = \frac{1}{2}a(s)$、$F'(s) = -\frac{1}{2}b(s)$，直接求导知 $u(t, x) - F(x - t) - G(x + t)$ 的两个偏导恒为零，在连通区域 $(0, \infty) \times \mathbb{R}$ 上必为常数（并入 $F$ 即可）。故全直线一维波动方程的**一切** $C^2$ 解必具形式
   $$u(t, x) = F(x - t) + G(x + t).$$
2. **达朗贝尔公式（d'Alembert's formula）**：若进一步给定初值 $u(0, x) = g(x),\ u_t(0, x) = h(x)$，则 $a(z) = h(z) + g'(z)$、$b(z) = h(z) - g'(z)$，即
   $$(u_t + u_x)(t, x) = h(x + t) + g'(x + t), \qquad (u_t - u_x)(t, x) = h(x - t) - g'(x - t),$$
   代入 $F(x) + G(x) = g(x)$ 与 $(G - F)'(x) = h(x)$ 即得唯一经典解公式：
   $$u(t, x) = \frac{1}{2}\bigl[g(x - t) + g(x + t)\bigr] + \frac{1}{2}\int_{x-t}^{x+t} h(y)\,dy.$$
3. **半直线零边值的奇延拓法（对应讲义 §5.1.3）**：若 $w \in C^2((0, \infty) \times [0, \infty))$ 求解半直线上的齐次波动方程 $w_{tt} - w_{rr} = 0$（$t > 0,\ r > 0$）并满足零边界条件 $w(t, 0) = 0$，则沿边界求导得 $w_{tt}(t, 0) = 0$，再由方程得 $w_{rr}(t, 0) = 0$。因此对 $r < 0$ 作**奇延拓** $\widetilde{w}(t, r) := -w(t, -r)$ 后，$\widetilde{w}$ 在 $r = 0$ 处保持 $C^2$ 光滑，且在全直线 $(0, \infty) \times \mathbb{R}$ 上满足 $\widetilde{w}_{tt} - \widetilde{w}_{rr} = 0$，可直接套用上面的全直线通解与达朗贝尔公式。

---

### 工具 2：能量方法与任意维数的有限传播速度（对应讲义 §5.4）

不借助任何显式解公式，只要把波动方程 $u_{tt} - \Delta u = 0$ 两边乘以 $u_t$，利用乘积法则 $\operatorname{div}(u_t\nabla u) = \nabla u_t\cdot\nabla u + u_t\Delta u$ 就能写出**局域能量守恒律**：
$$\partial_t\!\left(\frac{1}{2}|u_t|^2 + \frac{1}{2}|\nabla u|^2\right) - \operatorname{div}(u_t\nabla u) = u_t(u_{tt} - \Delta u) = 0.$$

要证明**有限传播速度（波速不超过 $1$）**，固定时空点 $(t_0, x_0)$（$t_0 > 0,\ x_0 \in \mathbb{R}^d$），考察向后波锥 $C := \{(t, x) : 0 \le t \le t_0,\ |x - x_0| \le t_0 - t\}$。在时刻 $t \in [0, t_0)$ 的截面球 $B_{t_0 - t}(x_0)$ 上定义局部能量
$$e(t) := \frac{1}{2}\int_{B_{t_0 - t}(x_0)} \bigl(|u_t(t, x)|^2 + |\nabla u(t, x)|^2\bigr)\,dx.$$
当 $t$ 增大时，积分球半径 $R(t) = t_0 - t$ 以速度 $1$ 向内收缩，对 $t$ 求导包含被积函数求导与球面收缩两项（利用球积分对半径求导公式 $\frac{d}{dr}\int_{B_r(x_0)} F\,dx = \int_{\partial B_r(x_0)} F\,dS$，其中一维 $d = 1$ 即普通的变限积分求导 $\frac{d}{dt}\int_{x_0 - (t_0 - t)}^{x_0 + (t_0 - t)} F\,dx$），再对内部项套用散度定理：
$$\begin{aligned}
e'(t)
&= \int_{B_{t_0 - t}(x_0)} (u_{tt}u_t + \nabla u\cdot\nabla u_t)\,dx - \frac{1}{2}\int_{\partial B_{t_0 - t}(x_0)} \bigl(|u_t|^2 + |\nabla u|^2\bigr)\,dS \\
&= \int_{B_{t_0 - t}(x_0)} u_t(u_{tt} - \Delta u)\,dx + \int_{\partial B_{t_0 - t}(x_0)} \left(\frac{\partial u}{\partial\nu}u_t - \frac{1}{2}|u_t|^2 - \frac{1}{2}|\nabla u|^2\right) dS.
\end{aligned}$$
在球面上，因 $|\frac{\partial u}{\partial\nu}| = |\nabla u\cdot\nu| \le |\nabla u|$，由 Cauchy–Young 不等式有 $|\frac{\partial u}{\partial\nu}u_t| \le |\nabla u|\,|u_t| \le \frac{1}{2}|\nabla u|^2 + \frac{1}{2}|u_t|^2$，故边界积分恒 $\le 0$，从而 $e'(t) \le 0$。

**推论（紧支初值 $\implies$ 有限时刻仍具紧支集，无需达朗贝尔公式）**：若齐次波动方程的初值满足 $g \equiv h \equiv 0$ 于初始底球 $B_{t_0}(x_0)$，则 $e(0) = 0$，由 $0 \le e(t) \le e(0) = 0$ 迫使 $u_t \equiv 0$ 与 $\nabla u \equiv 0$ 于整个波锥 $C$，结合底面 $u(0, \cdot) = 0$ 得 $u \equiv 0$ 于 $C$（特别地 $u(t_0, x_0) = 0$）。由此立得：若 $\operatorname{supp} g, \operatorname{supp} h \subset B_R(0)$，则对任意 $t \ge 0$ 有
$$\operatorname{supp} u(t, \cdot) \subset \overline{B_{R + t}(0)}$$
（一维情形即 $\operatorname{supp} u(t, \cdot) \subset [-R - t, R + t]$）。这使能量方法在不借助显式解公式的高维情形下同样成立。

---

### 工具 3：三维基尔霍夫公式与二维泊松公式（对应讲义 §5.2）

高维波动算子 $\partial_{tt} - \Delta$ 不能因式分解，但 $\Delta$ 具有旋转不变性。固定观察点 $x \in \mathbb{R}^d$，将解与初值在以 $x$ 为中心、半径为 $r > 0$ 的球面上取平均，把 $d$ 个空间变量压缩成一个径向变量 $r$：
$$U(x; t, r) := \frac{1}{|\partial B_r(x)|}\int_{\partial B_r(x)} u(t, y)\,dS(y), \qquad G(x; r) := \frac{1}{|\partial B_r(x)|}\int_{\partial B_r(x)} g(y)\,dS(y), \qquad H(x; r) := \frac{1}{|\partial B_r(x)|}\int_{\partial B_r(x)} h(y)\,dS(y).$$

**第一步：欧拉–泊松–达布方程**。作换元 $y = x + r\omega$（$\omega \in \partial B_1$）并对 $r$ 求导，再换回球面 $\partial B_r(x)$ 并套用散度定理：
$$|\partial B_r|\,U_r(x; t, r) = \int_{\partial B_r(x)} \nabla u(t, y)\cdot\nu(y)\,dS(y) = \int_{B_r(x)} \Delta u(t, y)\,dy.$$
再两边关于 $r$ 求导，右端套用球积分对半径求导并代入 $\Delta u = u_{tt}$：
$$\frac{d}{dr}\bigl(|\partial B_r|\,U_r\bigr) = \int_{\partial B_r(x)} \Delta u\,dS = \int_{\partial B_r(x)} u_{tt}\,dS = |\partial B_r|\,U_{tt}.$$
因 $|\partial B_r| = d\alpha_d r^{d-1}$ 的相对增长率为 $\frac{d-1}{r}$，两边除以 $|\partial B_r|$ 即得
$$U_{tt} = U_{rr} + \frac{d - 1}{r}U_r, \qquad \lim_{r\to 0^+} U(x; t, r) = u(t, x),\qquad \lim_{r\to 0^+} U_r(x; t, r) = 0.$$

**第二步：三维基尔霍夫公式（$d = 3$）**。三维的独特奇迹在于 $\frac{2}{r}U_r$ 恰好能被乘以 $r$ 彻底消去：令 $\widetilde{U}(t, r) := r U(x; t, r)$，直接求导得 $\widetilde{U}_{rr} = r(U_{rr} + \frac{2}{r}U_r) = r U_{tt} = \widetilde{U}_{tt}$，且 $\widetilde{U}(t, 0) = 0$。这就化成了半直线 $r > 0$ 上零边界的一维波动方程！把初值 $\widetilde{G}(r) = r G(x; r)$、$\widetilde{H}(r) = r H(x; r)$ 关于 $r = 0$ 作奇延拓后套用达朗贝尔公式，对 $0 < r < t$ 有
$$\widetilde{U}(t, r) = \frac{1}{2}\bigl[\widetilde{G}(t + r) - \widetilde{G}(t - r)\bigr] + \frac{1}{2}\int_{t-r}^{t+r} \widetilde{H}(s)\,ds.$$
除以 $r$ 并令 $r \to 0^+$，直接得到 $u(t, x) = \widetilde{G}'(t) + \widetilde{H}(t)$，即**三维基尔霍夫公式（Kirchhoff's formula）**：
$$u(t, x) = \frac{1}{4\pi t^2}\int_{\partial B_t(x)} \bigl[t h(y) + g(y) + \nabla g(y)\cdot(y - x)\bigr]\,dS(y).$$
特别地，当初始位移 $g \equiv 0$ 时（第 3、4 题直接调用）：
$$u(t, x) = \frac{1}{4\pi t}\int_{\partial B_t(x)} h(y)\,dS(y) \qquad (d = 3,\ g \equiv 0).$$

**第三步：降维法与二维泊松公式（$d = 2$）**。把二维问题看作与第三坐标 $x_3$ 无关的三维问题：$\overline{u}(t, x_1, x_2, x_3) := u(t, x_1, x_2)$ 满足三维波动方程。记 $x = (x_1, x_2)$、$\overline{x} = (x_1, x_2, 0)$，对 $g \equiv 0$ 套用三维基尔霍夫公式，把三维球面 $\partial\overline{B}_t(\overline{x})$ 投影到二维圆盘 $B_t(x)$ 上：上下两半球 $y_3 = \pm\sqrt{t^2 - |y - x|^2}$ 贡献相等（因子 $2$），面积微元换算为 $d\overline{S} = \frac{t}{\sqrt{t^2 - |y - x|^2}}\,dy$，于是立刻得到**二维泊松公式（Poisson's formula）**（$g \equiv 0$ 情形）：
$$u(t, x) = \frac{1}{4\pi t}\cdot 2\int_{B_t(x)} h(y)\frac{t}{\sqrt{t^2 - |y - x|^2}}\,dy = \frac{1}{2\pi}\int_{B_t(x)} \frac{h(y)}{\sqrt{t^2 - |y - x|^2}}\,dy \qquad (d = 2,\ g \equiv 0).$$
（快速核验：取 $h \equiv 1$，精确解应为 $u(t, x) = t$；代入三维公式得 $\frac{1}{4\pi t}\cdot 4\pi t^2 = t$，代入二维公式得 $\frac{1}{2\pi}\int_0^t \frac{2\pi r\,dr}{\sqrt{t^2 - r^2}} = t$，完全吻合。）

---

### 工具 4：Duhamel 原理与三维推迟势（对应讲义 §5.3）

考察零初值的非齐次波动方程 $u_{tt} - \Delta u = f(t, x)$，$u(0, x) = u_t(0, x) = 0$。将其写成一阶演化方程组
$$\partial_t\begin{bmatrix} u \\ u_t \end{bmatrix} = \begin{bmatrix} 0 & 1 \\ \Delta & 0 \end{bmatrix}\begin{bmatrix} u \\ u_t \end{bmatrix} + \begin{bmatrix} 0 \\ f \end{bmatrix}.$$
在每个时刻 $s \in [0, t]$，源项只在速度分量施加一个瞬时冲量 $f(s, \cdot)\,ds$，随后按齐次波动方程自由演化时长 $t - s$。将所有时刻 $s \in [0, t]$ 的响应叠加即得 **Duhamel 原理**：设 $v(t, x; s)$ 求解从时刻 $s$ 出发的齐次问题
$$v_{tt} - \Delta v = 0 \quad (t > s), \qquad v(s, x; s) = 0,\quad v_t(s, x; s) = f(s, x),$$
则 $u(t, x) := \int_0^t v(t, x; s)\,ds$ 即为零初值非齐次波动方程的解（验证：用 Leibniz 含参积分求导法则结合 $v(t, x; t) = 0$ 与 $v_t(t, x; t) = f(t, x)$，得 $u_t = \int_0^t v_t\,ds$，$u_{tt} = f(t, x) + \int_0^t v_{tt}\,ds = f(t, x) + \Delta u$）。

在**三维**（$d = 3$）中，将 $g \equiv 0$ 时的基尔霍夫公式（工具 3）代入 $v(t, x; s)$：
$$v(t, x; s) = \frac{1}{4\pi(t - s)}\int_{\partial B_{t-s}(x)} f(s, y)\,dS(y).$$
对 $s \in [0, t]$ 积分并作变量代换 $r = t - s$，将半径从 $0$ 到 $t$ 的同心球面积分拼合成实心球 $B_t(x)$ 上的体积分，即得**三维推迟势（retarded potential）**：
$$u(t, x) = \frac{1}{4\pi}\int_0^t \int_{\partial B_r(x)} \frac{f(t - r, y)}{r}\,dS(y)\,dr = \frac{1}{4\pi}\int_{B_t(x)} \frac{f\bigl(t - |x - y|, y\bigr)}{|x - y|}\,dy.$$

---

## 第 1 题

**原题**：

1. Let $u \in \mathcal{C}^2([0, \infty) \times \mathbb{R})$ solve the wave equation in one dimension:
   $$\begin{cases}
   u_{tt} - u_{xx} = 0, & (0, \infty) \times \mathbb{R}, \\
   u = g,\quad u_t = h, & \{t = 0\} \times \mathbb{R}.
   \end{cases}$$
   Assume that $g, h$ have compact support. Let
   $$k(t) = \frac{1}{2}\int_{-\infty}^\infty |u_t(t, x)|^2\,dx, \qquad p(t) = \frac{1}{2}\int_{-\infty}^\infty |u_x(t, x)|^2\,dx,$$
   be the kinetic and potential energies.
   **(a)** [10 points] Show that $k(t) + p(t)$ is constant in $t$ (you do not have to use d'Alembert's formula.)

   **(b)** [10 points] Show that $p(t) = k(t)$ when $t$ is large.

**[Total for Question 1: 20 points]**

**解答**：

**核心思路**：设 $\operatorname{supp} g, \operatorname{supp} h \subset [-R, R]$（$R > 0$）。对达朗贝尔公式直接求偏导，得到两个极其简洁的恒等式（工具 1）：
$$(u_t + u_x)(t, x) = (u_t + u_x)(0, x + t) = h(x + t) + g'(x + t), \qquad (u_t - u_x)(t, x) = (u_t - u_x)(0, x - t) = h(x - t) - g'(x - t).$$
两问都可以直接从这两条式子一步打通：
- （a）用平行四边形恒等式 $u_t^2 + u_x^2 = \frac{1}{2}\bigl[(u_t + u_x)^2 + (u_t - u_x)^2\bigr]$，把 $k(t) + p(t)$ 拆成两个平移函数的 $L^2$ 积分之和，由全直线积分的平移不变性一句话即知它与 $t$ 无关（文末另附不依赖达朗贝尔公式的能量方法）；
- （b）将能量差写成 $k(t) - p(t) = \frac{1}{2}\int_{-\infty}^\infty (u_t + u_x)(u_t - u_x)\,dx$。当 $t > R$ 时，对任意 $x \in \mathbb{R}$，取决于 $x$ 的正负，$x + t$ 与 $x - t$ 中至少有一个的绝对值大于 $R$，落到初值支集 $[-R, R]$ 之外，从而 $(u_t + u_x)(t, x)$ 与 $(u_t - u_x)(t, x)$ 至少有一个为零，逐点即有 $u_t^2 = u_x^2$。

**(a)** 由达朗贝尔公式（工具 1），
$$u(t, x) = \frac{1}{2}\bigl[g(x - t) + g(x + t)\bigr] + \frac{1}{2}\int_{x - t}^{x + t} h(y)\,dy.$$
直接关于 $t, x$ 求偏导得
$$u_t(t, x) = \frac{1}{2}\bigl[-g'(x - t) + g'(x + t) + h(x + t) + h(x - t)\bigr],$$
$$u_x(t, x) = \frac{1}{2}\bigl[g'(x - t) + g'(x + t) + h(x + t) - h(x - t)\bigr],$$
两式相加减立得
$$(u_t + u_x)(t, x) = h(x + t) + g'(x + t), \qquad (u_t - u_x)(t, x) = h(x - t) - g'(x - t).$$
利用恒等式 $u_t^2 + u_x^2 = \frac{1}{2}\bigl[(u_t + u_x)^2 + (u_t - u_x)^2\bigr]$，再对全直线积分分别作平移换元 $y = x + t$ 与 $y = x - t$：
$$\begin{aligned}
k(t) + p(t)
&= \frac{1}{4}\int_{-\infty}^\infty \bigl(h(x + t) + g'(x + t)\bigr)^2\,dx + \frac{1}{4}\int_{-\infty}^\infty \bigl(h(x - t) - g'(x - t)\bigr)^2\,dx \\
&= \frac{1}{4}\int_{-\infty}^\infty \Bigl[\bigl(h(y) + g'(y)\bigr)^2 + \bigl(h(y) - g'(y)\bigr)^2\Bigr]\,dy \\
&= \frac{1}{2}\int_{-\infty}^\infty \bigl(h(y)^2 + g'(y)^2\bigr)\,dy = k(0) + p(0).
\end{aligned}$$
右端与 $t$ 无关，故 $\boxed{k(t) + p(t) \text{ 对一切 } t \ge 0 \text{ 为常数}}$。$\square$

*注（能量方法——不用达朗贝尔公式的做法）*：题干提示“不一定要用达朗贝尔公式”，指的是一般维数都适用的能量法。具体地，设 $\operatorname{supp} g \cup \operatorname{supp} h \subset [-R, R]$。由向后特征三角形上的局部能量估计 $e'(t) \le 0$（工具 2），对任意固定 $T > 0$ 与 $t \in [0, T]$ 均有 $\operatorname{supp} u(t, \cdot) \subset [-R - T, R + T]$。取 $M := R + T + 1$，把 $k(t) + p(t)$ 写成固定区间 $[-M, M]$ 上的积分，将 $\frac{d}{dt}$ 移入积分号并对 $u_x u_{xt}$ 分部积分（端点处为零）：
$$\frac{d}{dt}\bigl(k(t) + p(t)\bigr) = \int_{-M}^M \bigl(u_t u_{tt} + u_x u_{xt}\bigr)\,dx = \bigl[u_x u_t\bigr]_{-M}^M + \int_{-M}^M u_t(u_{tt} - u_{xx})\,dx = 0.$$
由此同样得到 $k(t) + p(t)$ 为常数，且这一做法无需任何显式解公式，可直接推广到任意高维 $\mathbb{R}^d$。

**(b)** 设 $\operatorname{supp} g \cup \operatorname{supp} h \subset [-R, R]$（$R > 0$）。延用第（a）问已得到的两条等式：
$$(u_t + u_x)(t, x) = (u_t + u_x)(0, x + t) = h(x + t) + g'(x + t),$$
$$(u_t - u_x)(t, x) = (u_t - u_x)(0, x - t) = h(x - t) - g'(x - t).$$

现取 $t > R$，任取 $x \in \mathbb{R}$，按 $x$ 的正负分两种情形：
- 若 $x \ge 0$，则 $x + t \ge t > R$，落于初值支集 $[-R, R]$ 之外，故 $h(x + t) = g'(x + t) = 0$，从而
  $$(u_t + u_x)(t, x) = (u_t + u_x)(0, x + t) = 0;$$
- 若 $x < 0$，则 $x - t < -t < -R$，同样落于 $[-R, R]$ 之外，故 $h(x - t) = g'(x - t) = 0$，从而
  $$(u_t - u_x)(t, x) = (u_t - u_x)(0, x - t) = 0.$$

因此，当 $t > R$ 时，对任意 $x \in \mathbb{R}$ 总有 $(u_t + u_x)(t, x)$ 与 $(u_t - u_x)(t, x)$ 至少一个为零，于是逐点成立
$$u_t(t, x)^2 - u_x(t, x)^2 = \bigl(u_t(t, x) + u_x(t, x)\bigr)\bigl(u_t(t, x) - u_x(t, x)\bigr) = 0.$$
两边在 $\mathbb{R}$ 上积分即得
$$k(t) - p(t) = \frac{1}{2}\int_{-\infty}^\infty \bigl(u_t(t, x)^2 - u_x(t, x)^2\bigr)\,dx = 0 \implies \boxed{p(t) = k(t), \qquad \forall t > R.}$$

*(注：结合（a）立得当 $t > R$ 时 $k(t) = p(t) = \frac{1}{2}\bigl(k(0) + p(0)\bigr)$，且逐点总有 $|u_t(t, x)| = |u_x(t, x)|$——在 $x > 0$ 一侧只有向右行波，在 $x < 0$ 一侧只有向左行波。)*

---

## 第 2 题

**原题**：

2. [20 points] Show that all spherically symmetric solutions $u(t, x) = u(t, |x|)$ of the 3d wave equation on the whole space
   $$u_{tt}(t, x) = \Delta u(t, x), \qquad t > 0,\ x \in \mathbb{R}^3,$$
   can be written as
   $$u(t, x) = \frac{F(|x| - t) + G(|x| + t)}{|x|}, \qquad x \ne 0,$$
   where $u(t, 0)$ is understood as the continuous extension.
   *Hint:* if $\varphi(x) = \varphi(|x|)$, then $\Delta\varphi(|x|) = \varphi''(r) + \frac{2}{r}\varphi'(r)$, where $r = |x| > 0$.

**[Total for Question 2: 20 points]**

**解答**：

**核心思路**：三维径向拉普拉斯算子满足恒等式 $\varphi''(r) + \frac{2}{r}\varphi'(r) = \frac{1}{r}(r\varphi(r))''$（与推导三维基尔霍夫公式时的 $rU$ 代换同源；工具 3），因此令 $w(t, r) := r u(t, r)$，就把三维球对称波动方程化为半直线 $r > 0,\ t > 0$ 上带零边界条件 $w(t, 0) = 0$ 的一维波动方程 $w_{tt} - w_{rr} = 0$。再用半直线零边值的**奇延拓法**把 $w$ 光滑延拓为全直线 $(0, \infty) \times \mathbb{R}$ 上的一维波动方程解，直接写出全直线通解 $F(r - t) + G(r + t)$（工具 1）并除以 $r = |x|$ 即告完成。

设 $u \in C^2((0, \infty) \times \mathbb{R}^3)$ 是三维波动方程的球对称经典解，记 $v(t, r) := u(t, r e_1)$（其中 $e_1 = (1, 0, 0)$），则对一切 $x \in \mathbb{R}^3$ 有 $u(t, x) = v(t, |x|)$，且 $v \in C^2((0, \infty) \times \mathbb{R})$ 是关于 $r$ 的偶函数。

**第一步：化为半直线 $r > 0$ 上带零边值的一维波动方程。** 对任意 $C^2$ 径向函数 $\varphi(x) = \phi(|x|)$（$r = |x| > 0$），因 $\partial_{x_i} r = \frac{x_i}{r}$（$i = 1, 2, 3$），链式法则给出
$$\partial_{x_i}\varphi(x) = \phi'(r)\frac{x_i}{r}, \qquad \partial_{x_i}^2\varphi(x) = \phi''(r)\frac{x_i^2}{r^2} + \phi'(r)\left(\frac{1}{r} - \frac{x_i^2}{r^3}\right).$$
对 $i = 1, 2, 3$ 求和，利用 $x_1^2 + x_2^2 + x_3^2 = r^2$ 得
$$\Delta\varphi(x) = \phi''(r) + \frac{2}{r}\phi'(r) = \frac{1}{r}\bigl(r\phi(r)\bigr)''.$$
将其代入 $u_{tt} = \Delta u$，并令 $w(t, r) := r v(t, r)$，两边乘以 $r$ 立得
$$w_{tt}(t, r) - w_{rr}(t, r) = 0 \quad (t > 0,\ r > 0), \qquad w(t, 0) = 0 \quad (t > 0).$$

**第二步：奇延拓到全直线，直接套用全直线一维波动方程通解。** 对 $r \in \mathbb{R}$ 作奇延拓：
$$\widetilde{w}(t, r) := \begin{cases} w(t, r), & r \ge 0, \\ -w(t, -r), & r < 0. \end{cases}$$
由于 $v(t, r) = u(t, r e_1)$ 本身在 $(0, \infty) \times \mathbb{R}$ 上 $C^2$ 且关于 $r$ 偶对称，实际上对一切 $r \in \mathbb{R}$ 恒有 $\widetilde{w}(t, r) = r v(t, r) \in C^2((0, \infty) \times \mathbb{R})$（亦可由半直线奇延拓法直接验证：$w(t, 0) \equiv 0 \implies w_{tt}(t, 0) = 0 \implies w_{rr}(t, 0) = 0$，故奇延拓在 $r = 0$ 处保持 $C^2$ 光滑；工具 1）。由奇对称性，$\widetilde{w}_{tt} - \widetilde{w}_{rr} = 0$ 对 $r < 0$ 同样成立，结合连续性即知 $\widetilde{w}$ 在整个上半平面 $(0, \infty) \times \mathbb{R}$ 上求解全直线一维波动方程：
$$\widetilde{w}_{tt} - \widetilde{w}_{rr} = 0, \qquad (t, r) \in (0, \infty) \times \mathbb{R}.$$

由全直线一维波动方程的通解（特征线分解 / 达朗贝尔通解；工具 1），存在 $C^2$ 函数 $F, G$ 使得
$$\widetilde{w}(t, r) = F(r - t) + G(r + t), \qquad \forall t > 0,\ r \in \mathbb{R}.$$
限制回 $r = |x| > 0$ 并两边除以 $r = |x|$，立得
$$\boxed{u(t, x) = \frac{F(|x| - t) + G(|x| + t)}{|x|}, \qquad t > 0,\ x \ne 0.}$$

*(原点连续延拓注记：奇延拓条件 $\widetilde{w}(t, 0) = 0$ 直接给出 $F(-t) + G(t) = 0$（$t > 0$），从而原点处的连续延拓值为 $u(t, 0) = \lim_{r\to 0^+}\frac{F(r - t) + G(r + t)}{r} = F'(-t) + G'(t) = 2G'(t)$。)*

---

## 第 3 题

**原题**：

3. Let $u_{tt} = \Delta u$ on $\mathbb{R}^2$ with $u(0, x) = 0$ and $u_t(0, x) = h(x)$ where $h$ is smooth and supported in $B_R(0)$. Let $x_0 \in \mathbb{R}^2$ be a fixed point.
   **(a)** [10 points] Show that if $h \ge 0$ and $h \not\equiv 0$, then $u(t, x_0) > 0$ for every $t > |x_0| + R$. For the analogous initial value problem in $\mathbb{R}^3$, with $x_0 \in \mathbb{R}^3$, show that $u(t, x_0) = 0$ for $t > |x_0| + R$. Explain these results physically.

   **(b)** [10 points] Determine $\displaystyle\lim_{t\to\infty} t\,u(t, x_0)$.

   **(c)** [10 points] Show that if $\displaystyle\int_{\mathbb{R}^2} h = 0$, then $u(t, x_0) = O(t^{-3})$.

**[Total for Question 3: 30 points]**

**解答**：

**核心思路**：针对初始位移为零（$g \equiv 0$）的波动方程，写出二维泊松公式与三维基尔霍夫公式（工具 3）：
- 二维：$u(t, x_0) = \dfrac{1}{2\pi}\displaystyle\int_{B_t(x_0)} \frac{h(y)}{\sqrt{t^2 - |y - x_0|^2}}\,dy$；
- 三维：$u(t, x_0) = \dfrac{1}{4\pi t}\displaystyle\int_{\partial B_t(x_0)} h(y)\,dS(y)$。

关键几何观察是三角不等式：当 $t > |x_0| + R$ 时，对任意 $y \in B_R(0)$ 均有 $|y - x_0| < |x_0| + R < t$，因此**整个源区域 $B_R(0)$ 严格落入实心球 $B_t(x_0)$ 内部，同时与球面 $\partial B_t(x_0)$ 完全不相交**。由此：
- （a）三维球面积分立即为零，而二维圆盘积分覆盖整个 $B_R(0)$ 且核函数严格为正；
- （b）在 $t > |x_0| + R$ 时积分域固定为 $B_R(0)$，提出因子 $\frac{1}{t}$ 后核函数 $\frac{1}{\sqrt{1 - |y - x_0|^2/t^2}}$ 在 $B_R(0)$ 上一致收敛到 $1$；
- （c）当 $\int_{\mathbb{R}^2} h = 0$ 时，领先项 $\frac{1}{2\pi t}\int h$ 精确抵消；把被积核减去 $1$ 后有理化，利用 $0 \le \frac{1}{\sqrt{1 - s}} - 1 \le s$（$0 \le s \le \frac{1}{4}$），立刻从 $s = \frac{|y - x_0|^2}{t^2}$ 中多榨出两个衰减幂次，得到 $O(t^{-3})$。

**(a)** 记 $M := |x_0| + R$。假设 $t > M = |x_0| + R$。

**二维情形**：对任意 $y \in B_R(0)$，由三角不等式有
$$|y - x_0| \le |y| + |x_0| < R + |x_0| = M < t.$$
这表明 $B_R(0) \subset B_t(x_0)$。由于 $\operatorname{supp} h \subset B_R(0)$，二维泊松公式（工具 3）化为
$$u(t, x_0) = \frac{1}{2\pi}\int_{B_t(x_0)} \frac{h(y)}{\sqrt{t^2 - |y - x_0|^2}}\,dy = \frac{1}{2\pi}\int_{B_R(0)} \frac{h(y)}{\sqrt{t^2 - |y - x_0|^2}}\,dy.$$
在 $B_R(0)$ 上，$\sqrt{t^2 - |y - x_0|^2} \ge \sqrt{t^2 - M^2} > 0$，故积分核严格为正且连续；又因 $h \ge 0$ 连续且 $h \not\equiv 0$，必存在小球 $B_\delta(y_0) \subset B_R(0)$ 使 $h$ 在其上严格为正，从而
$$\boxed{u(t, x_0) \ge \frac{1}{2\pi t}\int_{B_\delta(y_0)} h(y)\,dy > 0, \qquad \forall t > |x_0| + R.}$$

**三维情形**：对任意 $y \in \partial B_t(x_0)$，由反三角不等式有
$$|y| \ge |y - x_0| - |x_0| = t - |x_0| > R.$$
因此球面 $\partial B_t(x_0)$ 与 $B_R(0)$ 完全不相交，$h$ 在 $\partial B_t(x_0)$ 上恒为零。由三维基尔霍夫公式（工具 3），
$$\boxed{u(t, x_0) = \frac{1}{4\pi t}\int_{\partial B_t(x_0)} h(y)\,dS(y) = 0, \qquad \forall t > |x_0| + R.}$$

**物理（与几何）解释**：波以速度 $1$ 传播，位于 $B_R(0)$ 内的初始扰动距离观察点 $x_0$ 至多为 $|x_0| + R$，因此在时刻 $t = |x_0| + R$，从源区最远端发出的波刚好经过 $x_0$。
- 在**三维**中，**强惠更斯原理（strong Huygens' principle）**成立：解只依赖球面 $|y - x_0| = t$ 上的初值，波既有清晰的波前也有清晰的波尾。一旦最远端信号越过 $x_0$（$t > |x_0| + R$），点 $x_0$ 立即彻底恢复平静（$u = 0$），这正是我们在三维空间中能清晰交谈、声音经过后不留持久回响拖尾的原因。
- 在**二维**中，强惠更斯原理失效：解依赖整个实心圆盘 $|y - x_0| \le t$ 上的初值（从降维法看，二维平面上的波源等价于三维中一根无限长的竖直柱状波源，不同高度 $x_3$ 发出的波会以越来越晚的时间不断抵达 $x_0$）。因此波前经过后不会归零，而是拖着一条持续衰减的余波尾巴（如水面投石后涟漪的持续回荡）。

**(b)** 当 $t > M := |x_0| + R$ 时，由（a）中 $B_R(0) \subset B_t(x_0)$，将二维解乘以 $t$ 并化简：
$$t\,u(t, x_0) = \frac{1}{2\pi}\int_{B_R(0)} \frac{t}{\sqrt{t^2 - |y - x_0|^2}}\,h(y)\,dy = \frac{1}{2\pi}\int_{B_R(0)} \frac{h(y)}{\sqrt{1 - \frac{|y - x_0|^2}{t^2}}}\,dy.$$
当 $t \ge 2M$ 时，对一切 $y \in B_R(0)$ 均有 $0 \le \frac{|y - x_0|^2}{t^2} \le \frac{M^2}{t^2} \le \frac{1}{4}$，故当 $t \to \infty$ 时，
$$\frac{1}{\sqrt{1 - \frac{|y - x_0|^2}{t^2}}} \longrightarrow 1 \qquad (\text{在 } B_R(0) \text{ 上一致收敛}).$$
由于 $B_R(0)$ 有界且 $h$ 有界连续，一致收敛允许直接交换极限与积分（亦可由控制收敛定理，控制函数为 $\frac{2}{\sqrt{3}}|h(y)| \in L^1(B_R(0))$），立得
$$\boxed{\lim_{t\to\infty} t\,u(t, x_0) = \frac{1}{2\pi}\int_{B_R(0)} h(y)\,dy = \frac{1}{2\pi}\int_{\mathbb{R}^2} h(y)\,dy.}$$

**(c)** 假设 $\int_{\mathbb{R}^2} h(y)\,dy = 0$（即 $\int_{B_R(0)} h(y)\,dy = 0$）。对任意 $t \ge 2M$（$M = |x_0| + R$），在（b）的表达式中直接减去零项 $\frac{1}{2\pi t}\int_{B_R(0)} h(y)\,dy$：
$$u(t, x_0) = \frac{1}{2\pi t}\int_{B_R(0)} \left(\frac{1}{\sqrt{1 - \frac{|y - x_0|^2}{t^2}}} - 1\right) h(y)\,dy.$$
先对标量函数 $\frac{1}{\sqrt{1 - s}} - 1$ 在 $s \in [0, 1/4]$ 上作初等有理化估计：
$$0 \le \frac{1}{\sqrt{1 - s}} - 1 = \frac{1 - \sqrt{1 - s}}{\sqrt{1 - s}} = \frac{s}{\sqrt{1 - s}\bigl(1 + \sqrt{1 - s}\bigr)}.$$
当 $0 \le s \le \frac{1}{4}$ 时，$\sqrt{1 - s} \ge \frac{\sqrt{3}}{2}$，故分母满足 $\sqrt{1 - s}\bigl(1 + \sqrt{1 - s}\bigr) \ge \frac{\sqrt{3}}{2}\bigl(1 + \frac{\sqrt{3}}{2}\bigr) > 1$，从而
$$0 \le \frac{1}{\sqrt{1 - s}} - 1 \le s \qquad \left(\forall s \in \left[0, \frac{1}{4}\right]\right).$$
取 $s = \frac{|y - x_0|^2}{t^2} \le \frac{M^2}{t^2} \le \frac{1}{4}$（$t \ge 2M$），代入积分立得
$$|u(t, x_0)| \le \frac{1}{2\pi t}\int_{B_R(0)} \frac{|y - x_0|^2}{t^2}|h(y)|\,dy \le \frac{M^2 \|h\|_{L^1(\mathbb{R}^2)}}{2\pi}\,t^{-3} \qquad (\forall t \ge 2M).$$
因此 $\boxed{u(t, x_0) = O(t^{-3})}$（$t \to \infty$）。

*(注：若把 $\frac{1}{\sqrt{1 - s}} - 1 = \frac{1}{2}s + O(s^2)$ 代入，可见更精确的渐近展开为 $u(t, x_0) = \frac{1}{4\pi t^3}\int_{B_R(0)} |y - x_0|^2 h(y)\,dy + O(t^{-5})$，说明 $O(t^{-3})$ 阶一般是最优的。)*

---

## 第 4 题

**原题**：

4. Let $u_{tt} - \Delta u = q(x)$ on $\mathbb{R}^3$ with $u(0, x) = u_t(0, x) = 0$. Let $q$ be smooth and supported in $B_R(0)$.
   **(a)** [10 points] Give the expression for $u(t, x)$. For $|x| > R$, give an interval, guaranteed by the support assumption on $q$, on which $u(t, x) = 0$.

   **(b)** [10 points] Fix $x_0$. Show that $u(t, x_0) = c(x_0)$ for all $t \ge t_c(x_0)$, for some finite $t_c(x_0)$. Show that $c$ satisfies $-\Delta c = q$.

   **(c)** [10 points] Let $q \ge 0$ and $q \not\equiv 0$. Can $t_c(x)$ be chosen independently of $x \in \mathbb{R}^3$? Explain.

**[Total for Question 4: 30 points]**

**解答**：

**核心思路**：本题展示三维强惠更斯原理如何让时间无关源项驱动的波动方程在有限时间后局部“稳态化”为泊松方程的解。

- （a）由 Duhamel 原理与三维基尔霍夫公式写出三维推迟势（工具 4；因源项 $f(t, y) = q(y)$ 与时间无关，推迟时间自动消失）；对 $|x| > R$，由反三角不等式，只要波球半径 $t \le |x| - R$，波球 $B_t(x)$ 就完全碰不到源区 $B_R(0)$，解恒为零；
- （b）反之，只要 $t \ge |x_0| + R$，波球 $B_t(x_0)$ 就完整吞下整个源区 $B_R(0)$，之后积分不再随 $t$ 变化而稳定为常值 $c(x_0) = \frac{1}{4\pi}\int_{\mathbb{R}^3}\frac{q(y)}{|x_0 - y|}\,dy$。证明 $-\Delta c = q$ 甚至不需要额外引用第四章基本解定理：只需在 $x_0$ 的一个小邻域 $B_1(x_0)$ 上取充分大的 $T$，使 $u(t, x) \equiv c(x)$ 在开区域 $(T, \infty) \times B_1(x_0)$ 上与时间无关，直接代入波动方程 $u_{tt} - \Delta u = q$ 立得 $u_{tt} = 0$，即 $-\Delta c = q$！（同时也恰好认出 $c = \Phi * q$ 正是三维泊松方程的基本解卷积解。）
- （c）若 $q \ge 0$ 且 $q \not\equiv 0$，则稳态解 $c(x) > 0$ 处处严格为正；但对任意固定的有限时间 $T > 0$，有限传播速度保证在 $|x| > T + R$ 处必有 $u(T, x) = 0 \ne c(x)$，因此 $t_c(x)$ 绝不可能取成与 $x$ 无关的常数。

**(a)** 对零初值非齐次三维波动方程 $u_{tt} - \Delta u = f(t, x)$，由 Duhamel 原理与基尔霍夫公式给出的三维推迟势（工具 4）为 $u(t, x) = \frac{1}{4\pi}\int_{B_t(x)} \frac{f(t - |x - y|, y)}{|x - y|}\,dy$。将与时间无关的源项 $f(t, y) = q(y)$ 代入，得
$$\boxed{u(t, x) = \frac{1}{4\pi}\int_{B_t(x)} \frac{q(y)}{|x - y|}\,dy, \qquad t > 0,\ x \in \mathbb{R}^3.}$$
（由于 $q \in C_c^\infty(\mathbb{R}^3)$ 且三维核 $|x - y|^{-1}$ 在 $y = x$ 处局部可积，该积分良定义且 $u \in C^\infty((0, \infty) \times \mathbb{R}^3)$。）

现设 $|x| > R$。考察任意满足 $0 \le t \le |x| - R$ 的时刻 $t$：对球内任意点 $y \in B_t(x)$（即 $|y - x| < t$），由反三角不等式有
$$|y| \ge |x| - |y - x| > |x| - t \ge R.$$
因此 $B_t(x) \cap B_R(0) = \varnothing$，由 $\operatorname{supp} q \subset B_R(0)$ 知 $q(y) = 0$ 于 $B_t(x)$，从而 $u(t, x) = 0$。故由支集假设保证 $u(t, x) = 0$ 的时间区间为
$$\boxed{t \in \bigl[0, |x| - R\bigr]}$$
（物理上，点 $x$ 到源区 $B_R(0)$ 的最近距离为 $|x| - R$，波速为 $1$，在时刻 $|x| - R$ 之前源区发出的信号尚未抵达 $x$）。

**(b)** 固定任意点 $x_0 \in \mathbb{R}^3$，令
$$t_c(x_0) := |x_0| + R < \infty.$$
对一切 $t \ge t_c(x_0)$，以及一切 $y \in B_R(0)$，由三角不等式有
$$|y - x_0| \le |y| + |x_0| < R + |x_0| = t_c(x_0) \le t,$$
故 $B_R(0) \subset B_t(x_0)$。结合 $\operatorname{supp} q \subset B_R(0)$，积分区域收缩为与 $t$ 无关的 $B_R(0)$（等价于全空间 $\mathbb{R}^3$）：
$$u(t, x_0) = \frac{1}{4\pi}\int_{B_R(0)} \frac{q(y)}{|x_0 - y|}\,dy = \frac{1}{4\pi}\int_{\mathbb{R}^3} \frac{q(y)}{|x_0 - y|}\,dy =: c(x_0), \qquad \forall t \ge t_c(x_0).$$

**证明 $-\Delta c = q$**：固定任意点 $x_0 \in \mathbb{R}^3$，取 $T := |x_0| + 1 + R$。对时空开邻域 $(T, \infty) \times B_1(x_0)$ 中的任意一点 $(t, x)$，均有
$$t > |x_0| + 1 + R > |x| + R = t_c(x),$$
因此在这个整个开邻域上恒有 $u(t, x) = c(x)$（完全不依赖时间 $t$）。因为 $u$ 是 $u_{tt} - \Delta u = q$ 的经典解，对 $(t, x) \in (T, \infty) \times B_1(x_0)$ 立即有 $c \in C^2(B_1(x_0))$ 且 $u_{tt}(t, x) = \partial_{tt} c(x) = 0$，代入方程得
$$-\Delta c(x_0) = u_{tt}(t, x_0) - \Delta u(t, x_0) = q(x_0).$$
由 $x_0 \in \mathbb{R}^3$ 任意，即证 $\boxed{-\Delta c = q \text{ 于 }\mathbb{R}^3}$。

*(注：观察 $c(x) = \int_{\mathbb{R}^3} \frac{1}{4\pi|x - y|}q(y)\,dy = (\Phi * q)(x)$，其中 $\Phi(z) = \frac{1}{4\pi|z|}$ 正是第四章 §4.1 的三维拉普拉斯方程基本解，这也与全空间泊松方程的基本解卷积定理完全吻合。)*

**(c)** **不能（No）**。

*证明*：反设存在不依赖于 $x$ 的有限常数 $T > 0$，使得对一切 $x \in \mathbb{R}^3$ 与一切 $t \ge T$ 均有 $u(t, x) = c(x)$。

任取一点 $x \in \mathbb{R}^3$ 满足 $|x| > T + R$（从而 $T < |x| - R$）：
1. 一方面，因为 $T \in [0, |x| - R]$，由第（a）问立得 $u(T, x) = 0$；
2. 另一方面，由 $q$ 光滑、$q \ge 0$ 且 $q \not\equiv 0$，必存在小球 $B_\delta(y_0) \subset B_R(0)$ 使 $q$ 在其上严格为正，而核函数 $\frac{1}{4\pi|x - y|}$ 在 $B_R(0)$ 上处处严格为正，因此
   $$c(x) = \frac{1}{4\pi}\int_{B_R(0)} \frac{q(y)}{|x - y|}\,dy > 0.$$

于是 $0 = u(T, x) = c(x) > 0$，矛盾！

*直观说明*：稳态势场 $c(x)$ 在全空间 $\mathbb{R}^3$ 处处严格为正，但源区 $B_R(0)$ 发出的波以有限速度 $1$ 向外传播，在任何有限时刻 $T$ 最多只能抵达半径 $T + R$ 以内的区域，更远处的点此时仍未收到任何信号（$u(T, x) = 0$），不可能已经达到非零稳态 $c(x)$。事实上，进入稳态的最早时刻至少要随距离线性增长（$t_c(x) \ge |x| - R \to \infty$ 当 $|x| \to \infty$）。$\square$
