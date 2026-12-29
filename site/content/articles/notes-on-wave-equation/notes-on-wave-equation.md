---
title: notes-on-wave-equation
date: 2026-12-28
category: miscellaneous/inbox/unclassified
---
# 偏微分方程讲义（第五章 §5.1–5.5）：波动方程

**预设读者基础与定位**：本文衔接第四章（[pde-notes-4.1-4.5.md](file:///C:/Users/fresh/.gemini/antigravity/brain/3016f596-10b2-4d84-bd01-ff2cfdbded15/pde-notes-4.1-4.5.md)、[pde-notes-4.6-4.8.md](file:///C:/Users/fresh/.gemini/antigravity/brain/3016f596-10b2-4d84-bd01-ff2cfdbded15/pde-notes-4.6-4.8.md)），假设读者已熟悉散度定理、格林第一公式、球面平均求导（§4.3 定理 4.6 的计算）以及傅里叶变换的基本性质（微分变乘法、卷积定理）。全文完整覆盖原讲义 §5.1–5.5 的全部定理、引理、命题与例子，并修正原讲义中的多处公式笔误与推导缺口。

---

## 导言：波动方程与拉普拉斯方程的本质差异

本章研究**波动方程（wave equation）**的初（边）值问题：
$$\begin{cases}
\Box u := u_{tt} - \Delta u = f(t, x), & t > 0,\ x \in \Omega, \\
u(0, x) = g(x), & x \in \Omega, \\
u_t(0, x) = h(x), & x \in \Omega,
\end{cases}$$
其中 $\Box := \partial_{tt} - \Delta$ 称为**达朗贝尔算子（d'Alembertian）**，空间拉普拉斯 $\Delta = \sum_{j=1}^d \partial_{x_j}^2$ 只作用于 $x \in \Omega \subset \mathbb{R}^d$；若 $\Omega \ne \mathbb{R}^d$，还需在侧面 $\partial\Omega \times (0, \infty)$ 上施加边界条件。因方程含时间二阶导数 $u_{tt}$，恰需指定两个初始条件——初始位移 $u(0,\cdot) = g$ 与初始速度 $u_t(0,\cdot) = h$。（物理背景：波动方程刻画振动弦、振动膜与弹性体的小振幅位移，以及真空中的电磁波——这提供背景感，下文全部机制完全来自算子 $\Box$ 本身的数学结构。）

与第四章的拉普拉斯方程相比，波动方程表现出截然相反的四条核心特征，全章围绕它们展开：
1. **无光滑化效应**：初值 $g \in C^k, h \in C^{k-1}$ 通常只给出 $u \in C^k$，奇点沿波前传播而不被抹平；高维下甚至需要初值比解更光滑（§5.1–5.2）。
2. **有限传播速度（依赖锥）**：点 $(t, x)$ 处的解只受初始时刻球 $B_t(x)$ 内数据的影响，扰动以速度 $1$ 传播（§5.1、§5.2、§5.4）。
3. **奇偶维差异（强惠更斯原理）**：三维波只依赖球面 $\partial B_t(x)$（有清晰波前与波尾），而二维波依赖整个实心圆盘 $B_t(x)$（有余波拖尾）（§5.2）。
4. **无最大值原理，改由能量守恒控制**：解不受初边值最大模控制（甚至在周期外力共振下振幅趋于无穷，§5.5），一般区域上的唯一性与稳定性不再靠最大值原理，而靠能量方法（§5.4）。

### 本章高频前置工具（干净黑盒）

1. **傅里叶变换（$\mathbb{R}^d$ 上的 $2\pi$ 约定）**：定义 $\widehat{f}(\xi) := \int_{\mathbb{R}^d} f(x)e^{-2\pi i x\cdot\xi}\,dx$，逆变换 $f(x) = \int_{\mathbb{R}^d}\widehat{f}(\xi)e^{2\pi i x\cdot\xi}\,d\xi$。基本性质：$\widehat{\partial_{x_j} f}(\xi) = 2\pi i\xi_j\widehat{f}(\xi)$，$\widehat{\Delta f}(\xi) = -4\pi^2|\xi|^2\widehat{f}(\xi)$，$\widehat{f * g} = \widehat{f}\widehat{g}$，且在分布意义下 $\int_{\mathbb{R}} e^{2\pi i\xi a}\,d\xi = \delta(a)$。
2. **球积分对半径求导（余面积公式的特例）**：对连续函数 $f$，用球坐标 $y = x + s\omega$（$s \in [0, r],\ \omega \in \partial B_1(0)$）把球体积分拆成同心球面积分：
   $$\int_{B_r(x)} f(y)\,dy = \int_0^r \left(\int_{\partial B_1(0)} f(x + s\omega)\,s^{d-1}\,dS(\omega)\right)ds = \int_0^r \left(\int_{\partial B_s(x)} f(y)\,dS(y)\right)ds.$$
   因内层球面积分关于 $s$ 连续，由微积分基本定理对上限 $r$ 求导立得
   $$\frac{d}{dr}\int_{B_r(x)} f(y)\,dy = \int_{\partial B_r(x)} f(y)\,dS(y).$$
3. **Leibniz 含参积分求导法则**：$\dfrac{d}{dt}\displaystyle\int_0^t F(t, s)\,ds = F(t, t) + \int_0^t \partial_t F(t, s)\,ds$。
4. **Gronwall 不等式**：若非负函数 $e \in C^1[0, t_0]$ 满足 $e'(t) \le a e(t) + b(t)$（$a \ge 0,\ b \ge 0$），两边乘积分因子 $e^{-at}$ 得 $(e^{-at}e(t))' \le e^{-at}b(t) \le b(t)$，积分立得
   $$e(t) \le e^{at}\left(e(0) + \int_0^t b(s)\,ds\right) \le e^{at_0}\left(e(0) + \int_0^t b(s)\,ds\right).$$

---

# 5.1 一维波动方程与达朗贝尔公式

先考虑全空间齐次波动方程初值问题：
$$\begin{cases}
u_{tt} - \Delta u = 0, & t > 0,\ x \in \mathbb{R}^d, \\
u(0, x) = g(x),\quad u_t(0, x) = h(x), & x \in \mathbb{R}^d.
\end{cases}$$
一维（$d = 1$）之所以能彻底显式求解，有两条互补的路线：**特征线因式分解**给出最直接的推导与经典解唯一性，**傅里叶变换**则同时展示任意维数下的频率结构，并揭示为何高维需要改用球面平均法。

## 1. 特征线法：算子因式分解同时给出解与唯一性

一维达朗贝尔算子可以直接拆成两个一阶常系数输运算子的乘积：
$$\Box = \partial_{tt} - \partial_{xx} = (\partial_t - \partial_x)(\partial_t + \partial_x) = (\partial_t + \partial_x)(\partial_t - \partial_x).$$
回忆一阶输运方程 $(\partial_t + \partial_x)w = 0$ 的含义：沿直线 $x - t = c$，全导数 $\frac{d}{dt}w(t, c + t) = (w_t + w_x)(t, c + t) = 0$，故 $w$ 沿特征线 $x - t = c$ 恒为常数，即 $w(t, x) = G(x - t)$（向右以速度 $1$ 平移的行波）；同理 $(\partial_t - \partial_x)w = 0$ 的一般解是向左传播的行波 $F(x + t)$。

因此，任何形如 $u(t, x) = F(x + t) + G(x - t)$（$F, G \in C^2(\mathbb{R})$）的左右行波之和都满足 $u_{tt} = u_{xx}$。代入初值条件：
$$\begin{cases}
F(x) + G(x) = g(x), \\
F'(x) - G'(x) = h(x).
\end{cases}$$
第二式从 $0$ 积到 $x$ 得 $F(x) - G(x) = \int_0^x h(y)\,dy + C$，与第一式相加减解出 $F, G$（常数 $C$ 在 $F(x+t) + G(x-t)$ 中恰好抵消）：
$$F(x) = \frac{1}{2}g(x) + \frac{1}{2}\int_0^x h(y)\,dy + \frac{C}{2}, \qquad G(x) = \frac{1}{2}g(x) - \frac{1}{2}\int_0^x h(y)\,dy - \frac{C}{2}.$$
代回 $u(t, x) = F(x + t) + G(x - t)$，立得一维波动方程的显式解：

**定理 5.1（达朗贝尔公式 / d'Alembert's Formula）**：设 $g \in C^2(\mathbb{R})$，$h \in C^1(\mathbb{R})$。则
$$u(t, x) = \frac{1}{2}\bigl[g(x - t) + g(x + t)\bigr] + \frac{1}{2}\int_{x-t}^{x+t} h(y)\,dy$$
是全直线 $\mathbb{R}$ 上一维齐次波动方程初值问题的**唯一**经典解 $u \in C^2(\mathbb{R}\times[0, \infty))$，且对任意 $x_0 \in \mathbb{R}$ 有
$$\lim_{(t, x)\to(0, x_0)} u(t, x) = g(x_0), \qquad \lim_{(t, x)\to(0, x_0)} u_t(t, x) = h(x_0).$$

**存在性验证**：直接对公式求二阶偏导即验证 $u \in C^2$、$u_{tt} = u_{xx}$ 以及 $t \to 0^+$ 时的初值极限。（顺带可见：若 $g \in C^k$、$h \in C^{k-1}$，则 $u \in C^k$，一般不会更光滑——波动方程没有光滑化效应。）

**唯一性证明**：设 $u \in C^2(\mathbb{R}\times[0, \infty))$ 是任意经典解，记 $v := (\partial_t + \partial_x)u \in C^1$。由 $(\partial_t - \partial_x)v = \Box u = 0$，函数 $v$ 沿特征线 $x + t = c$ 为常数，故存在 $a \in C^1(\mathbb{R})$ 使
$$(\partial_t + \partial_x)u(t, x) = a(x + t).$$
对称地，由 $(\partial_t + \partial_x)[(\partial_t - \partial_x)u] = \Box u = 0$，函数 $(\partial_t - \partial_x)u$ 沿特征线 $x - t = c$ 为常数，故存在 $b \in C^1(\mathbb{R})$ 使
$$(\partial_t - \partial_x)u(t, x) = b(x - t).$$
两式相加减，直接解出 $u$ 的两个一阶偏导数：
$$\partial_t u(t, x) = \frac{1}{2}\bigl[a(x + t) + b(x - t)\bigr], \qquad \partial_x u(t, x) = \frac{1}{2}\bigl[a(x + t) - b(x - t)\bigr].$$
取原函数 $F'(s) = \frac{1}{2}a(s)$、$G'(s) = -\frac{1}{2}b(s)$，直接求导可知函数 $u(t, x) - F(x + t) - G(x - t)$ 关于 $t$ 与 $x$ 的偏导数恒为零，故为常数 $C$（并入 $F$ 中即可）。由此任意经典解必具 $u(t, x) = F(x + t) + G(x - t)$ 的形式，由前文初值求解即知它必等于达朗贝尔公式，故经典解唯一。$\square$

## 2. 傅里叶变换视角（高维结构与 $d = 1$ 的显式逆变换）

对任意维数 $d \ge 1$，把全空间波动方程 $u_{tt} = \Delta u$ 关于空间变量 $x$ 作傅里叶变换，记 $\widehat{u}(t, \xi) := \widehat{[u(t, \cdot)]}(\xi)$，方程化为逐频率解耦的二阶常系数 ODE：
$$\widehat{u}_{tt}(t, \xi) = -4\pi^2|\xi|^2\widehat{u}(t, \xi), \qquad \widehat{u}(0, \xi) = \widehat{g}(\xi),\quad \widehat{u}_t(0, \xi) = \widehat{h}(\xi).$$
对每个固定频率 $\xi \in \mathbb{R}^d$，这个简谐振动 ODE 的解立即写出：
$$\widehat{u}(t, \xi) = \widehat{g}(\xi)\cos(2\pi|\xi|t) + \widehat{h}(\xi)\frac{\sin(2\pi|\xi|t)}{2\pi|\xi|}.$$
由卷积定理，形式上解表示为
$$u(t, \cdot) = \bigl[\cos(2\pi|\xi|t)\bigr]^\vee * g + \left[\frac{\sin(2\pi|\xi|t)}{2\pi|\xi|}\right]^\vee * h.$$

当 $d = 1$ 时，利用偶性可将 $|\xi|$ 换为 $\xi$，两个逆傅里叶变换都可以直接算出来：
- 由欧拉公式 $\cos(2\pi\xi t) = \frac{1}{2}(e^{2\pi i\xi t} + e^{-2\pi i\xi t})$，有
  $$\bigl[\cos(2\pi|\xi|t)\bigr]^\vee(x) = \frac{1}{2}\int_{\mathbb{R}}\bigl(e^{2\pi i\xi(x+t)} + e^{2\pi i\xi(x-t)}\bigr)\,d\xi = \frac{1}{2}\bigl[\delta(x + t) + \delta(x - t)\bigr].$$
- 注意 $\dfrac{\sin(2\pi\xi t)}{2\pi\xi} = \displaystyle\int_0^t \cos(2\pi\xi s)\,ds$，交换积分次序得
  $$\left[\frac{\sin(2\pi|\xi|t)}{2\pi|\xi|}\right]^\vee(x) = \int_0^t \frac{1}{2}\bigl[\delta(x + s) + \delta(x - s)\bigr]\,ds = \frac{1}{2}\mathbf{1}_{\{0 \le -x \le t\}} + \frac{1}{2}\mathbf{1}_{\{0 \le x \le t\}} = \frac{1}{2}\mathbf{1}_{[-t, t]}(x).$$

与 $g, h$ 做卷积，立刻再次得到达朗贝尔公式。然而当 $d \ge 2$ 时，乘子只依赖径向频率 $|\xi|$（具有旋转对称性），直接计算高维逆傅里叶变换并不平凡——这促使我们在 §5.2 改用**球面平均法**，利用同样的旋转对称性把高维方程化回一维。

## 3. 达朗贝尔公式的三个直接应用

**（一）有限传播速度与波速**：由达朗贝尔公式立见，若在区间 $[x_0 - t, x_0 + t]$ 上 $g \equiv h \equiv 0$，则必有 $u(t, x_0) = 0$。也就是说，初始时刻位于 $x_0$ 距离大于 $t$ 处的扰动在时刻 $t$ 尚未抵达 $x_0$，波动方程 $\partial_{tt} u = \Delta u$ 的**波速为 $1$**。一般地，对 $\partial_{tt} u = a^2\Delta u$（$a > 0$），作时间缩放 $\tau = at$ 化回标准方程，故波速为 $a$。

**（二）例子：真空麦克斯韦方程组与光速**：真空中电场 $E$ 与磁场 $B$ 满足
$$\nabla\cdot E = 0, \qquad \nabla\times E = -\frac{\partial B}{\partial t}, \qquad \nabla\cdot B = 0, \qquad \nabla\times B = \mu_0\varepsilon_0\frac{\partial E}{\partial t}.$$
对第二式取旋度，利用向量恒等式 $\nabla\times(\nabla\times F) = \nabla(\nabla\cdot F) - \Delta F$（其中 $\Delta F$ 指逐分量取拉普拉斯）并代入其余三式：
$$-\Delta E = \nabla\times(\nabla\times E) = -\frac{\partial}{\partial t}(\nabla\times B) = -\mu_0\varepsilon_0\frac{\partial^2 E}{\partial t^2},$$
同理处理 $B$，得到 $E, B$ 的每个分量均满足波速为 $c$ 的波动方程（修正原讲义中把 $(\mu_0\varepsilon_0)^{-1}$ 误写作 $\mu_0\varepsilon_0$ 的笔误）：
$$\partial_{tt} E = \frac{1}{\mu_0\varepsilon_0}\Delta E, \qquad \partial_{tt} B = \frac{1}{\mu_0\varepsilon_0}\Delta B, \qquad c = \frac{1}{\sqrt{\mu_0\varepsilon_0}}.$$
常数 $\mu_0, \varepsilon_0$ 可由静电磁实验测得，由此预言了电磁波以光速 $c = (\mu_0\varepsilon_0)^{-1/2}$ 传播。

**（三）半直线上的反射法（$\mathbb{R}_+ = \{x > 0\}$）**：考虑带齐次 Dirichlet 边界条件的半直线初边值问题
$$\begin{cases}
u_{tt} = u_{xx}, & t > 0,\ x > 0, \\
u(0, x) = g(x),\quad u_t(0, x) = h(x), & x > 0, \\
u(t, 0) = 0, & t > 0
\end{cases}$$
（要求相容条件 $g(0) = h(0) = 0$，以及保证 $C^2$ 光滑的 $g''(0) = 0$）。如何把半直线化回全直线？边界条件 $u(t, 0) = 0$ 天然匹配**奇函数**，因此先对初值 $g, h$ 关于原点作奇延拓：
$$\widetilde{g}(x) := \begin{cases} g(x), & x \ge 0, \\ -g(-x), & x < 0, \end{cases} \qquad \widetilde{h}(x) := \begin{cases} h(x), & x \ge 0, \\ -h(-x), & x < 0. \end{cases}$$
由相容条件 $g(0) = g''(0) = 0$ 与 $h(0) = 0$，恰有 $\widetilde{g} \in C^2(\mathbb{R})$、$\widetilde{h} \in C^1(\mathbb{R})$（这正是相容条件的来源）。对 $\widetilde{g}, \widetilde{h}$ 套用全直线达朗贝尔公式（定理 5.1）得到经典解 $\widetilde{u} \in C^2(\mathbb{R}\times[0, \infty))$；由 $\widetilde{g}, \widetilde{h}$ 均奇立得 $\widetilde{u}(t, -x) = -\widetilde{u}(t, x)$，从而自动满足边界条件 $\widetilde{u}(t, 0) \equiv 0$。将其限制到 $x \ge 0$ 即得半直线问题的解（唯一性由 §5.4 能量方法或对任意半直线经典解作奇延拓验证同样可得）：
- 当 $x \ge t > 0$ 时，区间 $[x - t, x + t] \subset [0, \infty)$，不受反射影响，公式与全直线相同；
- 当 $0 < x < t$ 时，$x - t < 0$，利用 $\widetilde{g}(x - t) = -g(t - x)$ 且 $\widetilde{h}$ 在对称区间 $[x - t, t - x]$ 上积分为 $0$，得：
$$u(t, x) = \begin{cases}
\dfrac{1}{2}\bigl[g(x - t) + g(x + t)\bigr] + \dfrac{1}{2}\displaystyle\int_{x-t}^{x+t} h(y)\,dy, & x \ge t > 0, \\[10pt]
\dfrac{1}{2}\bigl[g(x + t) - g(t - x)\bigr] + \dfrac{1}{2}\displaystyle\int_{t-x}^{x+t} h(y)\,dy, & 0 < x < t.
\end{cases}$$
（几何图景：若 $h \equiv 0$，向左行进的半支波在撞到固定端点 $x = 0$ 后反相折返成 $-g(t - x)$ 向右传播。）

类似地，若边界条件改为齐次 Neumann 条件 $u_x(t, 0) = 0$，则改作**偶延拓** $\widetilde{g}(-x) = g(x),\ \widetilde{h}(-x) = h(x)$（偶函数在原点导数为零），直接套达朗贝尔公式即可得解。

---

# 5.2 高维球面平均法：基尔霍夫公式（$d = 3$）与泊松公式（$d = 2$）

当 $d \ge 2$ 时，无法把 $\partial_{tt} - \Delta$ 分解成两个一阶算子。但拉普拉斯算子具有旋转不变性，若固定观察点 $x \in \mathbb{R}^d$，把解 $u(t, \cdot)$ 在以 $x$ 为球心、半径为 $r$ 的球面上取平均，就能把 $d$ 个空间变量压缩成一个径向变量 $r > 0$，再借 $\lim_{r\to 0^+} U(x; t, r) = u(t, x)$ 还原出 $u(t, x)$。

## 1. 欧拉–泊松–达布（Euler–Poisson–Darboux）方程

对固定 $x \in \mathbb{R}^d$ 及 $t \ge 0,\ r > 0$，定义球面平均：
$$U(x; t, r) := \frac{1}{|\partial B_r(x)|}\int_{\partial B_r(x)} u(t, y)\,dS(y), \qquad G(x; r) := \frac{1}{|\partial B_r(x)|}\int_{\partial B_r(x)} g(y)\,dS(y), \qquad H(x; r) := \frac{1}{|\partial B_r(x)|}\int_{\partial B_r(x)} h(y)\,dS(y).$$

**引理 5.2（欧拉–泊松–达布方程）**：设 $u \in C^2(\mathbb{R}^d \times [0, \infty))$ 是全空间齐次波动方程的解，固定 $x \in \mathbb{R}^d$。则作为 $(t, r)$ 的函数，$U$ 满足
$$\begin{cases}
U_{tt} - U_{rr} - \dfrac{d - 1}{r}U_r = 0, & t > 0,\ r > 0, \\
U(x; 0, r) = G(x; r),\quad U_t(x; 0, r) = H(x; r), & r > 0,
\end{cases}$$
且 $\lim_{r\to 0^+} U_r(x; t, r) = 0$。（注意 $U_{rr} + \frac{d-1}{r}U_r = r^{1-d}(r^{d-1}U_r)_r$ 正是球对称函数 $\varphi(|x|)$ 的拉普拉斯算子 $\Delta\varphi$。）

**证明**：略去固定的 $x$，作换元 $y = x + r\omega$（$\omega \in \partial B_1(0)$）拉回到单位球面。与 §4.3 平均值性质（定理 4.6）的求导完全相同，链式法则配散度定理给出
$$U_r(t, r) = \frac{1}{|\partial B_1|}\int_{\partial B_1} \nabla u(t, x + r\omega)\cdot\omega\,dS(\omega) = \frac{r}{|\partial B_1|}\int_{B_1}\Delta u(t, x + r\omega)\,d\omega = \frac{1}{d\alpha_d r^{d-1}}\int_{B_r(x)} \Delta u(t, y)\,dy.$$
由此立见两点：
1. 因 $|B_r(x)| = \alpha_d r^d$，右端为 $\frac{r}{d|B_r(x)|}\int_{B_r(x)}\Delta u\,dy$，由 $u \in C^2$ 得 $\lim_{r\to 0^+} U_r(t, r) = 0$；
2. 将 $\Delta u = u_{tt}$ 代入并两边乘以 $r^{d-1}$，得
   $$r^{d-1} U_r(t, r) = \frac{1}{d\alpha_d}\int_{B_r(x)} u_{tt}(t, y)\,dy.$$
   两边关于 $r$ 求导，右端套用球积分求导（前置工具 2）并回忆 $|\partial B_r(x)| = d\alpha_d r^{d-1}$：
   $$(r^{d-1} U_r)_r = \frac{1}{d\alpha_d}\int_{\partial B_r(x)} u_{tt}(t, y)\,dS(y) = r^{d-1}\cdot\frac{1}{|\partial B_r(x)|}\int_{\partial B_r(x)} u_{tt}(t, y)\,dS(y) = r^{d-1} U_{tt}.$$

两边除以 $r^{d-1}$ 展开，即得 $U_{tt} - U_{rr} - \frac{d-1}{r}U_r = 0$；初值条件由定义直接成立。$\square$

*(注：若直接展开 $U_{rr}$，可得 $U_{rr} = \frac{1}{|\partial B_r|}\int_{\partial B_r}\Delta u\,dS + (\frac{1}{d} - 1)\frac{1}{|B_r|}\int_{B_r}\Delta u\,dy$，据此亦可读出 $\lim_{r\to 0^+} U_{rr} = \frac{1}{d}\Delta u(t, x)$。)*

## 2. 三维解：基尔霍夫公式（$d = 3$）

当 $d = 3$ 时，欧拉–泊松–达布方程中的系数恰好是 $\frac{d-1}{r} = \frac{2}{r}$，而 $(rU)_{rr} = rU_{rr} + 2U_r = r(U_{rr} + \frac{2}{r}U_r)$！因此只需作加权变换
$$\widetilde{U}(t, r) := r U(x; t, r), \qquad \widetilde{G}(r) := r G(x; r), \qquad \widetilde{H}(r) := r H(x; r),$$
方程立刻变成**半直线 $r > 0$ 上带零 Dirichlet 边界的一维波动方程**：
$$\begin{cases}
\widetilde{U}_{tt} - \widetilde{U}_{rr} = 0, & t > 0,\ r > 0, \\
\widetilde{U}(0, r) = \widetilde{G}(r),\quad \widetilde{U}_t(0, r) = \widetilde{H}(r), & r > 0, \\
\widetilde{U}(t, 0) = 0, & t > 0.
\end{cases}$$
注意由引理 5.2 中的 $\lim_{r\to 0^+} G'(r) = 0$，恰有 $\widetilde{G}(0) = \widetilde{H}(0) = 0$ 且 $\widetilde{G}''(0) = 2G'(0) = 0$，刚好满足半直线 $C^2$ 奇延拓的相容条件。套用 §5.1 的半直线奇反射公式，当 $0 < r < t$ 时有
$$\widetilde{U}(t, r) = \frac{1}{2}\bigl[\widetilde{G}(t + r) - \widetilde{G}(t - r)\bigr] + \frac{1}{2}\int_{t-r}^{t+r} \widetilde{H}(s)\,ds.$$
令 $r \to 0^+$ 还原 $u(t, x) = \lim_{r\to 0^+} U(x; t, r) = \lim_{r\to 0^+}\frac{\widetilde{U}(t, r)}{r}$，右端恰好是导数定义与积分中值极限：
$$u(t, x) = \widetilde{G}'(t) + \widetilde{H}(t) = \frac{\partial}{\partial t}\left(\frac{t}{|\partial B_t(x)|}\int_{\partial B_t(x)} g(y)\,dS(y)\right) + \frac{t}{|\partial B_t(x)|}\int_{\partial B_t(x)} h(y)\,dS(y).$$
为展开第一项对 $t$ 的导数，先把球面平均拉回单位球面 $\frac{1}{|\partial B_1|}\int_{\partial B_1} g(x + t\omega)\,dS(\omega)$ 再求导并换回 $\partial B_t(x)$（其中 $\omega = \frac{y - x}{t}$）：
$$\frac{\partial}{\partial t}\left(\frac{1}{|\partial B_t(x)|}\int_{\partial B_t(x)} g(y)\,dS(y)\right) = \frac{1}{|\partial B_1|}\int_{\partial B_1} \nabla g(x + t\omega)\cdot\omega\,dS(\omega) = \frac{1}{|\partial B_t(x)|}\int_{\partial B_t(x)} \nabla g(y)\cdot\frac{y - x}{t}\,dS(y).$$
用乘积法则代入 $\widetilde{G}'(t) = G(x; t) + t\partial_t G(x; t)$，即得三维波动方程的**基尔霍夫公式（Kirchhoff's formula）**：
$$u(t, x) = \frac{1}{|\partial B_t(x)|}\int_{\partial B_t(x)} \bigl[t h(y) + g(y) + \nabla g(y)\cdot(y - x)\bigr]\,dS(y) \qquad (x \in \mathbb{R}^3,\ t > 0).$$
*(正则性注记：公式本身含有 $\nabla g$，为使 $u \in C^2(\mathbb{R}^3 \times [0, \infty))$，需假设 $g \in C^3(\mathbb{R}^3)$、$h \in C^2(\mathbb{R}^3)$；反之可验证在此条件下该公式确实给出唯一经典解。)*

## 3. 二维解：降维法与泊松公式（$d = 2$）

当 $d = 2$ 时，无法像 $d = 3$ 那样通过简单代换消去 $\frac{1}{r}U_r$。破解思路是**降维法（method of descent）**：把二维问题看作一个“与第三个空间坐标 $x_3$ 无关的三维问题”，直接套用刚推导出的三维基尔霍夫公式，再把三维球面积分投影回二维圆盘！

具体地，对二维解 $u(t, x_1, x_2)$，定义三维函数
$$\overline{u}(t, x_1, x_2, x_3) := u(t, x_1, x_2), \qquad \overline{g}(x_1, x_2, x_3) := g(x_1, x_2), \qquad \overline{h}(x_1, x_2, x_3) := h(x_1, x_2).$$
因 $\partial_{x_3}^2\overline{u} = 0$，$\overline{u}$ 满足三维波动方程。记 $x = (x_1, x_2) \in \mathbb{R}^2$、$\overline{x} = (x_1, x_2, 0) \in \mathbb{R}^3$，以 $\overline{B}_t(\overline{x})$ 表示三维中以 $\overline{x}$ 为中心、半径为 $t$ 的球。套用三维基尔霍夫公式的求导前形式：
$$u(t, x) = \overline{u}(t, \overline{x}) = \frac{\partial}{\partial t}\left(\frac{t}{4\pi t^2}\int_{\partial\overline{B}_t(\overline{x})} \overline{g}\,d\overline{S}\right) + \frac{t}{4\pi t^2}\int_{\partial\overline{B}_t(\overline{x})} \overline{h}\,d\overline{S}.$$

现在将球面 $\partial\overline{B}_t(\overline{x})$ 投影到平面圆盘 $B_t(x) \subset \mathbb{R}^2$ 上：球面由上下两个对称半球 $x_3 = \pm\gamma(y)$ 组成，其中 $\gamma(y) := \sqrt{t^2 - |y - x|^2}$。直接算出面积微元换算因子：
$$\nabla\gamma(y) = -\frac{y - x}{\sqrt{t^2 - |y - x|^2}} \implies \sqrt{1 + |\nabla\gamma(y)|^2} = \frac{t}{\sqrt{t^2 - |y - x|^2}}.$$
因 $\overline{g}$ 不依赖 $x_3$，上下两半球贡献相等（因子 $2$），且三维球面积 $|\partial\overline{B}_t| = 4\pi t^2$、二维圆盘面积 $|B_t| = \pi t^2$，故
$$\frac{t}{4\pi t^2}\int_{\partial\overline{B}_t(\overline{x})} \overline{g}\,d\overline{S} = \frac{t}{4\pi t^2}\int_{B_t(x)} 2 g(y)\frac{t}{\sqrt{t^2 - |y - x|^2}}\,dy = \frac{1}{2\pi}\int_{B_t(x)} \frac{g(y)}{\sqrt{t^2 - |y - x|^2}}\,dy = \frac{t}{2\pi}\int_{B_1(0)} \frac{g(x + tz)}{\sqrt{1 - |z|^2}}\,dz.$$
（被积函数 $(t^2 - |y - x|^2)^{-1/2}$ 在边界 $\partial B_t(x)$ 处发散，无法直接对变区域 $B_t(x)$ 求导，因此最后一步换元 $y = x + tz,\ dy = t^2 dz$ 拉回到固定单位圆盘 $B_1(0)$！）对其关于 $t$ 求导再换回 $y = x + tz$：
$$\frac{\partial}{\partial t}\left(\frac{t}{2\pi}\int_{B_1(0)} \frac{g(x + tz)}{\sqrt{1 - |z|^2}}\,dz\right) = \frac{1}{2\pi}\int_{B_1(0)} \frac{g(x + tz) + t\nabla g(x + tz)\cdot z}{\sqrt{1 - |z|^2}}\,dz = \frac{1}{2\pi t}\int_{B_t(x)} \frac{g(y) + \nabla g(y)\cdot(y - x)}{\sqrt{t^2 - |y - x|^2}}\,dy.$$
同理，含 $\overline{h}$ 的项为 $\frac{1}{2\pi}\int_{B_t(x)} \frac{h(y)}{\sqrt{t^2 - |y - x|^2}}\,dy$。利用 $|B_t(x)| = \pi t^2$ 合并写为圆盘平均，即得二维波动方程的**泊松公式（Poisson's formula）**：
$$u(t, x) = \frac{1}{2|B_t(x)|}\int_{B_t(x)} \frac{t g(y) + t\nabla g(y)\cdot(y - x) + t^2 h(y)}{\sqrt{t^2 - |y - x|^2}}\,dy \qquad (x \in \mathbb{R}^2,\ t > 0)$$
（同样要求 $g \in C^3(\mathbb{R}^2)$、$h \in C^2(\mathbb{R}^2)$ 以保证 $u \in C^2$）。

## 4. 三维与二维的核心对比：强惠更斯原理（Huygens' Principle）

对比基尔霍夫公式与泊松公式，立刻看到一个深刻现象：
- **三维（以及所有奇数维 $d \ge 3$）**：$u(t, x)$ 只依赖于球面 $\partial B_t(x)$（即 $|y - x| = t$）上的初值。如果初始扰动只集中在有界区域 $K$ 内，当时间足够大（$t > \max_{y\in K}|y - x|$）使球面 $\partial B_t(x)$ 完全越过 $K$ 后，点 $x$ 处的解立刻归零——波既有清晰的**波前**，也有清晰的**波尾**（强惠更斯原理）。
- **二维（以及所有偶数维）**：$u(t, x)$ 依赖于整个实心球 $B_t(x)$（即 $|y - x| \le t$）上的初值。波前同样以速度 $1$ 到达（$|y - x| = t$），但扰动经过后不会立即归零，而是拖着一条随时间衰减的余波（没有清晰波尾）。从降维法一眼就能看清其几何根源：**三维球面 $\partial\overline{B}_t(\overline{x})$ 垂直投影到二维平面时，覆盖的正是整个实心圆盘 $B_t(x)$**（等效于三维里一根无限长柱状波源，不同高度 $x_3$ 发出的波陆续抵达平面点 $x$）。

---

# 5.3 非齐次问题与 Duhamel 原理

现在求解带源项、零初值的非齐次波动方程：
$$\begin{cases}
u_{tt} - \Delta u = f(t, x), & t > 0,\ x \in \mathbb{R}^d, \\
u(0, x) = 0,\quad u_t(0, x) = 0, & x \in \mathbb{R}^d
\end{cases}$$
（加上齐次初值问题的解即得一般非齐次问题的完整解）。

**核心想法（为什么源项 $f$ 变成初速度 $v_t(s, x; s) = f(s, x)$？）**：把二阶方程改写为一阶时间演化方程组：
$$\partial_t \begin{bmatrix} u \\ u_t \end{bmatrix} = \begin{bmatrix} 0 & 1 \\ \Delta & 0 \end{bmatrix}\begin{bmatrix} u \\ u_t \end{bmatrix} + \begin{bmatrix} 0 \\ f \end{bmatrix}, \qquad \left.\begin{bmatrix} u \\ u_t \end{bmatrix}\right|_{t=0} = \begin{bmatrix} 0 \\ 0 \end{bmatrix}.$$
对照常微分方程常数变易法（一阶 Duhamel 原理）：在每个过去时刻 $s \in [0, t]$，外力项 $\begin{bmatrix}0\\ f(s,\cdot)\end{bmatrix}ds$ 作为瞬时初值输入系统——只给速度分量带来增量 $f(s,\cdot)\,ds$、不改变位移分量——随后按齐次波动方程从时刻 $s$ 自由演化到时刻 $t$，把所有 $s \in [0, t]$ 的贡献叠加即得解。

**定理 5.3（Duhamel 原理）**：对每个参数 $s \ge 0$，设 $v(t, x; s)$ 是从时刻 $s$ 出发的齐次波动方程解：
$$\begin{cases}
v_{tt}(t, x; s) - \Delta v(t, x; s) = 0, & t > s,\ x \in \mathbb{R}^d, \\
v(s, x; s) = 0,\quad v_t(s, x; s) = f(s, x), & x \in \mathbb{R}^d.
\end{cases}$$
若 $f$ 充分光滑（$d = 1$ 时 $f \in C^1$；$d = 2, 3$ 时 $f \in C^2$；一般维数 $f \in C^{\lfloor d/2\rfloor + 1}$），则
$$u(t, x) := \int_0^t v(t, x; s)\,ds$$
属于 $C^2(\mathbb{R}^d \times [0, \infty))$，且满足上述零初值非齐次波动方程。

**证明**：连续两次套用 Leibniz 含参积分求导法则（前置工具 3），依次代入 $v(t, x; t) = 0$ 与 $v_t(t, x; t) = f(t, x)$：
$$\begin{aligned}
\partial_t u(t, x) &= \underbrace{v(t, x; t)}_{= 0} + \int_0^t \partial_t v(t, x; s)\,ds = \int_0^t \partial_t v(t, x; s)\,ds, \\
\partial_{tt} u(t, x) &= \underbrace{\partial_t v(t, x; t)}_{= f(t, x)} + \int_0^t \partial_{tt} v(t, x; s)\,ds = f(t, x) + \int_0^t \Delta v(t, x; s)\,ds = f(t, x) + \Delta u(t, x).
\end{aligned}$$
初值 $u(0, x) = 0$ 与 $u_t(0, x) = 0$ 由积分上下限重合立得。$\square$

### 两个显式例子

1. **一维情形（$d = 1$）**：由达朗贝尔公式（定理 5.1），从 $s$ 演化时长 $t - s$ 得到 $v(t, x; s) = \frac{1}{2}\int_{x-(t-s)}^{x+(t-s)} f(s, y)\,dy$。对 $s \in [0, t]$ 积分（并作换元 $\tau = t - s$ 改写）得
   $$u(t, x) = \frac{1}{2}\int_0^t\int_{x-t+s}^{x+t-s} f(s, y)\,dy\,ds = \frac{1}{2}\int_0^t\int_{x-\tau}^{x+\tau} f(t - \tau, y)\,dy\,d\tau.$$
   点 $(t, x)$ 处的依赖域恰为时空中的倒置三角形（向后波锥）$D = \{(s, y) : 0 \le s \le t,\ |x - y| \le t - s\}$。

2. **三维情形（$d = 3$，推迟势 / retarded potential）**：由基尔霍夫公式，从 $s$ 演化时长 $t - s$ 得到
   $$v(t, x; s) = \frac{t - s}{4\pi(t - s)^2}\int_{\partial B_{t-s}(x)} f(s, y)\,dS(y) = \frac{1}{4\pi}\int_{\partial B_{t-s}(x)} \frac{f(s, y)}{t - s}\,dS(y).$$
   对 $s \in [0, t]$ 积分，作变量代换 $r = t - s$ 把同心球面积分拼成实心球 $B_t(x)$ 上的体积分：
   $$u(t, x) = \frac{1}{4\pi}\int_0^t\int_{\partial B_r(x)} \frac{f(t - r, y)}{r}\,dS(y)\,dr = \frac{1}{4\pi}\int_{B_t(x)} \frac{f\bigl(t - |y - x|, y\bigr)}{|y - x|}\,dy.$$
   右端积分称为**推迟势**：源项位于点 $y$ 处对点 $x$ 时刻 $t$ 产生影响的是更早时刻 $t - |y - x|$ 的值（信号以速度 $1$ 传播需耗时 $|y - x|$），依赖域同样为向后波锥 $D = \{(s, y) \in \mathbb{R}_+\times\mathbb{R}^3 : 0 \le s \le t,\ |x - y| \le t - s\}$。*(注意核 $\frac{1}{4\pi|y-x|}$ 正是三维拉普拉斯方程基本解 $\Phi(y - x)$；若 $f$ 不随时间变化，取 $t \to \infty$ 恰好退化回三维泊松方程的解 $u = \Phi * f$！)*

---

# 5.4 能量方法

前面 §5.1–5.3 的显式公式仅限于全空间（或极简单区域），且随着维数升高，不仅推导繁琐，还要求初值具备越来越高的光滑性。在**一般有界区域**或**任意维数**下，如何统一证明解的唯一性、有限传播速度与稳定性？

核心观察是**乘子法**：把波动方程 $u_{tt} - \Delta u = f$ 两边同时乘以 $u_t$ 并在区域上积分，用格林第一公式把 $-\Delta u\cdot u_t$ 转为 $\nabla u\cdot\nabla u_t$，两项恰好合成总能量的时间全导数：
$$u_{tt} u_t + \nabla u\cdot\nabla u_t = \frac{1}{2}\frac{d}{dt}\bigl(|u_t|^2 + |\nabla u|^2\bigr).$$
这一计算对任何维数 $d \ge 1$ 与任何光滑区域 $\Omega$ 一视同仁，完全不依赖显式解公式。

## 1. 一般有界区域初边值问题的唯一性

设 $\Omega \subset \mathbb{R}^d$ 为有界光滑区域，$T > 0$。记时空柱 $\Omega_T := \Omega \times (0, T]$ 及其初边值边界 $\partial_p\Omega_T := (\overline{\Omega}\times\{0\}) \cup (\partial\Omega\times[0, T])$。考察初边值问题
$$\begin{cases}
\Box u = f, & (t, x) \in \Omega_T, \\
u = g, & (t, x) \in \partial_p\Omega_T, \\
u_t(0, x) = h(x), & x \in \Omega.
\end{cases}$$

**定理 5.4（初边值问题唯一性）**：上述问题在 $C^2(\overline{\Omega_T})$ 中至多有一个经典解。

**证明**：设 $u_1, u_2$ 为两个经典解，令 $v := u_1 - u_2$，则 $v$ 满足齐次问题 $\Box v = 0$ 于 $\Omega_T$、$v = 0$ 于 $\partial_p\Omega_T$ 且 $v_t(0, \cdot) = 0$ 于 $\Omega$。定义总能量
$$e(t) := \frac{1}{2}\int_\Omega \bigl(|v_t(t, x)|^2 + |\nabla v(t, x)|^2\bigr)\,dx \qquad (0 \le t \le T).$$
对 $t$ 求导并用格林第一公式（注意 $v \equiv 0$ 于 $\partial\Omega\times[0, T]$ 推出 $v_t \equiv 0$ 于 $\partial\Omega\times[0, T]$，故边界积分为 $0$）：
$$e'(t) = \int_\Omega (v_{tt}v_t + \nabla v\cdot\nabla v_t)\,dx = \int_\Omega v_t(v_{tt} - \Delta v)\,dx + \int_{\partial\Omega} \frac{\partial v}{\partial\nu}v_t\,dS = 0.$$
因此 $e(t) \equiv e(0) = 0$（因 $v(0, \cdot) \equiv 0 \implies \nabla v(0, \cdot) \equiv 0$，且 $v_t(0, \cdot) \equiv 0$）。由此得 $v_t \equiv 0$ 与 $\nabla v \equiv 0$ 于 $\Omega_T$，结合初值 $v(0, \cdot) = 0$ 立得 $v \equiv 0$ 于 $\Omega_T$。$\square$

## 2. 任意维数的有限传播速度与局部能量估计

如何在**不依赖显式公式**的情况下证明任意维数 $d \ge 1$ 的波动方程都具有有限传播速度？固定 $(t_0, x_0) \in (0, \infty)\times\mathbb{R}^d$，考虑向后波锥
$$C := \{(t, x) : 0 \le t \le t_0,\ |x - x_0| \le t_0 - t\}.$$
思路是把能量积分限制在波锥于时刻 $t$ 的水平截面球 $B_{t_0-t}(x_0)$ 上，定义**局部能量**：
$$e(t) := \frac{1}{2}\int_{B_{t_0-t}(x_0)} \bigl(|u_t(t, x)|^2 + |\nabla u(t, x)|^2\bigr)\,dx \qquad (0 \le t < t_0).$$
当 $t$ 增大时，球半径 $R(t) = t_0 - t$ 以速度 $1$ 收缩，导致积分多出一个负的边界收缩项；它恰好能够完全吸收分部积分产生的边界通量项！

**命题 5.5（依赖域 / 有限传播速度）**：设 $u \in C^2(\mathbb{R}^d \times [0, \infty))$ 满足 $\Box u = 0$，且在初始底球 $\{t = 0\}\times B_{t_0}(x_0)$ 上 $u = u_t = 0$。则 $u \equiv 0$ 于向后波锥 $C$。

**证明**：对局部能量 $e(t)$ 求导。因被积函数与积分球半径 $R(t) = t_0 - t$ 同时含 $t$（$R'(t) = -1$），由二元复合求导、球积分对半径求导（前置工具 2）与格林第一公式：
$$\begin{aligned}
e'(t) &= \int_{B_{t_0-t}(x_0)} (u_{tt}u_t + \nabla u\cdot\nabla u_t)\,dx - \frac{1}{2}\int_{\partial B_{t_0-t}(x_0)} \bigl(|u_t|^2 + |\nabla u|^2\bigr)\,dS \\
&= \int_{B_{t_0-t}(x_0)} u_t\,\Box u\,dx + \int_{\partial B_{t_0-t}(x_0)} \left(\frac{\partial u}{\partial\nu}u_t - \frac{1}{2}|u_t|^2 - \frac{1}{2}|\nabla u|^2\right)dS.
\end{aligned}$$
在球面上，由 $\left|\frac{\partial u}{\partial\nu}\right| = |\nabla u\cdot\nu| \le |\nabla u|$ 及 Cauchy–Young 不等式，有
$$\left|\frac{\partial u}{\partial\nu}u_t\right| \le |\nabla u|\,|u_t| \le \frac{1}{2}|\nabla u|^2 + \frac{1}{2}|u_t|^2,$$
故边界积分处处 $\le 0$！（修正原讲义把 $-\frac{1}{2}|\nabla u|^2$ 误写为 $+|\nabla u|^2$ 的符号与系数错误。）又 $\Box u = 0$，得 $e'(t) \le 0$。结合 $e(0) = 0$ 与 $e(t) \ge 0$，必有 $e(t) \equiv 0$，故 $u_t \equiv 0$、$\nabla u \equiv 0$ 于 $C$；再由底面 $u(0, \cdot) = 0$ 即证 $u \equiv 0$ 于 $C$。$\square$

顺手把上面这行恒等式用于非齐次方程 $\Box u = f$，立刻免费得到向后波锥内的**局部能量先验估计**：

**命题 5.6（非齐次局部能量估计）**：若 $u \in C^2(\mathbb{R}^d \times [0, \infty))$ 满足 $\Box u = f$，则对任意 $0 \le t < t_0$，局部能量满足
$$e(t) \le e^{t_0}\left(e(0) + \frac{1}{2}\int_0^t\int_{B_{t_0-s}(x_0)} f^2(s, x)\,dx\,ds\right)$$
（从而自然也有不带因子 $\frac{1}{2}$ 的上界；注意内层积分区域是随时间变量 $s$ 变化的 $B_{t_0-s}(x_0)$，修正原讲义误写为固定 $B_{t_0-t}(x_0)$ 的笔误）。

**证明**：在命题 5.5 的 $e'(t)$ 恒等式中，边界积分依然 $\le 0$，只剩体积分项 $\int_{B_{t_0-t}(x_0)} u_t f\,dx$。用 Cauchy–Young 不等式 $u_t f \le \frac{1}{2}|u_t|^2 + \frac{1}{2}f^2$ 放缩：
$$e'(t) \le \int_{B_{t_0-t}(x_0)} u_t(t, x)f(t, x)\,dx \le \frac{1}{2}\int_{B_{t_0-t}(x_0)} |u_t(t, x)|^2\,dx + \frac{1}{2}\int_{B_{t_0-t}(x_0)} f^2(t, x)\,dx \le e(t) + \frac{1}{2}\int_{B_{t_0-t}(x_0)} f^2(t, x)\,dx.$$
令 $b(s) := \frac{1}{2}\int_{B_{t_0-s}(x_0)} f^2(s, x)\,dx$，套用 Gronwall 不等式（前置工具 4，取 $a = 1$）即证。$\square$

---

# 5.5 分离变量与共振现象

最后回到有界区间上的初边值问题，用**分离变量法**揭示波动方程的模态分解、它与达朗贝尔反射公式的内在一致，以及由此引出的**共振现象**与“波动方程没有最大值原理”这一根本性质。

## 1. 有界区间上的分离变量与反射公式的一致性

考虑区间 $(0, \pi)$ 上两端固定的齐次波动方程（振动弦模型）：
$$\begin{cases}
u_{tt} - u_{xx} = 0, & t > 0,\ x \in (0, \pi), \\
u(t, 0) = u(t, \pi) = 0, & t > 0, \\
u(0, x) = \phi(x),\quad u_t(0, x) = \psi(x), & x \in (0, \pi).
\end{cases}$$

**核心思路**：算子 $-\partial_{xx}$ 在区间 $(0, \pi)$ 零 Dirichlet 边界下的特征函数恰好构成正交基 $\{\sin(nx)\}_{n=1}^\infty$（特征值 $\lambda_n = n^2$）。将解按这组正交基展开为
$$u(t, x) = \sum_{n=1}^\infty T_n(t)\sin(nx),$$
空间导数 $-\partial_{xx}$ 在每个模态上自动变成乘以 $n^2$，方程解耦为无穷多个独立的简谐振动 ODE：
$$T_n''(t) + n^2 T_n(t) = 0, \qquad T_n(0) = \phi_n,\quad T_n'(0) = \psi_n,$$
其中 $\phi_n, \psi_n$ 是初值的正弦傅里叶系数：
$$\phi_n := \frac{2}{\pi}\int_0^\pi \phi(y)\sin(ny)\,dy, \qquad \psi_n := \frac{2}{\pi}\int_0^\pi \psi(y)\sin(ny)\,dy.$$
直接求解每个模态的二阶 ODE，得到（修正原讲义遗漏的 $\frac{1}{n}$ 因子）：
$$T_n(t) = \phi_n\cos(nt) + \frac{\psi_n}{n}\sin(nt), \qquad u(t, x) = \sum_{n=1}^\infty \left(\phi_n\cos(nt) + \frac{\psi_n}{n}\sin(nt)\right)\sin(nx).$$

**与达朗贝尔反射公式的等价性**：另一方面，为同时满足 $x = 0$ 与 $x = \pi$ 两端的零边值，先将 $\phi, \psi$ 奇延拓到 $(-\pi, \pi)$，再作 $2\pi$-周期延拓到全直线 $\mathbb{R}$，记为 $\Phi, \Psi$（易见 $\Phi(\pi + y) = \Phi(y - \pi) = -\Phi(\pi - y)$，故 $\Phi, \Psi$ 关于 $0$ 与 $\pi$ 均呈奇对称，从而由达朗贝尔公式给出的解自动满足 $u(t, 0) = u(t, \pi) = 0$；且它们的傅里叶级数恰好就是 $\Phi(x) = \sum_{n=1}^\infty \phi_n\sin(nx)$ 与 $\Psi(x) = \sum_{n=1}^\infty \psi_n\sin(nx)$）。由达朗贝尔公式（定理 5.1），解也可写为
$$u(t, x) = \frac{1}{2}\bigl[\Phi(x + t) + \Phi(x - t)\bigr] + \frac{1}{2}\int_{x-t}^{x+t} \Psi(y)\,dy.$$
两套表示如何逐项对接？只需两条初等积化和差恒等式（修正原讲义遗漏的 $\frac{1}{2}$ 与符号错误）：
- 对 $\phi$ 项，由 $\cos(nt)\sin(nx) = \frac{1}{2}\bigl[\sin(n(x + t)) + \sin(n(x - t))\bigr]$，逐项求和立得
  $$\sum_{n=1}^\infty \phi_n\cos(nt)\sin(nx) = \frac{1}{2}\sum_{n=1}^\infty \phi_n\bigl[\sin(n(x + t)) + \sin(n(x - t))\bigr] = \frac{1}{2}\bigl[\Phi(x + t) + \Phi(x - t)\bigr];$$
- 对 $\psi$ 项，由 $\frac{1}{n}\sin(nt)\sin(nx) = \frac{1}{2n}\bigl[\cos(n(x - t)) - \cos(n(x + t))\bigr] = \frac{1}{2}\int_{x-t}^{x+t}\sin(ny)\,dy$，逐项求和立得
  $$\sum_{n=1}^\infty \frac{\psi_n}{n}\sin(nt)\sin(nx) = \frac{1}{2}\int_{x-t}^{x+t} \left(\sum_{n=1}^\infty \psi_n\sin(ny)\right)dy = \frac{1}{2}\int_{x-t}^{x+t} \Psi(y)\,dy.$$
这表明：**驻波的傅里叶叠加（分离变量）与左右行波在两端不断反射的叠加（达朗贝尔公式）完全等价。**

## 2. 共振现象与“波动方程无最大值原理”

现在给上面的零初值、零边值振动弦加上时间周期外力 $f(t, x) = \sin(\omega t)A(x)$（频率 $\omega > 0$；若取复外力 $e^{i\omega t}A(x)$，取虚部即同）：
$$\begin{cases}
u_{tt} - u_{xx} = \sin(\omega t)A(x), & t > 0,\ x \in (0, \pi), \\
u(t, 0) = u(t, \pi) = 0,\quad u(0, x) = u_t(0, x) = 0.
\end{cases}$$
把 $A(x) = \sum_{n=1}^\infty A_n\sin(nx)$ 展开，第 $n$ 个模态 $T_n(t)$ 满足受迫简谐振动方程
$$T_n''(t) + n^2 T_n(t) = A_n\sin(\omega t), \qquad T_n(0) = T_n'(0) = 0.$$
由一维 ODE 的 Duhamel 原理（对应齐次初速度解为 $\frac{1}{n}\sin(n(t - s))$；修正原讲义遗漏的 $\frac{1}{n}$ 因子），并用积化和差 $\sin(\omega s)\sin(n(t - s)) = \frac{1}{2}\bigl[\cos((n + \omega)s - nt) - \cos((n - \omega)s - nt)\bigr]$ 直接积分：
$$\begin{aligned}
T_n(t) &= \frac{A_n}{n}\int_0^t \sin(\omega s)\sin\bigl(n(t - s)\bigr)\,ds \\
&= \frac{A_n}{2n}\int_0^t \Bigl[\cos\bigl((n + \omega)s - nt\bigr) - \cos\bigl((n - \omega)s - nt\bigr)\Bigr]\,ds \\
&= \begin{cases}
\dfrac{A_n}{n^2 - \omega^2}\left(\sin(\omega t) - \dfrac{\omega}{n}\sin(nt)\right), & \omega \ne n, \\[10pt]
\dfrac{A_n}{2n}\left(\dfrac{\sin(nt)}{n} - t\cos(nt)\right), & \omega = n.
\end{cases}
\end{aligned}$$

两类情形形成鲜明对比：
- 当外力频率 $\omega$ 避开全部固有频率 $\{1, 2, 3, \dots\}$ 时，每个模态 $T_n(t)$ 均保持一致有界；
- 当外力频率恰好等于某个固有频率 $\omega = n \in \mathbb{Z}_+$（且 $A_n \ne 0$）时，解中出现随时间线性增长的长期项 $-\frac{A_n}{2n}t\cos(nt)$，振幅在 $t \to \infty$ 时趋于无穷——这就是**共振（resonance）**。

**推论（波动方程没有最大值原理）**：一方面，上述共振例子表明，哪怕初始数据与边界数据恒为零、外力 $f$ 处处有界，解依然可以随时间无界增长；另一方面，即便对**齐次波动方程** $\Box u = 0$，最大值原理也同样不成立（例如全直线上一维齐次解取 $g \equiv 0,\ h \equiv 1$，则 $u(t, x) = t$ 无界增长，解的极值不受初边值最大模控制）。这正是 §5.4 必须用 $L^2$ 能量范数而非 $L^\infty$ 极值原理来建立波动方程唯一性与稳定性的根本原因。

---

## 全章回顾：§5.1–5.5 逻辑脉络总图

1. **§5.1（一维显式解与基本物理图景）**：$\Box = (\partial_t - \partial_x)(\partial_t + \partial_x)$ 与傅里叶变换两条路线导出达朗贝尔公式与唯一性，立见有限传播速度（麦克斯韦电磁波速 $c = (\mu_0\varepsilon_0)^{-1/2}$）与半直线反射法。
2. **§5.2（高维球面平均与降维法）**：球面平均把高维方程压成欧拉–泊松–达布方程；$d = 3$ 借 $\widetilde{U} = rU$ 化回半直线波动方程得基尔霍夫公式，$d = 2$ 借降维法投影得泊松公式，揭示三维强惠更斯原理与二维余波拖尾的几何根源。
3. **§5.3（非齐次问题）**：Duhamel 原理把持续源项化为初速度冲量的叠加，推出一维波锥积分与三维推迟势。
4. **§5.4（一般域与任意维数的能量方法）**：乘子 $u_t$ 配格林第一公式建立总能量守恒（有界域唯一性）与收缩波锥局部能量耗散（任意维数有限传播速度与 Gronwall 局部能量估计）。
5. **§5.5（模态视角与共振）**：有界区间上分离变量化为固有频率简谐振动，证明与达朗贝尔反射公式等价，并用周期外力共振说明波动方程不满足最大值原理。
