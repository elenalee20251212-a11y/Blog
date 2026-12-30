---
title: PDE HW6 解答
date: 2026-12-30
tags:
category: mathematics/analysis-topology/pde-note
order: 25
---

# PDE HW6 精讲与解答（佩龙方法、变分法与弱收敛）

**定位与预设基础**：本文完全独立，假设读者熟悉微积分（散度定理、分部积分、闭区间上连续函数的一致连续性）与基本实分析（$L^2$ 空间、Cauchy–Schwarz 不等式、Weierstrass 多项式逼近定理），**不预设读过第四章讲义**。下文先将全部所需定义、直观与核心工具封装为三个干净黑盒，再逐题给出完整、便于理解和临场复推的解答。

---

## 核心前置工具（干净黑盒）

### 工具 1：佩龙方法中的次调和函数与上包络（第 1 题）

考虑有界区域 $\Omega \subset \mathbb{R}^d$ 上的拉普拉斯方程 Dirichlet 问题 $\Delta u = 0$（于 $\Omega$）、$u = \varphi \in C(\partial\Omega)$（于 $\partial\Omega$）。

**记忆直观（从一维凸函数上包络到高维球比较）**：在一维区间 $(a, b)$ 上，调和函数（$u'' = 0$）是直线，而满足 $v'' \ge 0$ 的凸函数满足“在任意子区间上都垂在连接两端点的弦下方”；所有在端点处不超过 $\varphi$ 的连续凸函数的逐点上确界，恰好就是连接两端点的直线解。推广到高维时，虽然我们不会在一般区域 $\Omega$ 上直接解拉普拉斯方程，但已经会用球泊松公式在**任意闭球 $\overline{B} \subset \Omega$** 上求解。把“落在任意子区间的弦下方”替换成“落在任意闭球的调和函数下方”，就得到无需 $C^2$ 光滑性的定义：

**定义（次调和函数）**：设 $v \in C(\Omega)$。若对每个满足 $\overline{B} \subset \Omega$ 的开球 $B$，以及每个在 $B$ 内调和的函数 $w \in C^2(B)\cap C(\overline{B})$，只要 $v \le w$ 于 $\partial B$ 就必有 $v \le w$ 于 $B$，则称 $v$ 在 $\Omega$ 内是**次调和函数（subharmonic）**。（当 $v \in C^2(\Omega)$ 时等价于 $\Delta v \ge 0$。）

对给定边值 $\varphi \in C(\partial\Omega)$，定义**佩龙族**与**佩龙解（上包络）**：
$$S_\varphi := \{v \in C(\overline{\Omega}) : v \text{ 在 }\Omega\text{ 内次调和，且 } v \le \varphi \text{ 于 }\partial\Omega\}, \qquad u_\varphi(x) := \sup_{v \in S_\varphi} v(x) \quad (x \in \Omega).$$

第 1 题只需记住由定义直接导出的两条基础事实：

1. **加常数保次调和性**：若 $v$ 次调和、$C \in \mathbb{R}$ 为常数，则 $v + C$ 仍次调和（因为若调和函数 $w \ge v + C$ 于 $\partial B$，则调和函数 $w - C \ge v$ 于 $\partial B \implies w - C \ge v$ 于 $B$）。
2. **佩龙解有界良定义（次调和函数的弱最大值原理）**：因 $\Omega$ 有界故 $\partial\Omega$ 紧致，记 $m := \min_{\partial\Omega}\varphi$、$M := \max_{\partial\Omega}\varphi$。常函数 $v \equiv m$ 显然属于 $S_\varphi$（故 $S_\varphi \ne \varnothing$ 且 $u_\varphi \ge m$）；同时对任意 $v \in S_\varphi$ 必有 $\max_{\overline{\Omega}} v = \max_{\partial\Omega} v \le M$，故 $m \le u_\varphi(x) \le M$ 处处有限。

*弱最大值原理的简明自证*：不妨设 $\Omega$ 连通（否则逐连通分支论证，各分支边界含于 $\partial\Omega$）。记 $K := \max_{\overline{\Omega}} v$，令 $D := \{x \in \Omega : v(x) = K\}$。由 $v$ 连续，$D$ 在 $\Omega$ 中相对闭；同时 $D$ 也是开集：对任意 $x_0 \in D$ 与小闭球 $\overline{B_r(x_0)} \subset \Omega$，取 $B_r(x_0)$ 上与 $v$ 同边值的调和函数 $w$（由球泊松公式存在），则 $v \le w \le K$ 于 $\overline{B_r(x_0)}$，在球心处 $K = v(x_0) \le w(x_0) \implies w(x_0) = K$。由调和函数的球面平均值性质，
$$K = w(x_0) = \frac{1}{|\partial B_r(x_0)|}\int_{\partial B_r(x_0)} v(y)\,dS(y).$$
因连续函数 $v \le K$，平均值等于 $K$ 迫使 $v \equiv K$ 于整个球面 $\partial B_r(x_0)$；这对一切充分小的 $r > 0$ 成立，故 $x_0$ 的小邻域落入 $D$。由 $\Omega$ 连通，$D = \varnothing$ 或 $D = \Omega$，无论哪种情形最大值 $K$ 都在 $\partial\Omega$ 上取到，即 $K = \max_{\partial\Omega} v \le M$。$\square$

---

### 工具 2：变分法基本框架、$H_0^1(\Omega)$ 与 Cauchy–Young 参数配法（第 2、3 题）

把求解 PDE 或几何极值转化为在容许函数集 $X$ 上极小化积分泛函 $F[u]$，整套操作只有四块固定零件：

1. **函数空间记号**（$\Omega \subset \mathbb{R}^d$ 可以**无界**、边界无需光滑）：
   $C_c^\infty(\Omega)$ 是支集为 $\Omega$ 的紧子集（在靠近边界和无穷远处恒为零）的光滑函数全体；$C_0^2(\Omega)$ 是在 $\Omega$ 内 $C^2$ 且在边界处趋于 $0$ 的函数。
   若 $u \in L^2(\Omega)$ 存在弱梯度 $\nabla u \in L^2(\Omega; \mathbb{R}^d)$（即对一切 $\varphi \in C_c^\infty(\Omega)$ 满足 $\int_\Omega (\partial_{x_j} u)\varphi = -\int_\Omega u\,\partial_{x_j}\varphi$），则称 $u \in H^1(\Omega)$，范数 $\|u\|_{H^1} := (\|u\|_{L^2}^2 + \|\nabla u\|_{L^2}^2)^{1/2}$。零边值空间定义为紧支光滑函数在 $H^1$ 范数下的闭包：
   $$H_0^1(\Omega) := \overline{C_c^\infty(\Omega)}^{\|\cdot\|_{H^1(\Omega)}}.$$
   做题时最常用的接口就是**稠密性**：任何 $w \in H_0^1(\Omega)$ 都有序列 $\varphi_n \in C_c^\infty(\Omega)$ 使 $\|\varphi_n - w\|_{L^2} \to 0$ 且 $\|\nabla\varphi_n - \nabla w\|_{L^2} \to 0$。

2. **一阶变分（无穷维方向导数）**：若 $u_*$ 在容许集 $X$ 中极小化 $F$，任取保持边界条件不变的容许扰动 $v$（如零边值问题取 $v \in C_c^\infty(\Omega)$，一维固定端点问题取 $v \in C^1[0, 1]$ 且 $v(0) = v(1) = 0$），则一元函数 $i(\varepsilon) := F[u_* + \varepsilon v]$ 在 $\varepsilon = 0$ 取极小值，故必有 $i'(0) = 0$。

3. **任意区域上的紧支分部积分与变分法基本引理**：对 $u \in C^2(\Omega)$ 与 $v \in C_c^\infty(\Omega)$，将向量场 $v\nabla u$ 在紧支集外零延拓到 $\mathbb{R}^d$，在包含支集的大长方体 $[-R, R]^d$ 上对 $\operatorname{div}(v\nabla u) = \nabla v\cdot\nabla u + v\Delta u$ 逐坐标积分，边界项全为零（**完全不需要 $\Omega$ 有界或边界光滑**），故恒有
   $$\int_\Omega \nabla u\cdot\nabla v\,dx = -\int_\Omega (\Delta u)v\,dx.$$
   接着用**变分法基本引理**从积分恒为零还原出逐点方程：若 $\varphi \in C(\Omega)$ 满足 $\int_\Omega \varphi v\,dx = 0$（$\forall v \in C_c^\infty(\Omega)$），则 $\varphi \equiv 0$。（反证：若 $\varphi(x_0) > 0$，在 $\varphi \ge \eta_0 > 0$ 的小球 $B_\delta(x_0) \Subset \Omega$ 内取非负隆起函数 $v \in C_c^\infty(B_\delta(x_0))$ 即得 $\int_\Omega \varphi v > 0$ 矛盾。）

4. **带参数 Cauchy–Young 不等式的定参口诀**：对任意实数 $a, b$ 与 $\delta > 0$，由 $(\sqrt{\delta}|a| - \frac{1}{2\sqrt{\delta}}|b|)^2 \ge 0$ 得
   $$|ab| \le \delta a^2 + \frac{1}{4\delta}b^2.$$
   **记忆锚点**：遇到“要保留主项的某一部分、用剩下部分吸收交叉项”时（如第 2 题 (c)，即便考试修改系数），直接把 $\delta$ 设为**愿意从主项里支出的系数份额**，另一项的系数 $\frac{1}{4\delta}$ 自动算出来。

---

### 工具 3：高频振荡与弱收敛的两种标准证明模板（第 4 题）

在无穷维空间 $L^2(0, 1)$ 中，振幅不衰减的**高频振荡列**不能按范数收敛，但与任意固定函数 $f$ 做积分平均时正负抵消，会收敛到其局部平均值——即**弱收敛** $u_n \rightharpoonup u$（对每个 $f \in L^2(0, 1)$ 有 $\int_0^1 f u_n \to \int_0^1 f u$）。证明这类极限有两个高频模板：

1. **光滑化 + 稠密逼近（$\varepsilon/2$ 模板）**：先对 $g \in C^1[0, 1]$ 分部积分，从振荡因子（如 $\sin(nx) = (-\frac{\cos(nx)}{n})'$）提出 $\frac{1}{n}$ 衰减；再对一般 $f \in C[0, 1]$ 用 Weierstrass 多项式逼近取 $g \in C^1[0, 1]$ 使 $\|f - g\|_\infty < \varepsilon/2$，拆成 $(f - g) + g$ 两项分别控制。
2. **分块平移配对 + 一致连续性模板**：对分段常数高频振荡（如半周期取 $1$、半周期取 $0$ 的方波），把每个小周期的右半段平移到左半段配对相减，化为 $f(x) - f(x + \frac{1}{2n})$，由紧区间 $[0, 1]$ 上连续函数的**一致连续性**一步控住。

---

## 第 1 题

### 原题

1. Let $\Omega$ be a bounded domain and $\varphi \in \mathcal{C}(\partial\Omega)$. Let $u_\varphi$ denote the Perron solution associated with $\varphi$, that is,
   $$u_\varphi(x) = \sup\{v(x) : v \in \mathcal{C}(\overline{\Omega}),\ v \text{ subharmonic},\ v \le \varphi \text{ on } \partial\Omega\}.$$
   **(a)** [5 points] Use the definition to show that if $\varphi \le \psi$ on $\partial\Omega$, then $u_\varphi \le u_\psi$ in $\Omega$.

   **(b)** [5 points] Show that
   $$|u_\varphi(x) - u_\psi(x)| \le \sup_{\partial\Omega}|\varphi - \psi|, \qquad \forall x \in \Omega.$$

**[Total for Question 1: 10 points]**

### 解题脉络

整个题只用佩龙上包络 $u_\varphi(x) = \sup_{v \in S_\varphi} v(x)$ 的两条抽象结构：（a）**单调性**（$\varphi \le \psi \implies S_\varphi \subset S_\psi \implies u_\varphi \le u_\psi$）；（b）**加常数平移不变性**（$u_{\eta + C} = u_\eta + C$）。把边界不等式 $\varphi \le \psi + M$（$M := \sup_{\partial\Omega}|\varphi - \psi|$）代入单调性与平移不变性，再交换 $\varphi, \psi$ 即得结果。（注意与 HW9 第 3 题 Hopf–Lax 的 $L^\infty$ 压缩性结构完全同源！）

### 完整解答

记佩龙族 $S_\eta := \{v \in C(\overline{\Omega}) : v \text{ 在 }\Omega\text{ 内次调和，且 } v \le \eta \text{ 于 }\partial\Omega\}$。由工具 1，$\min_{\partial\Omega}\eta \le u_\eta(x) \le \max_{\partial\Omega}\eta$，故 $u_\varphi(x)$ 与 $u_\psi(x)$ 在 $\Omega$ 内处处有限，差值运算良定义。

**(a)** 设 $\varphi \le \psi$ 于 $\partial\Omega$。任取 $v \in S_\varphi$，则 $v \in C(\overline{\Omega})$ 在 $\Omega$ 内次调和，且在 $\partial\Omega$ 上满足 $v \le \varphi \le \psi$，故 $v \in S_\psi$。由此得集合包含关系 $S_\varphi \subset S_\psi$。在更大的集合上取上确界不减，故对任意 $x \in \Omega$：
$$u_\varphi(x) = \sup_{v \in S_\varphi} v(x) \le \sup_{v \in S_\psi} v(x) = u_\psi(x).$$

**(b)** 记 $M := \sup_{\partial\Omega}|\varphi - \psi|$（$\partial\Omega$ 紧致且 $\varphi - \psi$ 连续，故 $M \in [0, \infty)$ 有限）。

先证**加常数平移不变性**：对任意 $\eta \in C(\partial\Omega)$ 与常数 $C \in \mathbb{R}$，有 $u_{\eta + C}(x) = u_\eta(x) + C$（$\forall x \in \Omega$）。因加减常数保持连续性与次调和性（工具 1），对任意函数 $v$ 有
$$v \in S_{\eta + C} \iff v \in C(\overline{\Omega}) \text{ 次调和且 } v \le \eta + C \text{ 于 }\partial\Omega \iff v - C \in S_\eta.$$
令 $w := v - C$，当 $v$ 遍历 $S_{\eta + C}$ 时 $w$ 恰好遍历 $S_\eta$，故对一切 $x \in \Omega$：
$$u_{\eta + C}(x) = \sup_{v \in S_{\eta + C}} v(x) = \sup_{w \in S_\eta}\bigl(w(x) + C\bigr) = u_\eta(x) + C.$$

再由 $M$ 的定义，在 $\partial\Omega$ 上同时有 $\varphi \le \psi + M$ 与 $\psi \le \varphi + M$。对第一式依次应用（a）的单调性与平移不变性，得
$$u_\varphi(x) \le u_{\psi + M}(x) = u_\psi(x) + M \implies u_\varphi(x) - u_\psi(x) \le M \qquad (\forall x \in \Omega).$$
交换 $\varphi$ 与 $\psi$ 的角色同理得 $u_\psi(x) - u_\varphi(x) \le M$。合并两式即证
$$|u_\varphi(x) - u_\psi(x)| \le \sup_{\partial\Omega}|\varphi - \psi|, \qquad \forall x \in \Omega. \quad \square$$

---

## 第 2 题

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

### 解题脉络

本题是狄利克雷原理向**带正零阶项 $cu$（$c > 0$）且区域 $\Omega$ 可无界**的推广，三问的记忆锚点分别是：
- **(a)** 二次展开 $J[u_* + \varepsilon v]$ 令一次项为零 $\to$ 紧支分部积分（不依赖 $\Omega$ 有界/光滑）$\to$ 变分法基本引理。
- **(b)** 写 $v = u_* + w$（$w \in H_0^1(\Omega)$）套同一二次展开；关键卡点是 $w$ 未必紧支，需用 $C_c^\infty(\Omega)$ 在 $H_0^1(\Omega)$ 中的稠密性取逼近列 $\varphi_n \to w$ 消去一次项。唯一性直接靠 $c > 0$ 的零阶项（无需 Poincaré）。
- **(c)** 正零阶项 $\frac{c}{2}\|v\|_{L^2}^2$ 替代了 Poincaré 不等式：要留 $\frac{c}{4}\|v\|_{L^2}^2$，就拿剩下的 $\delta = \frac{c}{4}$ 去套 Cauchy–Young 吸收 $\int fv$，右端自动出 $\frac{1}{4\delta} = \frac{1}{c}$。

### 完整解答

*(注：泛函 $J$ 定义在 $H_0^1(\Omega)$ 上，故（a）（b）中的 $u_*$ 默认属于 $C_0^2(\Omega) \cap H_0^1(\Omega)$。)*

**(a)** 因 $u_* \in C_0^2(\Omega)$，零边界条件 $u_*|_{\partial\Omega} = 0$ 已成立。任取 $v \in C_c^\infty(\Omega) \subset H_0^1(\Omega)$，则对一切 $\varepsilon \in \mathbb{R}$ 有 $u_* + \varepsilon v \in H_0^1(\Omega)$。直接展开二次泛函：
$$\begin{aligned}
J[u_* + \varepsilon v]
&= \int_\Omega \left[\frac{1}{2}|\nabla u_* + \varepsilon\nabla v|^2 + \frac{c}{2}(u_* + \varepsilon v)^2 - f(u_* + \varepsilon v)\right] dx \\
&= J[u_*] + \varepsilon\int_\Omega \bigl(\nabla u_*\cdot\nabla v + c u_* v - f v\bigr)\,dx + \frac{\varepsilon^2}{2}\int_\Omega \bigl(|\nabla v|^2 + c v^2\bigr)\,dx.
\end{aligned}$$
因为 $u_*$ 在 $H_0^1(\Omega)$ 中极小化 $J$，关于 $\varepsilon$ 的二次函数在 $\varepsilon = 0$ 取极小值，故一阶导数为零：
$$0 = \left.\frac{d}{d\varepsilon}\right|_{\varepsilon=0} J[u_* + \varepsilon v] = \int_\Omega \bigl(\nabla u_*\cdot\nabla v + c u_* v - f v\bigr)\,dx.$$
因 $u_* \in C^2(\Omega)$ 且 $v \in C_c^\infty(\Omega)$ 紧支，由任意区域上的紧支分部积分（工具 2）有 $\int_\Omega \nabla u_*\cdot\nabla v\,dx = -\int_\Omega (\Delta u_*)v\,dx$，从而
$$\int_\Omega \bigl(-\Delta u_* + c u_* - f\bigr)v\,dx = 0, \qquad \forall v \in C_c^\infty(\Omega).$$
被积函数 $-\Delta u_* + c u_* - f$ 在 $\Omega$ 上连续，由变分法基本引理（工具 2）即得 $-\Delta u_* + c u_* = f$ 于 $\Omega$，配 $u_*|_{\partial\Omega} = 0$ 即为经典解。$\square$

**(b)** 设 $u_* \in C_0^2(\Omega)\cap H_0^1(\Omega)$ 是经典解。任取 $v \in H_0^1(\Omega)$，记 $w := v - u_* \in H_0^1(\Omega)$，在（a）的二次展开中取 $\varepsilon = 1$：
$$J[v] - J[u_*] = \int_\Omega \bigl(\nabla u_*\cdot\nabla w + c u_* w - f w\bigr)\,dx + \frac{1}{2}\int_\Omega \bigl(|\nabla w|^2 + c|w|^2\bigr)\,dx.$$
为证明右端第一个积分（一次项）为零，利用 $H_0^1(\Omega) = \overline{C_c^\infty(\Omega)}^{\|\cdot\|_{H^1}}$ 的稠密性（工具 2），取序列 $\varphi_n \in C_c^\infty(\Omega)$ 使 $\|\varphi_n - w\|_{L^2} \to 0$ 且 $\|\nabla\varphi_n - \nabla w\|_{L^2} \to 0$。对每个 $\varphi_n$，由紧支分部积分及 $-\Delta u_* + c u_* = f$ 得
$$\int_\Omega \bigl(\nabla u_*\cdot\nabla\varphi_n + c u_*\varphi_n - f\varphi_n\bigr)\,dx = \int_\Omega \bigl(-\Delta u_* + c u_* - f\bigr)\varphi_n\,dx = 0.$$
由 Cauchy–Schwarz 不等式，
$$\left|\int_\Omega \bigl(\nabla u_*\cdot\nabla(\varphi_n - w) + (c u_* - f)(\varphi_n - w)\bigr)\,dx\right| \le \|\nabla u_*\|_{L^2}\|\nabla(\varphi_n - w)\|_{L^2} + \|c u_* - f\|_{L^2}\|\varphi_n - w\|_{L^2} \to 0,$$
令 $n \to \infty$ 即得一次项为零。代回二次展开立得
$$J[v] - J[u_*] = \frac{1}{2}\int_\Omega \bigl(|\nabla(v - u_*)|^2 + c|v - u_*|^2\bigr)\,dx \ge 0.$$

由此立知 $u_*$ 是 $J$ 在 $H_0^1(\Omega)$ 中的极小化子。若另有 $v \in H_0^1(\Omega)$ 使 $J[v] = J[u_*]$，则上述非负积分等于 $0$；因 $c > 0$，直接迫使 $\int_\Omega |v - u_*|^2\,dx = 0$，即 $v = u_*$ 几乎处处成立（作为 $H_0^1(\Omega)$ 中的元素唯一）。$\square$

**(c)** 写出 $J[v] = \frac{1}{2}\|\nabla v\|_{L^2}^2 + \frac{c}{2}\|v\|_{L^2}^2 - \int_\Omega fv\,dx$。目标是把 $\|v\|_{L^2}^2$ 的系数从 $\frac{c}{2}$ 留到 $\frac{c}{4}$，因此划出 $\delta = \frac{c}{4} > 0$ 套用带参数 Cauchy–Young 不等式（工具 2）：
$$f(x)v(x) \le |f(x)|\,|v(x)| \le \frac{c}{4}|v(x)|^2 + \frac{1}{4\cdot(c/4)}|f(x)|^2 = \frac{c}{4}|v(x)|^2 + \frac{1}{c}|f(x)|^2.$$
在 $\Omega$ 上积分得 $\int_\Omega f v\,dx \le \frac{c}{4}\|v\|_{L^2}^2 + \frac{1}{c}\|f\|_{L^2}^2$，代回 $J[v]$ 即证：
$$J[v] \ge \frac{1}{2}\|\nabla v\|_{L^2(\Omega)}^2 + \frac{c}{2}\|v\|_{L^2(\Omega)}^2 - \left(\frac{c}{4}\|v\|_{L^2(\Omega)}^2 + \frac{1}{c}\|f\|_{L^2(\Omega)}^2\right) = \frac{1}{2}\|\nabla v\|_{L^2(\Omega)}^2 + \frac{c}{4}\|v\|_{L^2(\Omega)}^2 - \frac{1}{c}\|f\|_{L^2(\Omega)}^2. \quad \square$$

---

## 第 3 题

### 原题

3. Let $a, b \in \mathbb{R}$. Consider the variational problem $\inf I[u]$ where
   $$I[u] := \int_0^1 \sqrt{1 + |u'(x)|^2}\,dx, \qquad u \in \mathcal{C}^1[0, 1],\ u(0) = a,\ u(1) = b.$$
   **(a)** [5 points] Show that $I[\cdot]$ is convex, that is, $I[\lambda u + (1 - \lambda)v] \le \lambda I[u] + (1 - \lambda)I[v]$ for $\lambda \in (0, 1)$.

   **(b)** [5 points] Compute the first variation of $I$ and solve the Euler–Lagrange equation.
   *Hint:* the solution is a straight line!

**[Total for Question 3: 10 points]**

### 解题脉络

几何上 $I[u]$ 是连接 $(0, a)$ 与 $(1, b)$ 的曲线弧长，极小化子自然是直线。抓住标量函数 $\Phi(p) := \sqrt{1 + p^2}$ 的二阶导数 $\Phi''(p) = (1 + p^2)^{-3/2} > 0$，一箭双雕：
- **(a)** $\Phi'' > 0 \implies \Phi$ 凸，对线性组合逐点套用再积分即得 $I$ 凸；
- **(b)** 求一阶变分并分部积分得 Euler–Lagrange 方程 $\frac{d}{dx}\bigl(\Phi'(u')\bigr) = 0 \implies \Phi'(u') \equiv C$；再用同一个 $\Phi'' > 0$（故 $\Phi'$ 严格递增）立刻反解出 $u'$ 为常数，代入两端点即得直线。

### 完整解答

**(a)** 记 $\Phi(p) := \sqrt{1 + p^2}$（$p \in \mathbb{R}$），直接求导得
$$\Phi'(p) = \frac{p}{\sqrt{1 + p^2}}, \qquad \Phi''(p) = \frac{\sqrt{1 + p^2} - \frac{p^2}{\sqrt{1 + p^2}}}{1 + p^2} = \frac{1}{(1 + p^2)^{3/2}} > 0.$$
故 $\Phi$ 在 $\mathbb{R}$ 上严格凸。（几何上 $\Phi(p) = |(1, p)|_{\mathbb{R}^2}$，也可由平面向量三角不等式一步看出凸性。）

对任意容许函数 $u, v \in C^1[0, 1]$ 与 $\lambda \in (0, 1)$，在每点 $x \in [0, 1]$ 套用 $\Phi$ 的凸性：
$$\sqrt{1 + \bigl|\lambda u'(x) + (1 - \lambda)v'(x)\bigr|^2} = \Phi\bigl(\lambda u'(x) + (1 - \lambda)v'(x)\bigr) \le \lambda\Phi\bigl(u'(x)\bigr) + (1 - \lambda)\Phi\bigl(v'(x)\bigr).$$
两边在 $[0, 1]$ 上积分即得 $I[\lambda u + (1 - \lambda)v] \le \lambda I[u] + (1 - \lambda)I[v]$。$\square$

**(b)** 任取保持端点不变的容许扰动 $v \in C^1[0, 1]$ 且 $v(0) = v(1) = 0$（特别包含一切 $v \in C_c^\infty(0, 1)$）。因被积函数 $F(\varepsilon, x) := \sqrt{1 + (u'(x) + \varepsilon v'(x))^2}$ 关于 $\varepsilon$ 的偏导数 $\frac{(u' + \varepsilon v')v'}{\sqrt{1 + (u' + \varepsilon v')^2}}$ 在 $[-1, 1] \times [0, 1]$ 上连续，可将求导移入积分号内，得一阶变分：
$$\left.\frac{d}{d\varepsilon}\right|_{\varepsilon=0} I[u + \varepsilon v] = \int_0^1 \frac{u'(x)}{\sqrt{1 + |u'(x)|^2}}\,v'(x)\,dx.$$

令一阶变分为零。在 $u \in C^2[0, 1]$ 下对一切 $v \in C_c^\infty(0, 1)$ 分部积分（端点处 $v = 0$）：
$$-\int_0^1 \frac{d}{dx}\!\left(\frac{u'(x)}{\sqrt{1 + |u'(x)|^2}}\right)v(x)\,dx = 0, \qquad \forall v \in C_c^\infty(0, 1).$$
由变分法基本引理（工具 2），得到 Euler–Lagrange 方程：
$$\frac{d}{dx}\!\left(\frac{u'(x)}{\sqrt{1 + |u'(x)|^2}}\right) = 0 \qquad \left(\text{等价于 } \frac{u''(x)}{(1 + |u'(x)|^2)^{3/2}} = 0 \iff u''(x) = 0\right).$$
由此存在常数 $C \in (-1, 1)$ 使 $\Phi'(u'(x)) \equiv C$。因 $\Phi''(p) > 0$，$\Phi'$ 在 $\mathbb{R}$ 上严格递增，故 $u'(x) \equiv k$ 为常数；积分并代入 $u(0) = a,\ u(1) = b$ 得唯一解
$$u(x) = a + (b - a)x, \qquad x \in [0, 1].$$

*(免 $C^2$ 假设与全局极小性附注：若仅设 $u \in C^1[0, 1]$，记 $\psi(x) := \Phi'(u'(x)) \in C[0, 1]$、$\overline{\psi} := \int_0^1 \psi$，直接取容许扰动 $v(x) := \int_0^x (\psi(s) - \overline{\psi})\,ds$（满足 $v \in C^1[0, 1]$ 且 $v(0) = v(1) = 0$），代入驻点条件立得 $\int_0^1 (\psi - \overline{\psi})^2\,dx = \int_0^1 \psi v'\,dx - \overline{\psi}\int_0^1 v'\,dx = 0$，无需 $C^2$ 同样推出 $\psi \equiv \overline{\psi}$ 为常数、$u$ 为上述直线。再由 $\Phi$ 严格凸有 $\Phi(w') \ge \Phi(u') + \Phi'(u')(w' - u')$，积分后因 $\Phi'(u') \equiv C$ 且 $\int_0^1 (w' - u')\,dx = 0$，即证直线确为全局极小化子。)* $\square$

---

## 第 4 题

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

### 解题脉络

直接对应工具 3 的两个标准模板：（a）对 $C^1$ 函数分部积分提 $\frac{1}{n}$ + Weierstrass 逼近 $\varepsilon/2$ 拆项；（b）把每个周期 $[k/n, (k+1)/n]$ 的左右两半平移配对相减 + 紧区间上 $f$ 的一致连续性。

### 完整解答

**(a)** 分两步：

1. **先证 $g \in C^1[0, 1]$ 的情形**：将 $\sin(nx) = \frac{d}{dx}\left(-\frac{\cos(nx)}{n}\right)$ 代入并分部积分：
   $$\int_0^1 g(x)\sin(nx)\,dx = \left[-g(x)\frac{\cos(nx)}{n}\right]_0^1 + \frac{1}{n}\int_0^1 g'(x)\cos(nx)\,dx.$$
   利用 $|\cos(nx)| \le 1$ 放缩：
   $$\left|\int_0^1 g(x)\sin(nx)\,dx\right| \le \frac{|g(1)| + |g(0)| + \int_0^1 |g'(x)|\,dx}{n} \longrightarrow 0 \qquad (n \to \infty).$$

2. **用一致逼近推广到任意 $f \in C[0, 1]$**：任取 $\varepsilon > 0$。由 Weierstrass 多项式逼近定理，存在多项式 $g \in C^1[0, 1]$ 使得 $\sup_{x \in [0, 1]} |f(x) - g(x)| < \frac{\varepsilon}{2}$。拆项并利用 $|\sin(nx)| \le 1$：
   $$\left|\int_0^1 f(x)\sin(nx)\,dx\right| \le \int_0^1 |f(x) - g(x)|\,|\sin(nx)|\,dx + \left|\int_0^1 g(x)\sin(nx)\,dx\right| < \frac{\varepsilon}{2} + \left|\int_0^1 g(x)\sin(nx)\,dx\right|.$$
   由第 1 步，存在 $N$ 使对一切 $n \ge N$ 第二项小于 $\frac{\varepsilon}{2}$，从而总和小于 $\varepsilon$。由 $\varepsilon > 0$ 任意，即证 $\lim_{n\to\infty}\int_0^1 f(x)\sin(nx)\,dx = 0$。$\square$

**(b)** 将 $[0, 1]$ 分为 $n$ 个等长子区间，每个再平分为左半段 $I_k^- := [\frac{k}{n}, \frac{k + 1/2}{n}]$ 与右半段 $I_k^+ := [\frac{k + 1/2}{n}, \frac{k + 1}{n}]$（$k = 0, \dots, n - 1$）。因 $u_n$ 在 $I_k^-$ 内部取 $1$、在 $I_k^+$ 内部取 $0$（有限个端点不影响积分），有
$$\int_0^1 f(x)u_n(x)\,dx - \frac{1}{2}\int_0^1 f(x)\,dx = \frac{1}{2}\sum_{k=0}^{n-1}\left(\int_{I_k^-} f(x)\,dx - \int_{I_k^+} f(x)\,dx\right).$$
对每个右半段积分作平移换元 $y = x + \frac{1}{2n}$，积分区间回到 $I_k^-$：
$$\int_{I_k^-} f(x)\,dx - \int_{I_k^+} f(y)\,dy = \int_{k/n}^{(k + 1/2)/n} \left(f(x) - f\!\left(x + \frac{1}{2n}\right)\right) dx.$$

任取 $\varepsilon > 0$。由 $f \in C[0, 1]$ 在紧区间 $[0, 1]$ 上一致连续，存在 $\delta > 0$ 使 $|x - y| < \delta \implies |f(x) - f(y)| < \varepsilon$。取 $N > \frac{1}{2\delta}$，则对一切 $n \ge N$ 有 $\frac{1}{2n} < \delta$，于是
$$\left|\int_0^1 f(x)u_n(x)\,dx - \frac{1}{2}\int_0^1 f(x)\,dx\right| \le \frac{1}{2}\sum_{k=0}^{n-1}\int_{k/n}^{(k + 1/2)/n} \left|f(x) - f\!\left(x + \frac{1}{2n}\right)\right| dx < \frac{1}{2}\cdot n\cdot\frac{1}{2n}\cdot\varepsilon = \frac{\varepsilon}{4} < \varepsilon.$$
由 $\varepsilon > 0$ 任意，即证 $\lim_{n\to\infty}\int_0^1 f(x)u_n(x)\,dx = \frac{1}{2}\int_0^1 f(x)\,dx$。$\square$

*(附注：由（b）推出 $u_n \rightharpoonup \frac{1}{2}$ 于 $L^2(0, 1)$ 只需两步：一是一致有界 $\|u_n - \frac{1}{2}\|_{L^2} = \frac{1}{2}$；二是对任意 $h \in L^2(0, 1)$ 用稠密性取 $f \in C[0, 1]$ 使 $\|h - f\|_{L^2} < \varepsilon$，由 Cauchy–Schwarz 控住误差项 $\left|\int_0^1 (h - f)(u_n - \frac{1}{2})\,dx\right| \le \frac{\varepsilon}{2}$ 后对 $f$ 用（b）即可。顺带可见 $\|u_n\|_{L^2}^2 = \frac{1}{2} > \frac{1}{4} = \|\frac{1}{2}\|_{L^2}^2$，直观印证了高频振荡在弱极限下能量会严格下降。)*
