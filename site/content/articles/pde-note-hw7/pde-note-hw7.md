---
title: PDE HW7 解答
date: 2026-12-30
tags:
category: mathematics/analysis-topology/pde-note
order: 26
---

# PDE HW7 精讲与解答（波动方程）

阅读说明：本文不预先铺陈长篇抽象理论，而是直接从每道具体作业题出发。每题先交代背后的**一般结果**与**本题特例**，在用到高维显式公式处就地给出**考场 30 秒现推锚点**，再在分步解答中逐一说明每步在做什么、推广到一般情形（或考试改参数）时对应什么及其数学意义。

---

## 第 1 题：一维波动方程的能量守恒与大时间动能–势能均分

### 原题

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

### 一般结果、本题特例与前置工具

**一般结果**：自由线性波动方程 $u_{tt} - c^2\Delta u = 0$ 的两大核心结构定律——**全局能量守恒**（$k(t) + p(t) \equiv \text{const}$）与紧支初值下的**大时间动能–势能均分原理（Equipartition of Energy）**。在一维及所有奇数维中，紧支波包经过有限时间后，动能与势能甚至严格相等 $k(t) = p(t)$。

**本题特例**：一维 $d = 1$、波速 $c = 1$ 的紧支初值问题。不必理会题干括号里的提示，也不用死背达朗贝尔公式再硬求导——一维波算子可以直接做**因式分解**：
$$\partial_{tt} - \partial_{xx} = (\partial_t - \partial_x)(\partial_t + \partial_x) = (\partial_t + \partial_x)(\partial_t - \partial_x).$$

**就地封装前置（一阶输运口诀）**：$(\partial_t - \partial_x)w = 0$ 表示沿特征线 $x + t = \text{const}$ 有 $\frac{d}{dt}w(t, c - t) = w_t - w_x = 0$，故 $w$ 沿 $x + t = \text{const}$ 为常数；对称地，$(\partial_t + \partial_x)w = 0$ 表示 $w$ 沿 $x - t = \text{const}$ 为常数（**算子中 $t, x$ 符号与特征线 $x \pm t$ 符号相反**）。

### 分步解答（附每步意义与推广）

**预备步：因式分解把二阶波方程拆成两条沿特征线守恒的一阶不变量。**

由 $(\partial_t - \partial_x)(u_t + u_x) = u_{tt} - u_{xx} = 0$ 知 $u_t + u_x$ 沿直线 $x + t = \text{const}$ 为常数；对称地，由 $(\partial_t + \partial_x)(u_t - u_x) = 0$ 知 $u_t - u_x$ 沿直线 $x - t = \text{const}$ 为常数。溯回到 $t = 0$ 立得两问共用的两条核心等式：
$$(u_t + u_x)(t, x) = h(x + t) + g'(x + t), \qquad (u_t - u_x)(t, x) = h(x - t) - g'(x - t).$$

*(意义与推广：这两项正是一维双曲系统的左行与右行 **Riemann 不变量**。若考试把波速改为 $u_{tt} - c^2 u_{xx} = 0$，分解为 $(\partial_t \mp c\partial_x)(u_t \pm c u_x) = 0$，立刻得 $(u_t \pm c u_x)(t, x) = h(x \pm ct) \pm c g'(x \pm ct)$，下面（a）（b）两步完全照搬！)*

**（a）用极化恒等式配平移不变性证能量守恒。**

利用代数恒等式 $u_t^2 + u_x^2 = \frac{1}{2}\bigl[(u_t + u_x)^2 + (u_t - u_x)^2\bigr]$，把两个平方在全直线 $\mathbb{R}$ 上积分并分别作平移换元 $y = x + t$ 与 $y = x - t$：
$$\begin{aligned}
k(t) + p(t)
&= \frac{1}{4}\int_{-\infty}^\infty \bigl(h(x + t) + g'(x + t)\bigr)^2\,dx + \frac{1}{4}\int_{-\infty}^\infty \bigl(h(x - t) - g'(x - t)\bigr)^2\,dx \\
&= \frac{1}{4}\int_{-\infty}^\infty \Bigl[\bigl(h(y) + g'(y)\bigr)^2 + \bigl(h(y) - g'(y)\bigr)^2\Bigr]\,dy \\
&= \frac{1}{2}\int_{-\infty}^\infty \bigl(h(y)^2 + g'(y)^2\bigr)\,dy = k(0) + p(0).
\end{aligned}$$
右端与 $t$ 无关，故 $k(t) + p(t)$ 对一切 $t \ge 0$ 为常数。$\square$

*(意义与推广：一维特征分解直接把总能量拆成“左行波能量 $+$ 右行波能量”，两者各自平移保持不变。推广到高维 $d \ge 2$ 时无法因式分解，通用做法是把方程 $u_{tt} - \Delta u = 0$ 两边乘以 $u_t$ 在全空间分部积分（有限传播速度保证无穷远无边界项），直接得 $\frac{d}{dt}\frac{1}{2}\int (|u_t|^2 + |\nabla u|^2)\,dx = 0$。)*

**（b）用平方差分解配紧支集左右波分离证有限时间均分。**

因 $g, h$ 具紧支集，存在 $R > 0$ 使 $\operatorname{supp} g \cup \operatorname{supp} h \subset [-R, R]$。取任意 $t > R$，对每个 $x \in \mathbb{R}$ 分两种情形：

- 若 $x \ge 0$，则 $x + t \ge t > R$ 落在 $[-R, R]$ 外，故 $h(x + t) = g'(x + t) = 0 \implies (u_t + u_x)(t, x) = 0$；
- 若 $x < 0$，则 $x - t < -t < -R$ 落在 $[-R, R]$ 外，故 $h(x - t) = g'(x - t) = 0 \implies (u_t - u_x)(t, x) = 0$。

因此对一切 $x \in \mathbb{R}$ 逐点成立 $u_t(t, x)^2 - u_x(t, x)^2 = (u_t + u_x)(u_t - u_x) = 0$。在 $\mathbb{R}$ 上积分即得 $k(t) - p(t) = 0$，即对一切 $t > R$ 均有 $p(t) = k(t)$。$\square$

*(意义与推广：几何含义极为直观——单支纯行波 $F(x + t)$ 或 $G(x - t)$ 本身就逐点满足 $|u_t| = |u_x|$（动能密度等于势能密度）；总动势能差 $k(t) - p(t)$ 全部来自左右两支波重叠时的交叉项。经过时间 $t > R$（波速为 $c$ 时为 $t > R/c$），左行波完全移入 $(-\infty, 0)$、右行波完全移入 $(0, \infty)$，两支波彻底分离不再重叠，于是动能与势能严格相等！)*

---

## 第 2 题：三维球对称波动方程的通解

### 原题

2. [20 points] Show that all spherically symmetric solutions $u(t, x) = u(t, |x|)$ of the 3d wave equation on the whole space
   $$u_{tt}(t, x) = \Delta u(t, x), \qquad t > 0,\ x \in \mathbb{R}^3,$$
   can be written as
   $$u(t, x) = \frac{F(|x| - t) + G(|x| + t)}{|x|}, \qquad x \ne 0,$$
   where $u(t, 0)$ is understood as the continuous extension.
   *Hint:* if $\varphi(x) = \varphi(|x|)$, then $\Delta\varphi(|x|) = \varphi''(r) + \frac{2}{r}\varphi'(r)$, where $r = |x| > 0$.

**[Total for Question 2: 20 points]**

### 一般结果与本题特例

**一般结果**：**高维径向波动方程向一维的约化（以及三维 $d = 3$ 独有的无余项降维奇迹）**。在一般 $d$ 维空间，径向函数 $v(t, r)$ 满足 $v_{tt} = v_{rr} + \frac{d - 1}{r}v_r$；做标准变换 $w := r^{(d - 1)/2}v$ 消去一阶项 $v_r$ 后，方程变为 $w_{tt} - w_{rr} + \frac{(d - 1)(d - 3)}{4r^2}w = 0$。多余的势项仅在 $d = 1$ 与 $d = 3$ 时精确消失！因此三维球面波具有极其干净的“振幅按 $\frac{1}{r}$ 衰减的向外/向内行波”结构——这也是下一题三维基尔霍夫公式与三维强惠更斯原理的代数根源。

**本题特例**：三维全空间 $\mathbb{R}^3$ 上任意 $C^2$ 球对称解的通解表达。

### 分步解答（附每步意义与推广）

设 $u \in C^2((0, \infty) \times \mathbb{R}^3)$ 是三维球对称解。令 $v(t, r) := u(t, r e_1)$（其中 $e_1 = (1, 0, 0)$），则 $v \in C^2((0, \infty) \times \mathbb{R})$ 关于 $r$ 偶对称，且 $u(t, x) = v(t, |x|)$。

**第一步：乘以 $r$ 消去径向一阶项，化为半直线 $r > 0,\ t > 0$ 上的带零边值一维波动方程。**

对 $r = |x| > 0$，由 $\partial_{x_i} r = \frac{x_i}{r}$（$i = 1, 2, 3$）及链式法则得
$$\partial_{x_i} u = v_r\frac{x_i}{r}, \qquad \partial_{x_i}^2 u = v_{rr}\frac{x_i^2}{r^2} + v_r\left(\frac{1}{r} - \frac{x_i^2}{r^3}\right).$$
对 $i = 1, 2, 3$ 求和，利用 $x_1^2 + x_2^2 + x_3^2 = r^2$ 得
$$\Delta u(t, x) = v_{rr}(t, r) + \frac{2}{r}v_r(t, r) = \frac{1}{r}\partial_{rr}\bigl(r v(t, r)\bigr).$$
记 $w(t, r) := r v(t, r)$，代入 $u_{tt} = \Delta u$ 并乘以 $r$，得
$$w_{tt}(t, r) - w_{rr}(t, r) = 0 \quad (t > 0,\ r > 0), \qquad w(t, 0) = 0 \quad (t > 0).$$

*(意义与推广：必须特别注意这里的定义域是**半直线 $r > 0,\ t > 0$，而不是全空间 $\mathbb{R}$**！正因如此，不能直接套用全直线通解，必须经过下一步的奇延拓。)*

**第二步：利用 $v$ 的偶对称性将 $w$ 奇延拓到全直线 $(0, \infty) \times \mathbb{R}$。**

对全体 $(t, r) \in (0, \infty) \times \mathbb{R}$ 定义 $\widetilde{w}(t, r) := r v(t, r)$。因 $v \in C^2((0, \infty) \times \mathbb{R})$ 关于 $r$ 偶对称，$\widetilde{w} \in C^2((0, \infty) \times \mathbb{R})$ 正是 $w$ 关于 $r = 0$ 的**奇延拓**（$r < 0$ 时 $\widetilde{w}(t, r) = -w(t, -r)$）。当 $r < 0$ 时两阶求导符号相抵仍满足 $\widetilde{w}_{tt} = \widetilde{w}_{rr}$，由 $C^2$ 连续性在 $r = 0$ 处同样成立，故 $\widetilde{w}$ 在整个 $(0, \infty) \times \mathbb{R}$ 上满足一维波动方程。

*(意义与推广：把半空间零 Dirichlet 边值问题转化为全空间问题，**奇延拓（反射法）**是跨椭圆与双曲方程的通用动作——下一题推导三维基尔霍夫公式用的正是同一招。)*

**第三步：对全直线方程保持 $\partial_t \pm \partial_r$ 对称因式分解，解出通解并除以 $r$。**

由 $(\partial_t - \partial_r)(\widetilde{w}_t + \widetilde{w}_r) = 0$ 与 $(\partial_t + \partial_r)(\widetilde{w}_t - \widetilde{w}_r) = 0$，存在 $C^1$ 函数 $a, b$ 使
$$\widetilde{w}_t + \widetilde{w}_r = a(r + t), \qquad \widetilde{w}_t - \widetilde{w}_r = b(r - t).$$
两式相加减解出两个一阶偏导数：
$$\widetilde{w}_t = \frac{1}{2}\bigl[a(r + t) + b(r - t)\bigr], \qquad \widetilde{w}_r = \frac{1}{2}\bigl[a(r + t) - b(r - t)\bigr].$$
取原函数 $G' = \frac{1}{2}a$、$F' = -\frac{1}{2}b$，立知 $\widetilde{w}(t, r) - F(r - t) - G(r + t)$ 的两个偏导恒为零，在连通区域 $(0, \infty) \times \mathbb{R}$ 上为常数（并入 $F$），即
$$\widetilde{w}(t, r) = F(r - t) + G(r + t), \qquad \forall t > 0,\ r \in \mathbb{R}.$$
限制回 $r = |x| > 0$ 并除以 $|x|$，即得
$$u(t, x) = \frac{F(|x| - t) + G(|x| + t)}{|x|}, \qquad x \ne 0.$$
*(附注：由 $\widetilde{w}(t, 0) = 0$ 得 $F(-t) + G(t) = 0$，故原点处确有连续延拓 $u(t, 0) = \lim_{r\to 0^+}\frac{F(r - t) + G(r + t)}{r} = F'(-t) + G'(t)$。)* $\square$

---

## 第 3 题：二、三维惠更斯原理与二维波的长时间衰减

### 原题

3. Let $u_{tt} = \Delta u$ on $\mathbb{R}^2$ with $u(0, x) = 0$ and $u_t(0, x) = h(x)$ where $h$ is smooth and supported in $B_R(0)$. Let $x_0 \in \mathbb{R}^2$ be a fixed point.

   **(a)** [10 points] Show that if $h \ge 0$ and $h \not\equiv 0$, then $u(t, x_0) > 0$ for every $t > |x_0| + R$. For the analogous initial value problem in $\mathbb{R}^3$, with $x_0 \in \mathbb{R}^3$, show that $u(t, x_0) = 0$ for $t > |x_0| + R$. Explain these results physically.

   **(b)** [10 points] Determine $\displaystyle\lim_{t\to\infty} t\,u(t, x_0)$.

   **(c)** [10 points] Show that if $\displaystyle\int_{\mathbb{R}^2} h = 0$, then $u(t, x_0) = O(t^{-3})$.

**[Total for Question 3: 30 points]**

### 一般结果、本题特例与 30 秒考场现推锚点

**一般结果**：高维波动方程的**显式表示公式（三维基尔霍夫公式、二维泊松公式）**及其揭示的**奇/偶维波传播本质差异**——三维满足**强惠更斯原理**（解仅依赖球面 $\partial B_t(x)$，有限时间后彻底静止），二维存在**余波拖尾**（解依赖实心圆盘 $B_t(x)$），大时间一般按 $t^{-1}$ 衰减；但若初速度总冲量（零阶矩）$\int h = 0$，领先项抵消、衰减加快两阶到 $O(t^{-3})$。

**本题特例**：初始位移 $g \equiv 0$、紧支初速度 $u_t(0, x) = h(x)$（$\operatorname{supp} h \subset B_R(0)$）的二、三维自由波对比与二维渐近展开。

**考场 30 秒现推锚点（防止背错公式系数的核心记忆链）**：

**1. 三维基尔霍夫公式现推链（核心锚点：球面平均 $\to$ 半直线 $r > 0,\ t > 0$ 奇延拓 $\to u = \widetilde{G}'(t) + \widetilde{H}(t)$）**：

固定观察点 $x \in \mathbb{R}^d$，定义球面平均 $U(x; t, r) := \frac{1}{|\partial B_r(x)|}\int_{\partial B_r(x)} u(t, y)\,dS(y)$（$G(x; r), H(x; r)$ 同理）。由 $U_r = \frac{1}{|\partial B_r|}\int_{\partial B_r}\nabla u\cdot\nu\,dS$ 知 $|\partial B_r|\,U_r = \int_{B_r}\Delta u\,dy$（**球面总通量 $=$ 球内总散度**）；两边对 $r$ 求导并代入 $\Delta u = u_{tt}$，得 $\frac{d}{dr}(|\partial B_r|\,U_r) = |\partial B_r|\,U_{tt}$，除以 $|\partial B_r| \propto r^{d-1}$ 立得欧拉–泊松–达布方程 $U_{tt} = U_{rr} + \frac{d - 1}{r}U_r$。

在 $d = 3$ 中，同第 2 题乘以 $r$ 令 $\widetilde{U}(t, r) := r U(x; t, r)$（$\widetilde{G} = rG,\ \widetilde{H} = rH$），化为**半直线 $r > 0,\ t > 0$（注意不是全空间！）**上带零边值 $\widetilde{U}(t, 0) = 0$ 的一维波动方程 $\widetilde{U}_{tt} = \widetilde{U}_{rr}$。将 $\widetilde{G}, \widetilde{H}$ 关于 $r = 0$ 作**奇延拓**并套达朗贝尔公式，对 $0 < r < t$ 利用 $\widetilde{G}(r - t) = -\widetilde{G}(t - r)$ 及奇函数 $\widetilde{H}$ 在 $[r - t, t - r]$ 上积分为 $0$，得
$$\widetilde{U}(t, r) = \frac{1}{2}\bigl[\widetilde{G}(t + r) - \widetilde{G}(t - r)\bigr] + \frac{1}{2}\int_{t - r}^{t + r} \widetilde{H}(s)\,ds.$$
除以 $r$ 令 $r \to 0^+$，立刻读出最好记的核心锚点公式：
$$u(t, x) = \lim_{r\to 0^+}\frac{\widetilde{U}(t, r)}{r} = \widetilde{G}'(t) + \widetilde{H}(t) = \bigl(t G(x; t)\bigr)' + t H(x; t).$$
本题 $g \equiv 0$ 只剩 $t H(x; t)$；因三维球面积 $|\partial B_t(x)| = 4\pi t^2$，约掉一个 $t$ 立得：
$$u(t, x) = \frac{1}{4\pi t}\int_{\partial B_t(x)} h(y)\,dS(y) \qquad (d = 3,\ g \equiv 0).$$

**2. 二维泊松公式现推链（降维法核心锚点：球面投影成实心圆盘 + 因子 $2$ + $d\overline{S} = \frac{1}{\cos\theta}\,dy$）**：

把二维解看作与第三坐标 $x_3$ 无关的三维解 $\overline{u}(t, x_1, x_2, x_3) = u(t, x_1, x_2)$，对 $\overline{x} = (x_1, x_2, 0)$ 套三维公式，再把三维空心球面 $\partial\overline{B}_t(\overline{x})$ 垂直投影到平面 $y_3 = 0$ 上：

- **空心球面变成实心圆盘**：球面 $|\overline{y} - \overline{x}| = t$ 的水平投影覆盖整个实心圆盘 $B_t(x) = \{y \in \mathbb{R}^2 : |y - x| \le t\}$（直接揭示了二维为何有余波尾巴）；
- **上下两半球因子 $2$**：圆盘内每点对应 $y_3 = \pm\sqrt{t^2 - |y - x|^2}$ 两点，被积函数 $h(y)$ 与 $y_3$ 无关，积分乘以 $2$；
- **面积微元换算 $\frac{1}{\cos\theta}$**：由水平投影 $dy = d\overline{S}\cdot\cos\theta$ 及 $\cos\theta = \frac{|y_3|}{t} = \frac{\sqrt{t^2 - |y - x|^2}}{t}$，得 $d\overline{S} = \frac{1}{\cos\theta}\,dy = \frac{t}{\sqrt{t^2 - |y - x|^2}}\,dy$。

代入三维公式约去 $t$，立得：
$$\begin{aligned}
u(t, x) &= \frac{1}{4\pi t}\cdot 2\int_{B_t(x)} h(y)\,\frac{t}{\sqrt{t^2 - |y - x|^2}}\,dy \\
&= \frac{1}{2\pi}\int_{B_t(x)} \frac{h(y)}{\sqrt{t^2 - |y - x|^2}}\,dy \qquad (d = 2,\ g \equiv 0).
\end{aligned}$$
*(考场 3 秒验算：取 $h \equiv 1$，精确解必为 $u = t$；三维得 $\frac{1}{4\pi t}\cdot 4\pi t^2 = t$，二维极坐标得 $\frac{1}{2\pi}\int_0^t \frac{2\pi r\,dr}{\sqrt{t^2 - r^2}} = t$，系数即刻锁死无误！)*

### 分步解答（附每步意义与推广）

**预备步：确定波前完全越过源区的几何分离时刻 $t > M := |x_0| + R$。**

当 $t > M = |x_0| + R$ 时：对一切 $y \in B_R(0)$，三角不等式给出 $|y - x_0| \le |y| + |x_0| < R + |x_0| = M < t$，故 $B_R(0) \subset B_t(x_0)$；同时对一切 $y \in \partial B_t(x_0)$，反三角不等式给出 $|y| \ge |y - x_0| - |x_0| = t - |x_0| > R$，故 $\partial B_t(x_0) \cap B_R(0) = \varnothing$。

*(意义与推广：这正是以波速 $1$ 传播的主波彻底穿过 $x_0$ 的几何时刻——源球完全落入依赖圆盘内部，同时与依赖球面完全脱离。若波速为 $c$，该时刻推广为 $t > (|x_0| + R)/c$。)*

**（a）对照实心圆盘积分与空心球面积分，并给出物理解释。**

设 $t > M = |x_0| + R$。

在二维中，因 $\operatorname{supp} h \subset B_R(0) \subset B_t(x_0)$，二维泊松公式的积分域固定为 $B_R(0)$：
$$u(t, x_0) = \frac{1}{2\pi}\int_{B_R(0)} \frac{h(y)}{\sqrt{t^2 - |y - x_0|^2}}\,dy.$$
在 $B_R(0)$ 上核函数 $\frac{1}{\sqrt{t^2 - |y - x_0|^2}} \ge \frac{1}{t} > 0$；又 $h \ge 0$ 连续且 $h \not\equiv 0$，必有 $\int_{B_R(0)} h(y)\,dy > 0$，从而
$$u(t, x_0) \ge \frac{1}{2\pi t}\int_{B_R(0)} h(y)\,dy > 0.$$

在三维中，因 $\partial B_t(x_0) \cap B_R(0) = \varnothing$，$h$ 在球面 $\partial B_t(x_0)$ 上恒为零，三维基尔霍夫公式直接给出
$$u(t, x_0) = \frac{1}{4\pi t}\int_{\partial B_t(x_0)} h(y)\,dS(y) = 0.$$

物理解释：波速为 $1$，源区 $B_R(0)$ 距 $x_0$ 最远为 $|x_0| + R$，在 $t = |x_0| + R$ 时最远端扰动刚好越过 $x_0$。三维满足**强惠更斯原理**：信号仅在球面 $|y - x_0| = t$ 上传播，波有清晰波前与波尾，经过后立刻归零（如同声波在三维空间传播清晰无拖尾）；二维中强惠更斯原理失效：由降维法可见二维点源等价于三维一根无限长柱状波源，不同高度发出的信号陆续抵达 $x_0$，导致波前经过后仍留下持续衰减的余波尾巴（如同水面涟漪）。

**（b）提取主导因子 $\frac{1}{t}$，用一致收敛交换极限与积分。**

当 $t \ge 2M$ 时，由 $B_R(0) \subset B_t(x_0)$ 将二维公式两边乘以 $t$：
$$t\,u(t, x_0) = \frac{1}{2\pi}\int_{B_R(0)} \frac{h(y)}{\sqrt{1 - \frac{|y - x_0|^2}{t^2}}}\,dy.$$
在有界集 $B_R(0)$ 上恒有 $0 \le \frac{|y - x_0|^2}{t^2} \le \frac{M^2}{t^2} \le \frac{1}{4}$，故当 $t \to \infty$ 时 $\frac{1}{\sqrt{1 - |y - x_0|^2/t^2}} \to 1$ 在 $B_R(0)$ 上一致收敛。交换极限与积分立得
$$\lim_{t\to\infty} t\,u(t, x_0) = \frac{1}{2\pi}\int_{B_R(0)} h(y)\,dy = \frac{1}{2\pi}\int_{\mathbb{R}^2} h(y)\,dy.$$

*(意义与推广：这是积分核大时间渐近分析的标准动作——把时间标度 $t^{-1}$ 提出后，当 $t \gg M$ 时有限源区退化为质点，二维波在远处渐近表现为 $\frac{1}{2\pi t}\int h$。)*

**（c）减去零阶矩领先项，用有理化额外榨出 $O(t^{-2})$ 衰减。**

设 $\int_{\mathbb{R}^2} h(y)\,dy = 0$。对 $t \ge 2M$，从（b）的表达式中减去零项 $\frac{1}{2\pi t}\int_{B_R(0)} h(y)\,dy$：
$$u(t, x_0) = \frac{1}{2\pi t}\int_{B_R(0)} \left(\frac{1}{\sqrt{1 - \frac{|y - x_0|^2}{t^2}}} - 1\right)h(y)\,dy.$$
对 $0 \le s \le \frac{1}{4}$ 作分子有理化估计：
$$0 \le \frac{1}{\sqrt{1 - s}} - 1 = \frac{s}{\sqrt{1 - s}\bigl(1 + \sqrt{1 - s}\bigr)} \le s$$
（因 $\sqrt{1 - s} \ge \frac{\sqrt{3}}{2}$，分母 $\ge \frac{\sqrt{3}}{2}(1 + \frac{\sqrt{3}}{2}) > 1$）。取 $s = \frac{|y - x_0|^2}{t^2} \le \frac{M^2}{t^2} \le \frac{1}{4}$ 代入即得
$$|u(t, x_0)| \le \frac{1}{2\pi t}\int_{B_R(0)} \frac{|y - x_0|^2}{t^2}|h(y)|\,dy \le \frac{M^2\|h\|_{L^1(\mathbb{R}^2)}}{2\pi}\,t^{-3} \qquad (\forall t \ge 2M),$$
即证 $u(t, x_0) = O(t^{-3})$。$\square$

*(意义与推广：这体现了 PDE 渐近分析中的**矩消失提阶衰减原理**——零阶矩 $\int h = 0$ 消掉了 $O(t^{-1})$ 领先项；又因为核 $(1 - |y - x_0|^2/t^2)^{-1/2} = 1 + \frac{|y - x_0|^2}{2t^2} + \cdots$ 只含 $t^{-1}$ 的偶次幂，没有 $t^{-2}$ 项，所以衰减速率一口气跳升两阶到 $O(t^{-3})$！考试若进一步加条件 $\int |y - x_0|^2 h(y)\,dy = 0$，再减去下一项即可同理榨出 $O(t^{-5})$。)*

---

## 第 4 题：三维非齐次波动方程（推迟势）与有限时间稳态化

### 原题

4. Let $u_{tt} - \Delta u = q(x)$ on $\mathbb{R}^3$ with $u(0, x) = u_t(0, x) = 0$. Let $q$ be smooth and supported in $B_R(0)$.

   **(a)** [10 points] Give the expression for $u(t, x)$. For $|x| > R$, give an interval, guaranteed by the support assumption on $q$, on which $u(t, x) = 0$.

   **(b)** [10 points] Fix $x_0$. Show that $u(t, x_0) = c(x_0)$ for all $t \ge t_c(x_0)$, for some finite $t_c(x_0)$. Show that $c$ satisfies $-\Delta c = q$.

   **(c)** [10 points] Let $q \ge 0$ and $q \not\equiv 0$. Can $t_c(x)$ be chosen independently of $x \in \mathbb{R}^3$? Explain.

**[Total for Question 4: 30 points]**

### 一般结果、本题特例与 3 行推迟势推导

**一般结果**：非齐次波动方程的 **Duhamel 原理（三维推迟势公式）**，以及三维强惠更斯原理与有限传播速度共同作用下的两大定性现象——静态紧支源在任意**固定点**处经有限时间精确到达椭圆稳态 $-\Delta c = q$，但全局上绝不存在与空间位置无关的统一稳态时刻。

**本题特例**：三维全空间零初值、紧支静态源 $u_{tt} - \Delta u = q(x)$（$\operatorname{supp} q \subset B_R(0)$）。

**就地封装前置（3 行从第 3 题三维公式现推三维推迟势）**：

对零初值非齐次波动方程 $u_{tt} - \Delta u = f(t, x)$，由 **Duhamel 原理**，持续外力等于把每个过去时刻 $s \in [0, t]$ 注入的初速度冲量 $f(s, \cdot)\,ds$ 按齐次波动方程自由演化时长 $r = t - s$ 后叠加：$u(t, x) = \int_0^t v(t, x; s)\,ds$。代入第 3 题的三维 $g \equiv 0$ 公式并换元 $r = t - s$，把同心球壳积分叠成实心球 $B_t(x)$ 的体积分：
$$\begin{aligned}
u(t, x) &= \int_0^t \frac{1}{4\pi(t - s)}\int_{\partial B_{t-s}(x)} f(s, y)\,dS(y)\,ds \\
&= \frac{1}{4\pi}\int_0^t \int_{\partial B_r(x)} \frac{f(t - r, y)}{r}\,dS(y)\,dr = \frac{1}{4\pi}\int_{B_t(x)} \frac{f(t - |x - y|, y)}{|x - y|}\,dy.
\end{aligned}$$
*(物理意义：空间点 $y$ 距 $x$ 为 $|x - y|$，该处发出的信号需耗时 $|x - y|$ 才传到 $x$，故 $x$ 在时刻 $t$ 看到的正是源在推迟时刻 $t - |x - y|$ 的强度。)*

### 分步解答（附每步意义与推广）

**（a）代入静态源 $f(t, y) = q(y)$，并用反三角不等式锁定波前未抵达区间。**

将 $f(t, y) = q(y)$ 代入三维推迟势公式（推迟时间因源与时间无关而消失），得
$$u(t, x) = \frac{1}{4\pi}\int_{B_t(x)} \frac{q(y)}{|x - y|}\,dy \qquad (t > 0,\ x \in \mathbb{R}^3).$$

设 $|x| > R$。对任意 $t \in [0, |x| - R]$ 与任意 $y \in B_t(x)$（$|y - x| < t$），由反三角不等式有
$$|y| \ge |x| - |y - x| > |x| - t \ge R,$$
故 $B_t(x) \cap B_R(0) = \varnothing$。由 $\operatorname{supp} q \subset B_R(0)$ 知 $q \equiv 0$ 于 $B_t(x)$，从而 $u(t, x) = 0$。所求时间区间为 $t \in [0, |x| - R]$。

*(意义与推广：这正是**有限传播速度（波速 $\le 1$）**的直接定量表达——源区距 $x$ 的最短距离为 $|x| - R$，此前波前尚未抵达 $x$。)*

**（b）确定稳态时刻 $t_c(x_0) = |x_0| + R$，用开邻域常值直接回代验证 $-\Delta c = q$。**

固定 $x_0 \in \mathbb{R}^3$，令 $t_c(x_0) := |x_0| + R < \infty$。对一切 $t \ge t_c(x_0)$ 与一切 $y \in B_R(0)$，三角不等式给出 $|y - x_0| \le |y| + |x_0| < R + |x_0| \le t$，故 $B_R(0) \subset B_t(x_0)$。积分区域固定为 $B_R(0)$，得到与 $t$ 无关的函数：
$$u(t, x_0) = \frac{1}{4\pi}\int_{B_R(0)} \frac{q(y)}{|x_0 - y|}\,dy = \frac{1}{4\pi}\int_{\mathbb{R}^3} \frac{q(y)}{|x_0 - y|}\,dy =: c(x_0), \qquad \forall t \ge t_c(x_0).$$

接下来证明 $-\Delta c = q$（无需直接对奇异牛顿势挖球求导！）：固定任意 $x_0 \in \mathbb{R}^3$，取开邻域 $B_1(x_0)$ 上统一的充分大时刻 $T := |x_0| + 1 + R$。对时空开集 $(T, \infty) \times B_1(x_0)$ 中的任意点 $(t, x)$，均有 $t > |x_0| + 1 + R > |x| + R = t_c(x)$，故在该整个开集上恒有 $u(t, x) = c(x)$。因 $u$ 是 $u_{tt} - \Delta u = q$ 的经典解，在此开集内有 $u_{tt} = \partial_{tt} c(x) = 0$，直接代入方程即得 $-\Delta c(x_0) = q(x_0)$。由 $x_0$ 任意即证 $-\Delta c = q$ 于 $\mathbb{R}^3$。

*(意义与推广：这里揭示了一条跨越椭圆与双曲 PDE 的深刻联系——演化方程 $u_{tt} - \Delta u = q$ 的静态极限解自动满足对应的椭圆平衡方程 $-\Delta c = q$（牛顿势 $\Phi * q$）。一般维数或抛物方程通常只是 $t \to \infty$ 渐近收敛到稳态，而三维波动方程借强惠更斯原理在每个局部区域内**有限时间精确达到稳态**！注意验证 $-\Delta c = q$ 时必须取 $x_0$ 的空间小邻域 $B_1(x_0)$ 上一致的 $T$，不能只在单点 $x_0$ 处用 $t \ge t_c(x_0)$，因为空间拉普拉斯 $\Delta c(x_0)$ 需要邻域上的等式。)*

**（c）用远点反证法说明不存在与 $x$ 无关的全局稳态时刻。**

**不能（No）**。反设存在与 $x$ 无关的常数 $T > 0$，使对一切 $x \in \mathbb{R}^3$ 与 $t \ge T$ 均有 $u(t, x) = c(x)$。任取充分远的点 $x \in \mathbb{R}^3$ 使 $|x| > T + R$：

- 一方面，因 $T < |x| - R$，由（a）立得 $u(T, x) = 0$；
- 另一方面，因 $q \ge 0$ 连续且 $q \not\equiv 0$，而被积核 $\frac{1}{4\pi|x - y|} > 0$ 在 $B_R(0)$ 上严格为正，故 $c(x) = \frac{1}{4\pi}\int_{B_R(0)} \frac{q(y)}{|x - y|}\,dy > 0$。

于是 $0 = u(T, x) = c(x) > 0$，矛盾。$\square$

*(意义与推广：局部有限时间稳态化与全局无一致稳态时刻并不矛盾——波速有限为 $1$，无论时刻 $T$ 多大，波前最远只能传到 $|x| = T + R$，更远处必然还保持静止 $u = 0$，不可能已经建立起处处为正的静势场 $c(x)$。)*
