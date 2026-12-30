---
title: PDE HW6 解答
date: 2026-12-30
tags:
category: mathematics/analysis-topology/pde-note
order: 25
---

# PDE HW6 精讲与解答（佩龙方法、变分法与高频振荡弱收敛）

阅读说明：本文不预先堆砌抽象理论，而是直接从每道具体作业题出发。每题先交代它要建立什么**一般结果**、本题是其中的哪个**具体特例**，就地封装所需的极简定义与黑盒工具，再在分步解答中逐一说明每步在做什么、推广到一般情形时对应什么以及它在一般方法中的意义，同时兼顾考试改参数时的应对方式。

---

## 第 1 题：佩龙解的单调性与 $L^\infty$ 稳定性

### 原题

1. Let $\Omega$ be a bounded domain and $\varphi \in \mathcal{C}(\partial\Omega)$. Let $u_\varphi$ denote the Perron solution associated with $\varphi$, that is,
   $$u_\varphi(x) = \sup\{v(x) : v \in \mathcal{C}(\overline{\Omega}),\ v \text{ subharmonic},\ v \le \varphi \text{ on } \partial\Omega\}.$$

   **(a)** [5 points] Use the definition to show that if $\varphi \le \psi$ on $\partial\Omega$, then $u_\varphi \le u_\psi$ in $\Omega$.

   **(b)** [5 points] Show that
   $$|u_\varphi(x) - u_\psi(x)| \le \sup_{\partial\Omega}|\varphi - \psi|, \qquad \forall x \in \Omega.$$

**[Total for Question 1: 10 points]**

### 一般结果、本题特例与前置工具

**一般结果**：椭圆边值问题的**比较原理与最大模（$L^\infty$）连续依赖性**。对一大类由上下包络定义的广义解算子 $S$（包括本题的佩龙上包络解，以及 HW9 第 3 题的 Hopf–Lax 下包络解），只要 $S$ 同时满足两条结构性质——**保序性**（数据越大解越大）与**加常数平移不变性**（数据整体加常数 $C$，解也整体加 $C$），就自动关于数据满足 $L^\infty$ 非扩张稳定性 $\|S\varphi - S\psi\|_{L^\infty} \le \|\varphi - \psi\|_{L^\infty}$。

**本题特例**：任意有界域 $\Omega \subset \mathbb{R}^d$ 上拉普拉斯方程 Dirichlet 问题的佩龙解 $u_\varphi(x) = \sup_{v \in S_\varphi} v(x)$（一维原型是区间上所有端点不超过 $\varphi$ 的凸函数的上包络，即连接两端点的直线）。注意这里对边界 $\partial\Omega$ 没有任何光滑性要求。

**就地封装前置（次调和函数与弱最大值原理）**：

- 次调和函数定义：不依赖 $C^2$ 光滑性，把一维“落在任意子区间弦下方”搬到高维——$v \in C(\Omega)$ 称为次调和的，若对每个 $\overline{B} \subset \Omega$ 的开球 $B$ 及 $B$ 上调和函数 $w \in C^2(B)\cap C(\overline{B})$，只要 $v \le w$ 于 $\partial B$ 就必有 $v \le w$ 于 $B$（$C^2$ 时等价于 $\Delta v \ge 0$）。
- 次调和函数的弱最大值原理：若 $v \in C(\overline{\Omega})$ 在有界连通开集 $\Omega$ 内次调和，则 $\max_{\overline{\Omega}} v = \max_{\partial\Omega} v$。
  *(4 行自证：记 $K := \max_{\overline{\Omega}} v$、$D := \{x \in \Omega : v(x) = K\}$，则 $D$ 在 $\Omega$ 中相对闭。对任意 $x_0 \in D$ 与小闭球 $\overline{B_r(x_0)} \subset \Omega$，取 $B_r(x_0)$ 上与 $v$ 同边值的调和函数 $w$，则 $K = v(x_0) \le w(x_0) \le K$；由调和函数的球面平均值公式 $K = w(x_0) = \frac{1}{|\partial B_r|}\int_{\partial B_r} v\,dS$ 与 $v \le K$ 迫使 $v \equiv K$ 于 $\partial B_r(x_0)$，故 $D$ 也为开集。由连通性，$D = \varnothing$ 或 $D = \Omega$，无论哪种情形最大值 $K$ 都在 $\partial\Omega$ 取到。)*

### 分步解答（附每步意义与推广）

对任意 $\eta \in C(\partial\Omega)$，记容许族 $S_\eta := \{v \in C(\overline{\Omega}) : v \text{ 在 }\Omega\text{ 内次调和，且 } v \le \eta \text{ 于 }\partial\Omega\}$。

**预备步：先确认 $u_\varphi(x), u_\psi(x)$ 处处有限良定义（避免相减出现 $\infty - \infty$）。**

因 $\Omega$ 有界，$\partial\Omega$ 紧致，故 $m := \min_{\partial\Omega}\eta$ 与 $M := \max_{\partial\Omega}\eta$ 均有限。常函数 $m$ 次调和且在边界上 $\le \eta$，故 $m \in S_\eta$，得 $u_\eta(x) \ge m$；另一方面，对任意 $v \in S_\eta$，由次调和函数的弱最大值原理有 $v(x) \le \max_{\partial\Omega} v \le M$，取上确界得 $u_\eta(x) \le M$。因此 $m \le u_\eta(x) \le M$ 处处有限。

*(意义与推广：一切用 $\sup$ 或 $\inf$ 定义的广义解在作差或做代数运算前，都必须先借常函数下界与最大值原理确认有限性。)*

**（a）由容许族包含关系导出单调性。**

设 $\varphi \le \psi$ 于 $\partial\Omega$。对任意 $v \in S_\varphi$，在 $\partial\Omega$ 上有 $v \le \varphi \le \psi$，故 $v \in S_\psi$，即 $S_\varphi \subset S_\psi$。在大集合上取上确界不减，于是对一切 $x \in \Omega$ 有
$$u_\varphi(x) = \sup_{v \in S_\varphi} v(x) \le \sup_{v \in S_\psi} v(x) = u_\psi(x).$$

*(意义与推广：这是椭圆方程**比较原理**在无正则性假设下的最纯粹形态——边值越大，容许次解族越宽，上包络自然越大。)*

**（b）先证加常数平移不变性，再双向夹逼得出 $L^\infty$ 稳定性。**

记 $M := \sup_{\partial\Omega}|\varphi - \psi| < \infty$。先证对任意 $\eta \in C(\partial\Omega)$ 与常数 $C \in \mathbb{R}$ 均有 $u_{\eta + C}(x) = u_\eta(x) + C$（$\forall x \in \Omega$）。

关键事实是**加减常数 $C$ 保持次调和性**：若 $v$ 次调和且某球 $B$ 上的调和函数 $w$ 满足 $w \ge v + C$ 于 $\partial B$，则调和函数 $w - C$ 满足 $w - C \ge v$ 于 $\partial B$，由 $v$ 次调和得 $w - C \ge v$ 于 $B$，即 $w \ge v + C$ 于 $B$。因此
$$v \in S_{\eta + C} \iff v \in C(\overline{\Omega})\text{ 次调和且 } v \le \eta + C \text{ 于 }\partial\Omega \iff v - C \in S_\eta.$$
令 $w := v - C$，当 $v$ 遍历 $S_{\eta + C}$ 时 $w$ 恰好遍历 $S_\eta$，于是
$$u_{\eta + C}(x) = \sup_{v \in S_{\eta + C}} v(x) = \sup_{w \in S_\eta}\bigl(w(x) + C\bigr) = u_\eta(x) + C.$$

现在用 $M$ 作上下夹逼：在 $\partial\Omega$ 上有 $\varphi \le \psi + M$ 与 $\psi \le \varphi + M$。对第一式依次套用（a）的保序性与加常数平移不变性，得
$$u_\varphi(x) \le u_{\psi + M}(x) = u_\psi(x) + M \implies u_\varphi(x) - u_\psi(x) \le M \qquad (\forall x \in \Omega).$$
交换 $\varphi, \psi$ 对称得 $u_\psi(x) - u_\varphi(x) \le M$。合并即证
$$|u_\varphi(x) - u_\psi(x)| \le \sup_{\partial\Omega}|\varphi - \psi|, \qquad \forall x \in \Omega. \quad \square$$

*(意义与推广：加常数不变性之所以成立，根源在于拉普拉斯算子 $-\Delta(u + C) = -\Delta u$ 不含零阶项。若推广到含正零阶项的方程 $-\Delta u + cu = 0$（$c > 0$），加正数 $M$ 虽不再保持等式，但正数 $M$ 是超解，依然给出 $u_{\psi + M} \le u_\psi + M$，同一夹逼法仍能推出 $L^\infty$ 稳定性；本步结构与 HW9 第 3 题完全一致。)*

---

## 第 2 题：无界区域上屏蔽泊松方程 $-\Delta u + cu = f$ 的变分原理

### 原题

2. Let $\Omega \subset \mathbb{R}^d$ be any domain (not necessarily bounded). Let $f \in L^2(\Omega) \cap \mathcal{C}(\Omega)$ and $c > 0$. Define
   $$J[u] = \int_\Omega \left[\frac{1}{2}|\nabla u|^2 + \frac{c}{2}u^2 - fu\right] dx, \qquad u \in H^1(\Omega).$$

   **(a)** [5 points] By computing $\left.\dfrac{d}{d\varepsilon}\right|_{\varepsilon=0} J[u_* + \varepsilon v]$ for any $v \in \mathcal{C}_c^\infty(\Omega)$, show that if $u_* \in \mathcal{C}_0^2(\Omega)$ minimizes $J[u]$ in $H_0^1(\Omega)$, then $u_*$ is a classical solution to
   $$-\Delta u + cu = f, \quad x \in \Omega, \qquad u|_{\partial\Omega} = 0.$$

   **(b)** [5 points] Suppose $u_*$ is a classical solution of the problem above. Show that
   $$J[v] - J[u_*] = \frac{1}{2}\int_\Omega \bigl(|\nabla(v - u_*)|^2 + c|v - u_*|^2\bigr)\,dx \ge 0.$$
   Conclude that $u_*$ is the unique minimizer of $J$.

   **(c)** [10 points] Show that
   $$J[v] \ge \frac{1}{2}\|\nabla v\|_{L^2(\Omega)}^2 + \frac{c}{4}\|v\|_{L^2(\Omega)}^2 - \frac{1}{c}\|f\|_{L^2(\Omega)}^2.$$
   Note that you should not use the Poincaré inequality because $\Omega$ is not assumed to be bounded.

**[Total for Question 2: 20 points]**

### 一般结果、本题特例与前置工具

**一般结果**：**二阶线性对称椭圆方程的 Dirichlet 变分原理**。对一般对称一致椭圆算子 $Lu = -\operatorname{div}(A\nabla u) + cu$（$c > 0$），求解边值问题 $Lu = f,\ u|_{\partial\Omega} = 0$ 等价于在 $H_0^1(\Omega)$ 上极小化二次能量泛函 $J[u] = \frac{1}{2}B[u, u] - (f, u)_{L^2}$，而且 $J$ 具有两项核心结构性质：（b）二次项严格正定（保证极小化子唯一），（c）泛函具备 $H^1$ 强制性下界（保证极小化序列有界，是变分直接法证明弱解存在性的第一步）。

**本题特例**：取最简单的常系数主部 $A = I$，即 $-\Delta u + cu = f$，特别之处在于**不假设 $\Omega$ 有界或边界光滑**——因此不能使用有界域上的 Poincaré 不等式，也不能对一般函数直接写边界积分；但正零阶项 $\frac{c}{2}\|u\|_{L^2}^2$（$c > 0$）本身就补足了 $L^2$ 控制。

**就地封装前置（三个函数空间与两条分析工具）**：

- 空间接口：$C_c^\infty(\Omega)$ 为支集紧含于 $\Omega$ 内的光滑函数；$C_0^2(\Omega)$ 为 $\Omega$ 内 $C^2$ 且边界处趋于 $0$ 的函数；$H_0^1(\Omega) := \overline{C_c^\infty(\Omega)}^{\|\cdot\|_{H^1(\Omega)}}$（$\|u\|_{H^1}^2 = \|u\|_{L^2}^2 + \|\nabla u\|_{L^2}^2$），本题唯一用到的接口是**稠密性**：任意 $w \in H_0^1(\Omega)$ 均可被序列 $\varphi_n \in C_c^\infty(\Omega)$ 在 $H^1$ 范数下逼近（$\|\varphi_n - w\|_{L^2} \to 0$ 且 $\|\nabla\varphi_n - \nabla w\|_{L^2} \to 0$）。
- 任意区域上的紧支分部积分：对 $u_* \in C^2(\Omega)$ 与 $v \in C_c^\infty(\Omega)$，将 $v\nabla u_*$ 在紧支集外零延拓到 $\mathbb{R}^d$，在包住支集的大长方体 $[-R, R]^d$ 上对 $\operatorname{div}(v\nabla u_*) = \nabla v\cdot\nabla u_* + v\Delta u_*$ 逐坐标积分，边界项恒为零，立得 $\int_\Omega \nabla u_*\cdot\nabla v\,dx = -\int_\Omega (\Delta u_*)v\,dx$（完全不需要 $\Omega$ 有界或边界光滑）。
- 变分法基本引理：若连续函数 $\varphi \in C(\Omega)$ 对一切 $v \in C_c^\infty(\Omega)$ 满足 $\int_\Omega \varphi v\,dx = 0$，则 $\varphi \equiv 0$（反证：若 $\varphi(x_0) > 0$，在 $\varphi \ge \eta_0 > 0$ 的小球内取非负非零光滑隆起函数 $v \in C_c^\infty(B_\delta(x_0))$ 即得 $\int \varphi v > 0$ 矛盾）。

### 分步解答（附每步意义与推广）

*(注：泛函 $J$ 作用在 $H_0^1(\Omega)$ 上，故（a）（b）中的 $u_*$ 均属于 $C_0^2(\Omega) \cap H_0^1(\Omega)$。)*

**（a）一阶变分 $\to$ 紧支分部积分 $\to$ 变分法基本引理（由极小化子推出 PDE）。**

先展开二次泛函求一阶变分：由 $u_* \in C_0^2(\Omega)$ 已满足零边界条件 $u_*|_{\partial\Omega} = 0$。任取 $v \in C_c^\infty(\Omega) \subset H_0^1(\Omega)$，对一切 $\varepsilon \in \mathbb{R}$ 有 $u_* + \varepsilon v \in H_0^1(\Omega)$，直接展开得
$$\begin{aligned}
J[u_* + \varepsilon v]
&= \int_\Omega \left[\frac{1}{2}|\nabla u_* + \varepsilon\nabla v|^2 + \frac{c}{2}(u_* + \varepsilon v)^2 - f(u_* + \varepsilon v)\right] dx \\
&= J[u_*] + \varepsilon\int_\Omega \bigl(\nabla u_*\cdot\nabla v + c u_* v - f v\bigr)\,dx + \frac{\varepsilon^2}{2}\int_\Omega \bigl(|\nabla v|^2 + c v^2\bigr)\,dx.
\end{aligned}$$
因 $u_*$ 在 $H_0^1(\Omega)$ 中极小化 $J$，关于 $\varepsilon$ 的二次函数在 $\varepsilon = 0$ 取极小，故一次项系数必为零：
$$0 = \left.\frac{d}{d\varepsilon}\right|_{\varepsilon=0} J[u_* + \varepsilon v] = \int_\Omega \bigl(\nabla u_*\cdot\nabla v + c u_* v - f v\bigr)\,dx.$$

再把导数从测试函数 $v$ 搬回 $u_*$ 并去掉测试函数：因 $u_* \in C^2(\Omega)$ 且 $v \in C_c^\infty(\Omega)$ 紧支，套用紧支分部积分得 $\int_\Omega \nabla u_*\cdot\nabla v\,dx = -\int_\Omega (\Delta u_*)v\,dx$，于是
$$\int_\Omega \bigl(-\Delta u_* + c u_* - f\bigr)v\,dx = 0, \qquad \forall v \in C_c^\infty(\Omega).$$
因 $-\Delta u_* + c u_* - f \in C(\Omega)$，由变分法基本引理立得 $-\Delta u_* + c u_* = f$ 于 $\Omega$，配 $u_*|_{\partial\Omega} = 0$ 即为经典解。$\square$

*(意义与推广：这正是从任意变分泛函 $\int_\Omega F(x, u, \nabla u)\,dx$ 推导 **Euler–Lagrange 方程**的标准三拍——一阶变分得到方程的弱形式，紧支分部积分把导数移回未知函数（避开边界正则性问题），变分法基本引理把积分等式还原为逐点 PDE。)*

**（b）同一二次展开 + $H_0^1$ 稠密逼近（由 PDE 推出唯一极小化子）。**

设 $u_* \in C_0^2(\Omega) \cap H_0^1(\Omega)$ 为经典解。任取竞争函数 $v \in H_0^1(\Omega)$，记扰动 $w := v - u_* \in H_0^1(\Omega)$，在（a）的二次展开中取 $\varepsilon = 1$：
$$J[v] - J[u_*] = \int_\Omega \bigl(\nabla u_*\cdot\nabla w + c u_* w - f w\bigr)\,dx + \frac{1}{2}\int_\Omega \bigl(|\nabla w|^2 + c|w|^2\bigr)\,dx.$$

接下来证明一次项为零：注意 $w \in H_0^1(\Omega)$ 未必紧支，不能直接分部积分；利用 $C_c^\infty(\Omega)$ 在 $H_0^1(\Omega)$ 中的稠密性，取序列 $\varphi_n \in C_c^\infty(\Omega)$ 使 $\|\varphi_n - w\|_{L^2} \to 0$ 且 $\|\nabla\varphi_n - \nabla w\|_{L^2} \to 0$。对每个 $\varphi_n$，由紧支分部积分及 $-\Delta u_* + c u_* = f$ 有
$$\int_\Omega \bigl(\nabla u_*\cdot\nabla\varphi_n + c u_*\varphi_n - f\varphi_n\bigr)\,dx = \int_\Omega \bigl(-\Delta u_* + c u_* - f\bigr)\varphi_n\,dx = 0.$$
再对差值用 Cauchy–Schwarz 不等式控制：
$$\begin{aligned}
&\left|\int_\Omega \bigl(\nabla u_*\cdot\nabla(\varphi_n - w) + (c u_* - f)(\varphi_n - w)\bigr)\,dx\right| \\
&\le \|\nabla u_*\|_{L^2}\|\nabla(\varphi_n - w)\|_{L^2} + \|c u_* - f\|_{L^2}\|\varphi_n - w\|_{L^2} \longrightarrow 0.
\end{aligned}$$
令 $n \to \infty$ 知一次项为零，代回二次展开立得
$$J[v] - J[u_*] = \frac{1}{2}\int_\Omega \bigl(|\nabla(v - u_*)|^2 + c|v - u_*|^2\bigr)\,dx \ge 0.$$

由此 $u_*$ 是极小化子；若另有 $v \in H_0^1(\Omega)$ 满足 $J[v] = J[u_*]$，因两项非负且 $c > 0$，直接迫使 $\|v - u_*\|_{L^2}^2 = 0$，即 $v = u_*$（在 $H_0^1(\Omega)$ 中唯一）。$\square$

*(意义与推广：一般地，对任意对称二次泛函 $J[u] = \frac{1}{2}B[u, u] - \ell(u)$，都有精确分解 $J[u_* + w] - J[u_*] = (\text{弱形式残差}) + \frac{1}{2}B[w, w]$。只要 $B$ 严格正定，弱解自动是唯一全局极小化子；而在一般无界域上，正是 $c > 0$ 取代 Poincaré 不等式保证了 $B[w, w] = 0 \implies w = 0$。)*

**（c）用带参 Cauchy–Young 划出部分 $L^2$ 项吸收源项（导出强制性下界）。**

写出 $J[v] = \frac{1}{2}\|\nabla v\|_{L^2}^2 + \frac{c}{2}\|v\|_{L^2}^2 - \int_\Omega f v\,dx$。目标是保住 $\frac{c}{4}\|v\|_{L^2}^2$，即从现有的 $\frac{c}{2}\|v\|_{L^2}^2$ 里划出份额 $\delta = \frac{c}{4}$ 去吸收交叉项 $\int_\Omega fv\,dx$。套用带参数 Cauchy–Young 不等式 $|ab| \le \delta a^2 + \frac{1}{4\delta}b^2$（取 $\delta = \frac{c}{4}$）：
$$f(x)v(x) \le |f(x)|\,|v(x)| \le \frac{c}{4}|v(x)|^2 + \frac{1}{4\cdot(c/4)}|f(x)|^2 = \frac{c}{4}|v(x)|^2 + \frac{1}{c}|f(x)|^2.$$
在 $\Omega$ 上积分得 $\int_\Omega f v\,dx \le \frac{c}{4}\|v\|_{L^2}^2 + \frac{1}{c}\|f\|_{L^2}^2$，代回 $J[v]$ 即证：
$$\begin{aligned}
J[v] &\ge \frac{1}{2}\|\nabla v\|_{L^2(\Omega)}^2 + \frac{c}{2}\|v\|_{L^2(\Omega)}^2 - \left(\frac{c}{4}\|v\|_{L^2(\Omega)}^2 + \frac{1}{c}\|f\|_{L^2(\Omega)}^2\right) \\
&= \frac{1}{2}\|\nabla v\|_{L^2(\Omega)}^2 + \frac{c}{4}\|v\|_{L^2(\Omega)}^2 - \frac{1}{c}\|f\|_{L^2(\Omega)}^2. \quad \square
\end{aligned}$$

*(意义与推广：这是椭圆变分法证明**能量有下界且极小化序列在 $H_0^1$ 一致有界**（强制性）的通用操作。在有界域且 $c = 0$ 的经典泊松方程 $-\Delta u = f$ 中，缺少 $\frac{c}{2}\|v\|^2$ 时需先用 Poincaré 不等式把一部分 $\|\nabla v\|^2$ 换成 $\|v\|^2$ 再做同样的吸收；本题无界但 $c > 0$，直接从 $\frac{c}{2}\|v\|^2$ 划出份额即可。考试若把目标中的 $\frac{c}{4}$ 改为其他正系数 $\alpha < \frac{c}{2}$，只需令 $\delta = \frac{c}{2} - \alpha$，右端常数自动变为 $\frac{1}{4\delta}\|f\|_{L^2}^2$。)*

---

## 第 3 题：一维弧长泛函的凸性与 Euler–Lagrange 方程

### 原题

3. Let $a, b \in \mathbb{R}$. Consider the variational problem $\inf I[u]$ where
   $$I[u] := \int_0^1 \sqrt{1 + |u'(x)|^2}\,dx, \qquad u \in \mathcal{C}^1[0, 1],\ u(0) = a,\ u(1) = b.$$

   **(a)** [5 points] Show that $I[\cdot]$ is convex, that is, $I[\lambda u + (1 - \lambda)v] \le \lambda I[u] + (1 - \lambda)I[v]$ for $\lambda \in (0, 1)$.

   **(b)** [5 points] Compute the first variation of $I$ and solve the Euler–Lagrange equation.
   *Hint:* the solution is a straight line!

**[Total for Question 3: 10 points]**

### 一般结果与本题特例

**一般结果**：**一维纯梯度型非线性变分问题 $I[u] = \int_\alpha^\beta \Phi(u'(x))\,dx$（固定两端点）的凸性判别与直线极值定理**。只要标量被积函数 $\Phi(p)$ 严格凸（$\Phi''(p) > 0$），则泛函 $I$ 严格凸，任何满足 Euler–Lagrange 方程的驻点必为唯一全局极小化子；而且因为拉格朗日量不显含 $u$（循环坐标），Euler–Lagrange 方程自动积出第一积分 $\Phi'(u'(x)) \equiv C$，再由 $\Phi'$ 严格递增立刻反解出 $u'(x) \equiv k$——**极小化子永远是连接端点的直线**！

**本题特例**：区间 $[0, 1]$，弧长密度 $\Phi(p) = \sqrt{1 + p^2}$，几何上即“平面上两点之间直线段最短”。

### 分步解答（附每步意义与推广）

**（a）检验标量核 $\Phi''(p) > 0$，利用求导线性性逐点推出泛函凸性。**

记 $\Phi(p) := \sqrt{1 + p^2}$（$p \in \mathbb{R}$），求导得
$$\Phi'(p) = \frac{p}{\sqrt{1 + p^2}}, \qquad \Phi''(p) = \frac{\sqrt{1 + p^2} - \frac{p^2}{\sqrt{1 + p^2}}}{1 + p^2} = \frac{1}{(1 + p^2)^{3/2}} > 0.$$
故 $\Phi$ 在 $\mathbb{R}$ 上严格凸。对任意容许函数 $u, v \in C^1[0, 1]$ 与 $\lambda \in (0, 1)$，因 $(\lambda u + (1 - \lambda)v)' = \lambda u' + (1 - \lambda)v'$，对每个 $x \in [0, 1]$ 套用 $\Phi$ 的凸性：
$$\begin{aligned}
\sqrt{1 + \bigl|\lambda u'(x) + (1 - \lambda)v'(x)\bigr|^2}
&= \Phi\bigl(\lambda u'(x) + (1 - \lambda)v'(x)\bigr) \\
&\le \lambda\Phi\bigl(u'(x)\bigr) + (1 - \lambda)\Phi\bigl(v'(x)\bigr).
\end{aligned}$$
两边在 $[0, 1]$ 上积分，即得 $I[\lambda u + (1 - \lambda)v] \le \lambda I[u] + (1 - \lambda)I[v]$。$\square$

*(意义与推广：推广到一般高维非线性梯度泛函 $\int_\Omega L(\nabla u)\,dx$（例如极小曲面 $L(p) = \sqrt{1 + |p|^2}$ 或 $p$-Dirichlet 能量 $\frac{1}{p}|p|^p$），同样只需检验 $L(p)$ 的 Hessian 矩阵 $D^2 L(p)$ 半正定/正定，泛函凸性便逐点积分立得。)*

**（b）计算一阶变分、导出 Euler–Lagrange 方程并用 $\Phi'$ 的单调性反解直线。**

第一步求一阶变分：任取保持端点不变的扰动 $v \in C^1[0, 1]$ 且 $v(0) = v(1) = 0$（包含一切 $v \in C_c^\infty(0, 1)$），则对一切 $\varepsilon \in \mathbb{R}$ 有 $u + \varepsilon v$ 仍满足端点条件。因 $F(\varepsilon, x) := \sqrt{1 + (u'(x) + \varepsilon v'(x))^2}$ 关于 $\varepsilon$ 的偏导数 $\frac{(u' + \varepsilon v')v'}{\sqrt{1 + (u' + \varepsilon v')^2}}$ 在 $[-1, 1]\times[0, 1]$ 上连续，求导可移入积分号内，得一阶变分：
$$\left.\frac{d}{d\varepsilon}\right|_{\varepsilon=0} I[u + \varepsilon v] = \int_0^1 \frac{u'(x)}{\sqrt{1 + |u'(x)|^2}}\,v'(x)\,dx.$$

第二步化为 Euler–Lagrange 方程并求解：令一阶变分为零。在 $u \in C^2[0, 1]$ 下，对一切 $v \in C_c^\infty(0, 1)$ 分部积分（端点处 $v = 0$ 消去边界项）：
$$-\int_0^1 \frac{d}{dx}\!\left(\frac{u'(x)}{\sqrt{1 + |u'(x)|^2}}\right)v(x)\,dx = 0, \qquad \forall v \in C_c^\infty(0, 1).$$
由变分法基本引理（见第 2 题前置）得 Euler–Lagrange 方程：
$$\frac{d}{dx}\!\left(\frac{u'(x)}{\sqrt{1 + |u'(x)|^2}}\right) = 0 \qquad \left(\text{展开即 } \frac{u''(x)}{(1 + |u'(x)|^2)^{3/2}} = 0 \iff u''(x) = 0\right).$$
由此 $\Phi'(u'(x)) \equiv C \in (-1, 1)$ 为常数；因（a）已证 $\Phi''(p) > 0$，$\Phi'$ 严格递增，唯一反解出 $u'(x) \equiv k$ 为常数。积分并代入 $u(0) = a,\ u(1) = b$ 得唯一解
$$u(x) = a + (b - a)x, \qquad x \in [0, 1].$$

*(意义与推广：这里可补充两点通用技巧。第一，若不事先假定 $u \in C^2[0, 1]$ 而只设 $u \in C^1[0, 1]$，记 $\psi := \Phi'(u') \in C[0, 1]$ 与均值 $\overline{\psi} := \int_0^1 \psi$，直接构造容许测试函数 $v(x) := \int_0^x (\psi - \overline{\psi})\,ds$（满足 $v(0) = v(1) = 0$），代入一阶变分 $\int_0^1 \psi v' = 0$ 即得 $\int_0^1 (\psi - \overline{\psi})^2 = 0 \implies \psi \equiv \overline{\psi}$ 为常数（此即 du Bois-Reymond 引理）。第二，验证直线确实是全局极小化子只需两行：由 $\Phi$ 严格凸有 $\Phi(w') \ge \Phi(u') + \Phi'(u')(w' - u')$，积分后因 $\Phi'(u') \equiv C$ 且 $\int_0^1 (w' - u')\,dx = 0$，立得 $I[w] \ge I[u]$！)* $\square$

---

## 第 4 题：高频振荡积分的极限（Riemann–Lebesgue 引理与方波弱收敛）

### 原题

4. Let $f \in \mathcal{C}[0, 1]$.

   **(a)** [5 points] Show that
   $$\lim_{n\to\infty}\int_0^1 f(x)\sin(nx)\,dx = 0.$$
   *Hint:* first prove it for $f \in \mathcal{C}^1[0, 1]$ using integration by parts, then use approximation.

   **(b)** [5 points] Let
   $$u_n(x) = \begin{cases} 1, & x \in \bigl(k/n, (k + 1/2)/n\bigr),\ k = 0, 1, \dots, n - 1, \\ 0, & \text{elsewhere}. \end{cases}$$
   Show that
   $$\lim_{n\to\infty}\int_0^1 f(x)u_n(x)\,dx = \frac{1}{2}\int_0^1 f(x)\,dx.$$
   *Remark:* one can use this to derive $u_n \rightharpoonup \frac{1}{2}$ in $L^2(0, 1)$.

**[Total for Question 4: 10 points]**

### 一般结果与本题特例

**一般结果**：**周期高频振荡函数的弱收敛定理（平均值原理）**。设 $p(y)$ 是周期为 $T$ 的有界可测函数，其一个周期上的平均值为 $\overline{p} := \frac{1}{T}\int_0^T p(y)\,dy$。当频率趋于无穷时，缩放列 $p_n(x) := p(nx)$ 虽不逐点收敛也不在 $L^2$ 中强收敛（除非 $p$ 为常数），但在与任意固定函数 $f \in L^2$ 积分时正负偏差自动平均抵消，在 $L^2$ 中**弱收敛**到常数 $\overline{p}$：
$$\lim_{n\to\infty}\int_a^b f(x)p(nx)\,dx = \overline{p}\int_a^b f(x)\,dx.$$
这是理解变分法与均匀化中“弱收敛不保范数、振荡能量在极限中消失”的核心原型。

**本题特例**：（a）光滑零均值正弦波 $\sin(nx)$（$\overline{p} = 0$，即经典 **Riemann–Lebesgue 引理**）；（b）占空比为 $\frac{1}{2}$ 的分段常数周期方波 $u_n$（$\overline{p} = \frac{1}{2}$），且测试函数先限制在连续函数 $f \in C[0, 1]$ 上。两问正好分别示范处理高频振荡积分的**两大标准模板**。

### 分步解答（附每步意义与推广）

**（a）模板一：对光滑函数分部积分提 $\frac{1}{n}$ + Weierstrass 稠密逼近（$\varepsilon/2$ 拆项）。**

第一步，先对 $g \in C^1[0, 1]$ 证明：利用 $\sin(nx) = \frac{d}{dx}\left(-\frac{\cos(nx)}{n}\right)$ 分部积分一次，把高频因子化作 $\frac{1}{n}$ 提到积分外：
$$\int_0^1 g(x)\sin(nx)\,dx = \left[-g(x)\frac{\cos(nx)}{n}\right]_0^1 + \frac{1}{n}\int_0^1 g'(x)\cos(nx)\,dx.$$
由 $|\cos(nx)| \le 1$ 放缩得
$$\left|\int_0^1 g(x)\sin(nx)\,dx\right| \le \frac{|g(1)| + |g(0)| + \int_0^1 |g'(x)|\,dx}{n} \longrightarrow 0 \qquad (n \to \infty).$$

*(意义与推广：光滑高频零均值函数 $\sin(nx)$ 的原函数振幅只有 $O(n^{-1})$，分部积分正是通过求原函数把这个 $n^{-1}$ 榨出来。推广到任意零均值有界周期函数 $p(nx)$ 时，其原函数 $P_n(x) = \frac{1}{n}\int_0^{nx} p(y)\,dy$ 同样满足 $|P_n| \le \frac{C}{n}$，分部积分完全照搬！)*

第二步，用 Weierstrass 逼近推广到一般 $f \in C[0, 1]$：任取 $\varepsilon > 0$。由 Weierstrass 多项式逼近定理，存在多项式 $g \in C^1[0, 1]$ 使 $\sup_{x \in [0, 1]}|f(x) - g(x)| < \frac{\varepsilon}{2}$。拆成 $(f - g) + g$ 并利用一致界 $|\sin(nx)| \le 1$：
$$\begin{aligned}
\left|\int_0^1 f(x)\sin(nx)\,dx\right|
&\le \int_0^1 |f(x) - g(x)|\,|\sin(nx)|\,dx + \left|\int_0^1 g(x)\sin(nx)\,dx\right| \\
&< \frac{\varepsilon}{2} + \left|\int_0^1 g(x)\sin(nx)\,dx\right|.
\end{aligned}$$
由第一步，存在 $N$ 使对一切 $n \ge N$ 第二项 $< \frac{\varepsilon}{2}$，从而总和 $< \varepsilon$。由 $\varepsilon > 0$ 任意即证 $\lim_{n\to\infty}\int_0^1 f(x)\sin(nx)\,dx = 0$。$\square$

*(意义与推广：这一步背后的泛函分析通则是——**只要序列 $\{p_n\}$ 一致有界，在稠密子集（如 $C^1$ 或 $C_c^\infty$）上证出的弱收敛就能通过 $\varepsilon/2$ 拆项自动延拓到整个空间（如 $C[0, 1]$ 或 $L^2(0, 1)$）**。)*

**（b）模板二：减去均值 + 微周期内左右半段平移配对 + 一致连续性。**

第一步，减去目标极限并按周期配对：将 $[0, 1]$ 分为 $n$ 个周期，第 $k$ 个周期平分为左半段 $I_k^- := [\frac{k}{n}, \frac{k + 1/2}{n}]$ 与右半段 $I_k^+ := [\frac{k + 1/2}{n}, \frac{k + 1}{n}]$（$k = 0, \dots, n - 1$）。因 $u_n - \frac{1}{2}$ 在 $I_k^-$ 内部取 $+\frac{1}{2}$、在 $I_k^+$ 内部取 $-\frac{1}{2}$（有限个端点不影响积分），有
$$\int_0^1 f(x)u_n(x)\,dx - \frac{1}{2}\int_0^1 f(x)\,dx = \frac{1}{2}\sum_{k=0}^{n-1}\left(\int_{I_k^-} f(x)\,dx - \int_{I_k^+} f(x)\,dx\right).$$
对每个右半段作平移换元 $y = x + \frac{1}{2n}$，合并到左半段：
$$\int_{I_k^-} f(x)\,dx - \int_{I_k^+} f(y)\,dy = \int_{k/n}^{(k + 1/2)/n} \left(f(x) - f\!\left(x + \frac{1}{2n}\right)\right) dx.$$

第二步，用紧区间一致连续性一致压小差值：任取 $\varepsilon > 0$。因 $f \in C[0, 1]$ 在紧区间上一致连续，存在 $\delta > 0$ 使 $|x - y| < \delta \implies |f(x) - f(y)| < \varepsilon$。取 $N > \frac{1}{2\delta}$，则对一切 $n \ge N$ 有 $\frac{1}{2n} < \delta$，从而
$$\begin{aligned}
\left|\int_0^1 f(x)u_n(x)\,dx - \frac{1}{2}\int_0^1 f(x)\,dx\right|
&\le \frac{1}{2}\sum_{k=0}^{n-1}\int_{k/n}^{(k + 1/2)/n} \left|f(x) - f\!\left(x + \frac{1}{2n}\right)\right| dx \\
&< \frac{1}{2}\cdot n\cdot\frac{1}{2n}\cdot\varepsilon = \frac{\varepsilon}{4} < \varepsilon.
\end{aligned}$$
由 $\varepsilon > 0$ 任意即证 $\lim_{n\to\infty}\int_0^1 f(x)u_n(x)\,dx = \frac{1}{2}\int_0^1 f(x)\,dx$。$\square$

*(意义与推广：这是处理分段常数或不光滑周期函数的最直接模板——在每个长为 $\frac{1}{n}$ 的微周期里，$f$ 几乎是常数，把振荡函数减去平均值后的零积分抵消暴露出来。考试若改成任意占空比 $\alpha \in (0, 1)$ 或一般 $1$-周期函数 $p(nx)$，只需在每个微周期 $I_k = [\frac{k}{n}, \frac{k+1}{n}]$ 里把 $f(x)$ 拆成 $f(\frac{k}{n}) + \bigl(f(x) - f(\frac{k}{n})\bigr)$：常数项乘 $(p(nx) - \overline{p})$ 在 $I_k$ 上精确积分为 $0$，余项同样由一致连续性压成 $O(\varepsilon)$！)*

*(附注——由（b）推出 $u_n \rightharpoonup \frac{1}{2}$ 于 $L^2(0, 1)$：与（a）第二步的稠密延拓原理完全一致——对任意 $h \in L^2(0, 1)$，由 $C[0, 1]$ 在 $L^2(0, 1)$ 中稠密取 $f \in C[0, 1]$ 使 $\|h - f\|_{L^2} < \varepsilon$，配合一致界 $\|u_n - \frac{1}{2}\|_{L^2} = \frac{1}{2}$ 与 Cauchy–Schwarz 得误差项 $\le \frac{\varepsilon}{2}$，再对 $f$ 用（b）即可。顺带算出 $\|u_n\|_{L^2}^2 = \frac{1}{2} > \frac{1}{4} = \|\frac{1}{2}\|_{L^2}^2$，直观展示了弱收敛下范数平方会因高频振荡被抹平而严格下降。)*
