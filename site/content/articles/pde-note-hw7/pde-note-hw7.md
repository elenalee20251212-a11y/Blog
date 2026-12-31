---
title: PDE HW7 解答
date: 2026-12-30
tags:
category: mathematics/analysis-topology/pde-note
order: 26
---

# PDE HW7 精讲与解答（波动方程）

**定位与预设基础**：本文完全独立，假设读者熟悉多元微积分（链式法则、散度定理、分部积分、球坐标与含参积分求导），**不预设读过第五章讲义**。波动方程的显式公式容易记错系数（比如 $\frac{1}{4\pi t}$ 还是 $\frac{1}{4\pi t^2}$、$\frac{1}{2\pi}$ 还是 $\frac{1}{4\pi}$），因此下文把每套公式最核心、**考场上 30 秒就能现推出来的记忆锚点**写清楚，并直接选用最干净统一的解法（不再绕道繁琐提示）。

---

## 核心前置工具（干净黑盒 + 考场现推锚点）

全空间 $\mathbb{R}^d$ 上的波动方程初值问题为
$$\begin{cases}
u_{tt} - \Delta u = f(t, x), & t > 0,\ x \in \mathbb{R}^d, \\
u(0, x) = g(x),\quad u_t(0, x) = h(x), & x \in \mathbb{R}^d,
\end{cases}$$
其中 $\Delta = \sum_{j=1}^d \partial_{x_j}^2$ 只作用于空间变量 $x$（波速为 $1$）。

---

### 工具 1：一维波动方程的因式分解、通解与半直线奇延拓（第 1、2 题）

一维达朗贝尔算子可对称地分解为两个一阶常系数输运算子：
$$\partial_{tt} - \partial_{xx} = (\partial_t - \partial_x)(\partial_t + \partial_x) = (\partial_t + \partial_x)(\partial_t - \partial_x).$$

回忆一阶输运方程：$(\partial_t + \partial_x)w = 0$ 说明沿直线 $x - t = c$ 有 $\frac{d}{dt}w(t, c + t) = w_t + w_x = 0$，故 $w$ 沿特征线 $x - t = c$ 为常数（向右行波 $F(x - t)$）；对称地，$(\partial_t - \partial_x)w = 0$ 的解沿特征线 $x + t = c$ 为常数（向左行波 $G(x + t)$）。

由此立刻得到三条**最核心、最不易记错**的结论（设 $u \in C^2((0, \infty) \times \mathbb{R})$ 满足 $u_{tt} = u_{xx}$）：

1. **一阶导数的特征线守恒（第 1 题一步杀器）**：因为 $(\partial_t - \partial_x)(u_t + u_x) = 0$ 且 $(\partial_t + \partial_x)(u_t - u_x) = 0$，所以 $u_t + u_x$ 沿 $x + t = c$ 为常数、$u_t - u_x$ 沿 $x - t = c$ 为常数！直接溯回到 $t = 0$ 处：
   $$(u_t + u_x)(t, x) = (u_t + u_x)(0, x + t) = h(x + t) + g'(x + t),$$
   $$(u_t - u_x)(t, x) = (u_t - u_x)(0, x - t) = h(x - t) - g'(x - t).$$
   *(只需记住“算子 $(\partial_t - \partial_x)$ 杀掉 $x + t$，算子 $(\partial_t + \partial_x)$ 杀掉 $x - t$”，完全不必靠背达朗贝尔公式求导！)*

2. **全直线通解与达朗贝尔公式**：由上两式记 $u_t + u_x = a(x + t)$、$u_t - u_x = b(x - t)$，相加减得 $u_t = \frac{1}{2}[a(x + t) + b(x - t)]$ 与 $u_x = \frac{1}{2}[a(x + t) - b(x - t)]$；取原函数 $G' = \frac{1}{2}a,\ F' = -\frac{1}{2}b$，立知 $u - F(x - t) - G(x + t)$ 偏导恒零、为常数（并入 $F$），故全直线 $u_{tt} = u_{xx}$ 的**一切** $C^2$ 解必具形式
   $$u(t, x) = F(x - t) + G(x + t).$$
   配初值 $F + G = g$ 与 $(G - F)' = h$，将 $F(x - t) + G(x + t)$ 对称拆成 $F + G$ 与 $G - F$ 两项，立得**达朗贝尔公式**：
   $$u(t, x) = \frac{1}{2}\bigl[g(x - t) + g(x + t)\bigr] + \frac{1}{2}\int_{x-t}^{x+t} h(y)\,dy.$$

3. **半直线零边值与奇延拓（注意：不是全空间！）**：若 $w(t, r)$ 只定义在**半直线 $r > 0,\ t > 0$** 上，满足 $w_{tt} = w_{rr}$ 与零边值 $w(t, 0) = 0$，**不能直接套全直线达朗贝尔公式**（$r - t < 0$ 时初值未定义！）。破解方法是把 $w$ 与初值 $g, h$ 关于 $r = 0$ 作**奇延拓**到全直线 $r \in \mathbb{R}$（对 $r < 0$ 定义 $\widetilde{w}(t, r) := -w(t, -r)$；由 $w(t, 0) \equiv 0 \implies w_{tt}(t, 0) = 0 \implies w_{rr}(t, 0) = 0$，奇延拓在 $r = 0$ 处保持 $C^2$ 光滑且满足全直线波动方程）。套用达朗贝尔公式后，当 $0 < r < t$ 时，因 $r - t < 0$ 有 $\widetilde{g}(r - t) = -g(t - r)$，且奇函数 $\widetilde{h}$ 在对称区间 $[r - t, t - r]$ 上积分为 $0$，立刻得到半直线公式：
   $$w(t, r) = \frac{1}{2}\bigl[g(t + r) - g(t - r)\bigr] + \frac{1}{2}\int_{t - r}^{t + r} h(s)\,ds \qquad (0 < r < t).$$

---

### 工具 2：三维基尔霍夫公式与二维泊松公式（考场现推链条，第 3、4 题）

高维公式很容易背混常数，最可靠的办法是记住下面**一条连贯的推导链**，考场上几十秒即可准确复推。

#### （一）球面平均 $\to$ 欧拉–泊松–达布方程（记住“球面总通量 $=$ 球内总散度”）

固定观察点 $x \in \mathbb{R}^d$，定义解与初值在以 $x$ 为心、半径为 $r > 0$ 的球面上的平均：
$$U(x; t, r) := \frac{1}{|\partial B_r(x)|}\int_{\partial B_r(x)} u(t, y)\,dS(y), \qquad G(x; r) := \frac{1}{|\partial B_r(x)|}\int_{\partial B_r(x)} g(y)\,dS(y), \qquad H(x; r) := \frac{1}{|\partial B_r(x)|}\int_{\partial B_r(x)} h(y)\,dS(y).$$
拉回单位球面 $y = x + r\omega$ 对 $r$ 求导再换回 $\partial B_r(x)$，看出 $U_r = \frac{1}{|\partial B_r|}\int_{\partial B_r} \nabla u\cdot\nu\,dS$ 正是**平均外通量**；乘以球面积 $|\partial B_r|$ 由散度定理立得“球面总通量 $=$ 球内总散度”：
$$|\partial B_r|\,U_r = \int_{\partial B_r(x)} \nabla u\cdot\nu\,dS = \int_{B_r(x)} \Delta u\,dy.$$
两边再对 $r$ 求导（右端套用球积分求导 $\frac{d}{dr}\int_{B_r} f = \int_{\partial B_r} f\,dS$ 并代入 $\Delta u = u_{tt}$）：
$$\frac{d}{dr}\bigl(|\partial B_r|\,U_r\bigr) = \int_{\partial B_r(x)} \Delta u\,dS = \int_{\partial B_r(x)} u_{tt}\,dS = |\partial B_r|\,U_{tt}.$$
因 $|\partial B_r| \propto r^{d-1}$ 的相对增长率为 $\frac{(|\partial B_r|)'}{|\partial B_r|} = \frac{d-1}{r}$，两边除以 $|\partial B_r|$ 立得 **欧拉–泊松–达布方程**：
$$U_{tt} = U_{rr} + \frac{d - 1}{r}U_r \qquad (t > 0,\ r > 0).$$

#### （二）三维基尔霍夫公式（核心记忆锚点：半直线奇延拓 $\implies u(t, x) = \widetilde{G}'(t) + \widetilde{H}(t)$）

在三维 $d = 3$ 中，上式是 $U_{tt} = U_{rr} + \frac{2}{r}U_r = \frac{1}{r}(rU)_{rr}$！因此乘以 $r$ 定义
$$\widetilde{U}(t, r) := r U(x; t, r), \qquad \widetilde{G}(r) := r G(x; r), \qquad \widetilde{H}(r) := r H(x; r).$$
**必须强调区域**：$\widetilde{U}(t, r)$ 只定义在**半直线 $r > 0,\ t > 0$（不是全空间！）**，满足一维波动方程 $\widetilde{U}_{tt} = \widetilde{U}_{rr}$ 与零边值 $\widetilde{U}(t, 0) = 0$。

因此按工具 1 作**奇延拓**，在 $0 < r < t$（最终要令 $r \to 0^+$）套用半直线达朗贝尔公式：
$$\widetilde{U}(t, r) = \frac{1}{2}\bigl[\widetilde{G}(t + r) - \widetilde{G}(t - r)\bigr] + \frac{1}{2}\int_{t - r}^{t + r} \widetilde{H}(s)\,ds.$$
两边除以 $r$ 并令 $r \to 0^+$，由 $U(x; t, r) \to u(t, x)$、导数定义与积分中值极限，立刻得到**最值得记住的锚点公式**：
$$u(t, x) = \lim_{r \to 0^+}\frac{\widetilde{U}(t, r)}{r} = \widetilde{G}'(t) + \widetilde{H}(t) = \bigl(t G(x; t)\bigr)' + t H(x; t).$$

从此式考场上 10 秒即可现推出**三维基尔霍夫公式（Kirchhoff's formula）**：
- **当 $g \equiv 0$ 时（第 3、4 题直接用）**：只剩第二项 $t H(x; t)$，球面积 $|\partial B_t(x)| = 4\pi t^2$，约掉一个 $t$ 立得
  $$u(t, x) = t\cdot\frac{1}{4\pi t^2}\int_{\partial B_t(x)} h(y)\,dS(y) = \frac{1}{4\pi t}\int_{\partial B_t(x)} h(y)\,dS(y) \qquad (d = 3,\ g \equiv 0).$$
- **一般初值 $(g, h)$**：展开 $(t G(x; t))' = G(x; t) + t G_r(x; t)$，其中 $G_r(x; t) = \frac{1}{4\pi t^2}\int_{\partial B_t(x)} \nabla g(y)\cdot\frac{y - x}{t}\,dS(y)$，合并得
  $$u(t, x) = \frac{1}{4\pi t^2}\int_{\partial B_t(x)} \bigl[t h(y) + g(y) + \nabla g(y)\cdot(y - x)\bigr]\,dS(y).$$

#### （三）二维泊松公式（降维法核心记忆锚点：球面垂直投影成实心圆盘 + $d\overline{S} = \frac{1}{\cos\theta}\,dy$）

把二维解 $u(t, x_1, x_2)$ 视作与第三坐标 $x_3$ 无关的三维解 $\overline{u}(t, x_1, x_2, x_3) := u(t, x_1, x_2)$，取三维球心 $\overline{x} = (x_1, x_2, 0)$，对 $g \equiv 0$ 直接套用刚推出的三维公式：
$$u(t, x) = \overline{u}(t, \overline{x}) = \frac{1}{4\pi t}\int_{\partial\overline{B}_t(\overline{x})} h(y_1, y_2)\,d\overline{S}(\overline{y}).$$

现在把三维**空心球面** $\partial\overline{B}_t(\overline{x})$ 垂直投影到二维平面 $y_3 = 0$ 上，记住以下三个几何锚点就绝不会卡壳：
1. **球面（边界）投影后变成实心圆盘（内部）**：空心球面 $|\overline{y} - \overline{x}| = t$ 投到 $(y_1, y_2)$ 平面上，阴影覆盖整个二维实心圆盘 $B_t(x) = \{y \in \mathbb{R}^2 : |y - x| \le t\}$！这就是二维波动方程“依赖整个实心圆盘、出现余波拖尾”的几何根源。
2. **上下两半球贡献相等（因子 $2$）**：圆盘内每个点 $y \in B_t(x)$ 对应球面上、下两个点 $y_3 = \pm\sqrt{t^2 - |y - x|^2}$，而被积函数 $h(y)$ 与 $y_3$ 无关，因此只需算上半球再乘以 $2$。
3. **面积微元换算因子 $\frac{1}{\cos\theta}$**：球面上倾斜的面积微元 $d\overline{S}$ 垂直投影到水平面得到面积 $dy = d\overline{S}\cdot\cos\theta$，其中 $\theta$ 是球面法向量与竖直轴的夹角。在半径为 $t$ 的球面上，法向量与径向向量平行（长度 $t$），其竖直分量正是高度 $|y_3| = \sqrt{t^2 - |y - x|^2}$，因此
   $$\cos\theta = \frac{\sqrt{t^2 - |y - x|^2}}{t} \implies d\overline{S} = \frac{1}{\cos\theta}\,dy = \frac{t}{\sqrt{t^2 - |y - x|^2}}\,dy.$$
   *(亦可用曲面面积公式 $d\overline{S} = \sqrt{1 + |\nabla y_3|^2}\,dy$ 验证，结果完全相同，但记住 $\frac{1}{\cos\theta}$ 远不易算错。)*

把因子 $2$ 与 $d\overline{S} = \frac{t}{\sqrt{t^2 - |y - x|^2}}\,dy$ 代入三维公式，$t$ 自动约掉，立得**二维泊松公式（$g \equiv 0$ 情形）**：
$$u(t, x) = \frac{1}{4\pi t}\cdot 2\int_{B_t(x)} h(y)\,\frac{t}{\sqrt{t^2 - |y - x|^2}}\,dy = \frac{1}{2\pi}\int_{B_t(x)} \frac{h(y)}{\sqrt{t^2 - |y - x|^2}}\,dy.$$
*(考场 3 秒检验法：取 $h \equiv 1$，精确解应为 $u(t, x) = t$。三维公式得 $\frac{1}{4\pi t}\cdot 4\pi t^2 = t$；二维公式用极坐标得 $\frac{1}{2\pi}\int_0^t \frac{2\pi r\,dr}{\sqrt{t^2 - r^2}} = [-\sqrt{t^2 - r^2}]_0^t = t$，立刻确认系数无误！)*

---

### 工具 3：Duhamel 原理与三维推迟势（第 4 题）

考察零初值非齐次波动方程 $u_{tt} - \Delta u = f(t, x)$、$u(0, x) = u_t(0, x) = 0$。写成一阶系统 $\partial_t\begin{pmatrix}u\\ u_t\end{pmatrix} = \begin{pmatrix}0&1\\\Delta&0\end{pmatrix}\begin{pmatrix}u\\ u_t\end{pmatrix} + \begin{pmatrix}0\\ f\end{pmatrix}$，记 $\Phi(\tau)$ 为对应齐次方程演化时长 $\tau$ 的解算子。对每个 $s \in [0, t]$，令 $v(t, x; s)$ 为从时刻 $s$ 出发的齐次问题解：
$$v_{tt} - \Delta v = 0 \quad (t > s), \qquad v(s, x; s) = 0,\quad v_t(s, x; s) = f(s, x).$$
则 $\Phi(t - s)\begin{pmatrix}0\\ f(s,\cdot)\end{pmatrix} = \begin{pmatrix}v(t,\cdot; s)\\ v_t(t,\cdot; s)\end{pmatrix}$。由一般线性演化方程的 **Duhamel 原理**，
$$\begin{pmatrix}u(t, x)\\ u_t(t, x)\end{pmatrix} = \int_0^t \Phi(t - s)\begin{pmatrix}0\\ f(s, \cdot)\end{pmatrix}ds = \int_0^t \begin{pmatrix}v(t, x; s)\\ v_t(t, x; s)\end{pmatrix}ds \implies u(t, x) = \int_0^t v(t, x; s)\,ds.$$

在**三维**（$d = 3$）中，从时刻 $s$ 演化到 $t$ 历经时长 $r := t - s$，直接代入工具 2 中 $g \equiv 0$ 的三维基尔霍夫公式得
$$v(t, x; s) = \frac{1}{4\pi(t - s)}\int_{\partial B_{t - s}(x)} f(s, y)\,dS(y).$$
对 $s \in [0, t]$ 积分并作换元 $r = t - s$（即 $s = t - r$），把半径从 $0$ 到 $t$ 的同心球面积分叠合成实心球 $B_t(x)$ 上的体积分，立刻得到**三维推迟势（retarded potential）**：
$$u(t, x) = \frac{1}{4\pi}\int_0^t \int_{\partial B_r(x)} \frac{f(t - r, y)}{r}\,dS(y)\,dr = \frac{1}{4\pi}\int_{B_t(x)} \frac{f\bigl(t - |x - y|, y\bigr)}{|x - y|}\,dy.$$
*(记忆锚点：球壳积分 $\frac{1}{4\pi r}\int_{\partial B_r}$ 对 $r \in [0, t]$ 积分自然叠成球体积分 $\frac{1}{4\pi}\int_{B_t}\frac{1}{|x-y|}\,dy$，且时间延迟恰为传播耗时 $|x - y|$。)*

---

## 第 1 题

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

### 解题脉络

完全不必理会题干括号里不用达朗贝尔公式的提示，也不用去对达朗贝尔公式求导——直接用工具 1 的**特征线守恒**一步打通两问：
$$(u_t + u_x)(t, x) = h(x + t) + g'(x + t), \qquad (u_t - u_x)(t, x) = h(x - t) - g'(x - t).$$
- **(a)** 用 $u_t^2 + u_x^2 = \frac{1}{2}\bigl[(u_t + u_x)^2 + (u_t - u_x)^2\bigr]$ + 全直线积分平移不变性，两行出总能量守恒；
- **(b)** 用 $u_t^2 - u_x^2 = (u_t + u_x)(u_t - u_x)$：当 $t > R$ 时（设初值支集 $\subset [-R, R]$），对每个 $x \in \mathbb{R}$，$x + t$ 与 $x - t$ 至少有一个落在 $[-R, R]$ 之外，故乘积逐点恒为零！

### 完整解答

因 $u_{tt} - u_{xx} = (\partial_t - \partial_x)(u_t + u_x) = (\partial_t + \partial_x)(u_t - u_x) = 0$，由一维特征线守恒（工具 1），$u_t + u_x$ 沿 $x + t = c$ 为常数、$u_t - u_x$ 沿 $x - t = c$ 为常数，溯回 $t = 0$ 处立得
$$(u_t + u_x)(t, x) = h(x + t) + g'(x + t), \qquad (u_t - u_x)(t, x) = h(x - t) - g'(x - t).$$

**(a)** 利用恒等式 $u_t^2 + u_x^2 = \frac{1}{2}\bigl[(u_t + u_x)^2 + (u_t - u_x)^2\bigr]$，并分别作全直线平移换元 $y = x + t$ 与 $y = x - t$：
$$\begin{aligned}
k(t) + p(t)
&= \frac{1}{4}\int_{-\infty}^\infty \bigl(h(x + t) + g'(x + t)\bigr)^2\,dx + \frac{1}{4}\int_{-\infty}^\infty \bigl(h(x - t) - g'(x - t)\bigr)^2\,dx \\
&= \frac{1}{4}\int_{-\infty}^\infty \Bigl[\bigl(h(y) + g'(y)\bigr)^2 + \bigl(h(y) - g'(y)\bigr)^2\Bigr]\,dy \\
&= \frac{1}{2}\int_{-\infty}^\infty \bigl(h(y)^2 + g'(y)^2\bigr)\,dy = k(0) + p(0).
\end{aligned}$$
右端与 $t$ 无关，故 $k(t) + p(t)$ 关于 $t \ge 0$ 为常数。$\square$

**(b)** 因 $g, h$ 具有紧支集，存在 $R > 0$ 使 $\operatorname{supp} g \cup \operatorname{supp} h \subset [-R, R]$。取任意 $t > R$，对任意 $x \in \mathbb{R}$ 分两种情形：
- 若 $x \ge 0$，则 $x + t \ge t > R$，落在 $[-R, R]$ 外，故 $h(x + t) = g'(x + t) = 0 \implies (u_t + u_x)(t, x) = 0$；
- 若 $x < 0$，则 $x - t < -t < -R$，同样落在 $[-R, R]$ 外，故 $h(x - t) = g'(x - t) = 0 \implies (u_t - u_x)(t, x) = 0$。

因此当 $t > R$ 时，对一切 $x \in \mathbb{R}$ 逐点恒有
$$u_t(t, x)^2 - u_x(t, x)^2 = \bigl(u_t(t, x) + u_x(t, x)\bigr)\bigl(u_t(t, x) - u_x(t, x)\bigr) = 0.$$
在 $\mathbb{R}$ 上积分即得 $k(t) - p(t) = \frac{1}{2}\int_{-\infty}^\infty (u_t^2 - u_x^2)\,dx = 0$，即 $p(t) = k(t)$ 对一切 $t > R$ 成立。$\square$

---

## 第 2 题

### 原题

2. [20 points] Show that all spherically symmetric solutions $u(t, x) = u(t, |x|)$ of the 3d wave equation on the whole space
   $$u_{tt}(t, x) = \Delta u(t, x), \qquad t > 0,\ x \in \mathbb{R}^3,$$
   can be written as
   $$u(t, x) = \frac{F(|x| - t) + G(|x| + t)}{|x|}, \qquad x \ne 0,$$
   where $u(t, 0)$ is understood as the continuous extension.
   *Hint:* if $\varphi(x) = \varphi(|x|)$, then $\Delta\varphi(|x|) = \varphi''(r) + \frac{2}{r}\varphi'(r)$, where $r = |x| > 0$.

**[Total for Question 2: 20 points]**

### 解题脉络

与三维基尔霍夫公式的推导同出一源：三维径向拉普拉斯满足 $\phi'' + \frac{2}{r}\phi' = \frac{1}{r}(r\phi)''$，故令 $w(t, r) := r u(t, r)$ 立得半直线 $r > 0,\ t > 0$ 上的一维波动方程 $w_{tt} = w_{rr}$ 与零边值 $w(t, 0) = 0$。将 $w$ 关于 $r = 0$ 作奇延拓化到全直线 $(0, \infty) \times \mathbb{R}$，套用全直线一维通解 $F(r - t) + G(r + t)$ 再除以 $r = |x|$ 即可。

### 完整解答

设 $u \in C^2((0, \infty) \times \mathbb{R}^3)$ 是三维球对称解。记 $v(t, r) := u(t, r e_1)$（其中 $e_1 = (1, 0, 0)$），则 $v \in C^2((0, \infty) \times \mathbb{R})$ 是关于 $r$ 的偶函数，且 $u(t, x) = v(t, |x|)$。

**第一步：化为半直线 $r > 0,\ t > 0$ 上带零边值的一维波动方程。** 对 $r = |x| > 0$，由 $\partial_{x_i} r = \frac{x_i}{r}$ 及链式法则：
$$\partial_{x_i} u = v_r\frac{x_i}{r}, \qquad \partial_{x_i}^2 u = v_{rr}\frac{x_i^2}{r^2} + v_r\left(\frac{1}{r} - \frac{x_i^2}{r^3}\right) \qquad (i = 1, 2, 3).$$
对 $i = 1, 2, 3$ 求和，利用 $x_1^2 + x_2^2 + x_3^2 = r^2$ 得
$$\Delta u(t, x) = v_{rr}(t, r) + \frac{2}{r}v_r(t, r) = \frac{1}{r}\partial_{rr}\bigl(r v(t, r)\bigr).$$
令 $w(t, r) := r v(t, r)$，代入 $u_{tt} = \Delta u$ 并两边乘以 $r$，得到**半直线 $r > 0,\ t > 0$** 上的一维波动方程与零边值条件：
$$w_{tt}(t, r) - w_{rr}(t, r) = 0 \quad (t > 0,\ r > 0), \qquad w(t, 0) = 0 \quad (t > 0).$$

**第二步：奇延拓到全直线，套用全直线一维通解。** 定义全直线 $(0, \infty) \times \mathbb{R}$ 上的奇延拓 $\widetilde{w}(t, r) := r v(t, r)$（因 $v$ 关于 $r$ 偶对称，对 $r < 0$ 恰有 $\widetilde{w}(t, r) = -w(t, -r)$；特别地 $\widetilde{w} \in C^2((0, \infty) \times \mathbb{R})$ 自动成立）。由奇对称性与 $r = 0$ 处的连续性，$\widetilde{w}$ 在整个 $(0, \infty) \times \mathbb{R}$ 上满足全直线一维波动方程 $\widetilde{w}_{tt} - \widetilde{w}_{rr} = 0$。

由全直线一维波动方程通解（工具 1），存在 $C^2$ 函数 $F, G$ 使
$$\widetilde{w}(t, r) = F(r - t) + G(r + t), \qquad \forall t > 0,\ r \in \mathbb{R}.$$
限制回 $r = |x| > 0$ 并两边除以 $|x|$，即得
$$u(t, x) = \frac{F(|x| - t) + G(|x| + t)}{|x|}, \qquad x \ne 0.$$
*(附注：由 $\widetilde{w}(t, 0) = 0$ 知 $F(-t) + G(t) = 0$，从而原点处确有连续延拓 $u(t, 0) = \lim_{r\to 0^+}\frac{F(r - t) + G(r + t)}{r} = F'(-t) + G'(t)$。)* $\square$

---

## 第 3 题

### 原题

3. Let $u_{tt} = \Delta u$ on $\mathbb{R}^2$ with $u(0, x) = 0$ and $u_t(0, x) = h(x)$ where $h$ is smooth and supported in $B_R(0)$. Let $x_0 \in \mathbb{R}^2$ be a fixed point.
   **(a)** [10 points] Show that if $h \ge 0$ and $h \not\equiv 0$, then $u(t, x_0) > 0$ for every $t > |x_0| + R$. For the analogous initial value problem in $\mathbb{R}^3$, with $x_0 \in \mathbb{R}^3$, show that $u(t, x_0) = 0$ for $t > |x_0| + R$. Explain these results physically.

   **(b)** [10 points] Determine $\displaystyle\lim_{t\to\infty} t\,u(t, x_0)$.

   **(c)** [10 points] Show that if $\displaystyle\int_{\mathbb{R}^2} h = 0$, then $u(t, x_0) = O(t^{-3})$.

**[Total for Question 3: 30 points]**

### 解题脉络

由工具 2 直接写出 $g \equiv 0$ 时的二维泊松公式与三维基尔霍夫公式：
- 二维：$u(t, x_0) = \dfrac{1}{2\pi}\displaystyle\int_{B_t(x_0)} \frac{h(y)}{\sqrt{t^2 - |y - x_0|^2}}\,dy$；
- 三维：$u(t, x_0) = \dfrac{1}{4\pi t}\displaystyle\int_{\partial B_t(x_0)} h(y)\,dS(y)$。

三问共享同一个几何核心——记 $M := |x_0| + R$，当 $t > M$ 时，三角不等式保证源球 $B_R(0)$ **严格落入实心球 $B_t(x_0)$ 内部，且与球面 $\partial B_t(x_0)$ 不相交**：
- **(a)** 三维球面积分归零，二维积分域锁定为 $B_R(0)$ 且核严格为正；
- **(b)** 提出 $\frac{1}{t}$，被积核 $\frac{1}{\sqrt{1 - |y - x_0|^2/t^2}}$ 在 $B_R(0)$ 上一致收敛到 $1$；
- **(c)** 减去零项 $\frac{1}{2\pi t}\int h$ 后把核改写为 $\frac{1}{\sqrt{1 - s}} - 1$（$s = \frac{|y - x_0|^2}{t^2}$），有理化立见它为 $O(s) = O(t^{-2})$，乘上外面的 $t^{-1}$ 得 $O(t^{-3})$。

### 完整解答

记 $M := |x_0| + R$。当 $t > M$ 时，对任意 $y \in B_R(0)$ 有 $|y - x_0| \le |y| + |x_0| < R + |x_0| = M < t$，故 $B_R(0) \subset B_t(x_0)$；而对任意 $y \in \partial B_t(x_0)$ 有 $|y| \ge |y - x_0| - |x_0| = t - |x_0| > R$，故 $\partial B_t(x_0) \cap B_R(0) = \varnothing$。

**(a)** 设 $t > M = |x_0| + R$。
- **二维**：因 $\operatorname{supp} h \subset B_R(0) \subset B_t(x_0)$，二维泊松公式（工具 2）化为
  $$u(t, x_0) = \frac{1}{2\pi}\int_{B_R(0)} \frac{h(y)}{\sqrt{t^2 - |y - x_0|^2}}\,dy.$$
  在 $B_R(0)$ 上 $\frac{1}{\sqrt{t^2 - |y - x_0|^2}} \ge \frac{1}{t} > 0$；又 $h \ge 0$ 连续且 $h \not\equiv 0$，必有 $\int_{B_R(0)} h(y)\,dy > 0$，从而 $u(t, x_0) \ge \frac{1}{2\pi t}\int_{B_R(0)} h(y)\,dy > 0$。
- **三维**：因 $\partial B_t(x_0) \cap B_R(0) = \varnothing$，$h$ 在球面 $\partial B_t(x_0)$ 上恒为零，由三维基尔霍夫公式（工具 2）立得 $u(t, x_0) = \frac{1}{4\pi t}\int_{\partial B_t(x_0)} h(y)\,dS(y) = 0$。
- **物理解释**：波速为 $1$，源区 $B_R(0)$ 距 $x_0$ 的最远距离为 $|x_0| + R$，故在 $t = |x_0| + R$ 时最远端信号刚好经过 $x_0$。三维满足**强惠更斯原理**：信号只在球面 $|y - x_0| = t$ 上传播，波有清晰波前与波尾，经过 $x_0$ 后空间立刻恢复静止（$u = 0$）。二维中强惠更斯原理失效：由降维法可见，二维点源等价于三维中无限长的柱状波源，不同高度发出的波会不断陆续抵达 $x_0$，因此在波前经过后仍持续留下衰减余波（$u > 0$）。

**(b)** 对 $t \ge 2M$，利用 $B_R(0) \subset B_t(x_0)$，将二维解乘以 $t$ 得
$$t\,u(t, x_0) = \frac{1}{2\pi}\int_{B_R(0)} \frac{h(y)}{\sqrt{1 - \frac{|y - x_0|^2}{t^2}}}\,dy.$$
在 $B_R(0)$ 上恒有 $0 \le \frac{|y - x_0|^2}{t^2} \le \frac{M^2}{t^2} \le \frac{1}{4}$，故当 $t \to \infty$ 时 $\frac{1}{\sqrt{1 - |y - x_0|^2/t^2}} \to 1$ 在 $B_R(0)$ 上一致收敛。因 $B_R(0)$ 有界且 $h$ 有界连续，交换极限与积分即得
$$\lim_{t\to\infty} t\,u(t, x_0) = \frac{1}{2\pi}\int_{B_R(0)} h(y)\,dy = \frac{1}{2\pi}\int_{\mathbb{R}^2} h(y)\,dy.$$

**(c)** 设 $\int_{\mathbb{R}^2} h(y)\,dy = 0$。对 $t \ge 2M$，从（b）的表达式中减去零项 $\frac{1}{2\pi t}\int_{B_R(0)} h(y)\,dy$：
$$u(t, x_0) = \frac{1}{2\pi t}\int_{B_R(0)} \left(\frac{1}{\sqrt{1 - \frac{|y - x_0|^2}{t^2}}} - 1\right)h(y)\,dy.$$
对 $0 \le s \le \frac{1}{4}$ 有理化：
$$0 \le \frac{1}{\sqrt{1 - s}} - 1 = \frac{s}{\sqrt{1 - s}\bigl(1 + \sqrt{1 - s}\bigr)} \le s$$
（因 $\sqrt{1 - s} \ge \frac{\sqrt{3}}{2}$，分母 $\ge \frac{\sqrt{3}}{2}(1 + \frac{\sqrt{3}}{2}) > 1$）。取 $s = \frac{|y - x_0|^2}{t^2} \le \frac{M^2}{t^2} \le \frac{1}{4}$ 代入即得
$$|u(t, x_0)| \le \frac{1}{2\pi t}\int_{B_R(0)} \frac{|y - x_0|^2}{t^2}|h(y)|\,dy \le \frac{M^2\|h\|_{L^1(\mathbb{R}^2)}}{2\pi}\,t^{-3} \qquad (\forall t \ge 2M),$$
故 $u(t, x_0) = O(t^{-3})$。$\square$

---

## 第 4 题

### 原题

4. Let $u_{tt} - \Delta u = q(x)$ on $\mathbb{R}^3$ with $u(0, x) = u_t(0, x) = 0$. Let $q$ be smooth and supported in $B_R(0)$.
   **(a)** [10 points] Give the expression for $u(t, x)$. For $|x| > R$, give an interval, guaranteed by the support assumption on $q$, on which $u(t, x) = 0$.

   **(b)** [10 points] Fix $x_0$. Show that $u(t, x_0) = c(x_0)$ for all $t \ge t_c(x_0)$, for some finite $t_c(x_0)$. Show that $c$ satisfies $-\Delta c = q$.

   **(c)** [10 points] Let $q \ge 0$ and $q \not\equiv 0$. Can $t_c(x)$ be chosen independently of $x \in \mathbb{R}^3$? Explain.

**[Total for Question 4: 30 points]**

### 解题脉络

本题由三维推迟势（工具 3）一步展开：
- **(a)** 把与时间无关的 $f(t, y) = q(y)$ 代入推迟势即得 $u(t, x) = \frac{1}{4\pi}\int_{B_t(x)} \frac{q(y)}{|x - y|}\,dy$。球 $B_t(x)$ 与源球 $B_R(0)$ 不相交的条件是 $t \le |x| - R$（波前尚未到达）；
- **(b)** 球 $B_t(x_0)$ 完全包住源球 $B_R(0)$ 的条件是 $t \ge |x_0| + R$，此后积分不再依赖 $t$ 而稳定为 $c(x_0)$。证 $-\Delta c = q$ 最巧的方法是**根本不必调第四章基本解定理**：取 $T = |x_0| + 1 + R$，则在开邻域 $(T, \infty) \times B_1(x_0)$ 上 $u(t, x) \equiv c(x)$ 与时间无关，直接代回原波动方程 $u_{tt} - \Delta u = q$ 得 $u_{tt} = 0 \implies -\Delta c = q$！
- **(c)** $c(x)$ 在全空间处处 $> 0$，但对任何固定时刻 $T$，取 $|x| > T + R$ 由（a）必有 $u(T, x) = 0 \ne c(x)$，矛盾。

### 完整解答

**(a)** 将 $f(t, y) = q(y)$ 代入三维推迟势公式（工具 3），得到
$$u(t, x) = \frac{1}{4\pi}\int_{B_t(x)} \frac{q(y)}{|x - y|}\,dy \qquad (t > 0,\ x \in \mathbb{R}^3).$$
设 $|x| > R$。对任意 $t \in [0, |x| - R]$ 与球内任意点 $y \in B_t(x)$（$|y - x| < t$），由反三角不等式有
$$|y| \ge |x| - |y - x| > |x| - t \ge R,$$
故 $B_t(x) \cap B_R(0) = \varnothing$。由 $\operatorname{supp} q \subset B_R(0)$ 知 $q$ 在 $B_t(x)$ 上恒为零，从而 $u(t, x) = 0$。所求时间区间为 $t \in [0, |x| - R]$。

**(b)** 固定 $x_0 \in \mathbb{R}^3$，令 $t_c(x_0) := |x_0| + R < \infty$。对一切 $t \ge t_c(x_0)$ 与一切 $y \in B_R(0)$，由三角不等式有 $|y - x_0| \le |y| + |x_0| < R + |x_0| \le t$，故 $B_R(0) \subset B_t(x_0)$。于是积分区域固定为 $B_R(0)$，得到与 $t$ 无关的常数：
$$u(t, x_0) = \frac{1}{4\pi}\int_{B_R(0)} \frac{q(y)}{|x_0 - y|}\,dy = \frac{1}{4\pi}\int_{\mathbb{R}^3} \frac{q(y)}{|x_0 - y|}\,dy =: c(x_0), \qquad \forall t \ge t_c(x_0).$$

**证明 $-\Delta c = q$**：对任意固定点 $x_0 \in \mathbb{R}^3$，取 $T := |x_0| + 1 + R$。对开区域 $(T, \infty) \times B_1(x_0)$ 中的任意点 $(t, x)$，有 $t > |x_0| + 1 + R > |x| + R = t_c(x)$，故在该整个时空开邻域内恒有 $u(t, x) = c(x)$。因 $u$ 是 $u_{tt} - \Delta u = q$ 的经典解，在此邻域内 $u_{tt} = \partial_{tt} c(x) = 0$，代入方程立得 $-\Delta c(x_0) = q(x_0)$。由 $x_0$ 任意即证 $-\Delta c = q$ 于 $\mathbb{R}^3$。

*(注：$c(x) = \int_{\mathbb{R}^3} \frac{1}{4\pi|x - y|}q(y)\,dy$ 也恰好就是三维泊松方程的基本解卷积解 $\Phi * q$。)*

**(c)** **不能（No）**。反设存在与 $x$ 无关的常数 $T > 0$，使对一切 $x \in \mathbb{R}^3$ 与 $t \ge T$ 均有 $u(t, x) = c(x)$。任取一点 $x \in \mathbb{R}^3$ 满足 $|x| > T + R$：
1. 一方面，因 $T < |x| - R$，由（a）立得 $u(T, x) = 0$；
2. 另一方面，因 $q \ge 0$ 连续且 $q \not\equiv 0$，而被积核 $\frac{1}{4\pi|x - y|} > 0$ 在 $B_R(0)$ 上严格为正，故 $c(x) = \frac{1}{4\pi}\int_{B_R(0)} \frac{q(y)}{|x - y|}\,dy > 0$。

由此 $0 = u(T, x) = c(x) > 0$，矛盾。（几何上，波以速度 $1$ 传播，任何有限时刻 $T$ 信号最多抵达 $|x| \le T + R$，更远处仍为零，无法达到处处为正的稳态 $c(x)$。）$\square$
