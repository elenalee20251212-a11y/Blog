---
title: PDE HW6 解答
date: 2026-12-30
tags:
category: mathematics/analysis-topology/pde-note
order: 25
---

# HW6 解答

题目见 [hw6 (1).pdf](</D:/Vibe Coding/Book/books/Li Liying - Honor PDE (Course Notes & Homework)/hw6 (1).pdf>)，“讲义”指 [PDE-note.pdf](</D:/Vibe Coding/Book/books/Li Liying - Honor PDE (Course Notes & Homework)/PDE-note.pdf>)（对应第四章 §4.6 佩龙方法与 §4.8 狄利克雷原理、变分法及弱收敛）。

**预设读者基础与阅读说明**：本文假设读者对多元微积分（散度定理、分部积分、连续函数在紧集上的一致连续性）与实分析基础（$L^2$ 空间、Cauchy–Schwarz 不等式、Weierstrass 多项式逼近定理）有一定了解，**不预设读者已学过讲义 §4.6 与 §4.8**。下文先把本次作业涉及的三套一般工具完整封装并给出核心推导，使每道题的解答都能从一般原理自然展开。

---

## 核心前置与一般工具封装

### 工具 1：佩龙方法中的次调和函数与上包络（对应讲义 §4.6）

考虑有界区域 $\Omega \subset \mathbb{R}^d$ 上的拉普拉斯方程 Dirichlet 问题：$\Delta u = 0$（于 $\Omega$），$u = \varphi$（于 $\partial\Omega$），其中 $\varphi \in C(\partial\Omega)$。

**核心想法（从一维凸函数上包络到高维球比较）**：在一维区间 $(a, b)$ 上，调和函数（$u'' = 0$）是直线，而满足 $v'' \ge 0$ 的凸函数满足“在任意子区间上都落在连接两端点的弦（调和函数）下方”；所有在端点处不超过 $\varphi$ 的连续凸函数的逐点上确界，恰好就是连接两端点的直线解。推广到高维时，虽然我们不会在一般区域 $\Omega$ 上直接解拉普拉斯方程，但在任意闭球 $\overline{B} \subset \Omega$ 上都可以由球泊松公式求解。把“落在任意子区间的弦下方”替换成“落在任意闭球的调和函数下方”，就得到无需 $C^2$ 光滑性的次调和定义：

**定义（次调和函数，唯一定义）**：设 $v \in C(\Omega)$。若对每个满足 $\overline{B} \subset \Omega$ 的开球 $B$，以及每个在 $B$ 内调和的函数 $w \in C^2(B)\cap C(\overline{B})$，只要 $v \le w$ 于 $\partial B$ 就必有 $v \le w$ 于 $B$，则称 $v$ 在 $\Omega$ 内是**次调和函数（subharmonic）**。（当 $v \in C^2(\Omega)$ 时，由调和/次调和函数的最大值原理，这等价于 $-\Delta v \le 0$ 即 $\Delta v \ge 0$。）

对给定边值 $\varphi \in C(\partial\Omega)$，定义**佩龙族（Perron family）**与**佩龙解（上包络）**：
$$S_\varphi := \{v \in C(\overline{\Omega}) : v \text{ 在 }\Omega\text{ 内次调和，且 } v \le \varphi \text{ 于 }\partial\Omega\}, \qquad u_\varphi(x) := \sup_{v \in S_\varphi} v(x) \quad (x \in \Omega).$$

由定义本身可以直接推出三条极简洁的性质（第 1 题完全建立在这三条之上）：

1. **加常数保次调和性**：若 $v \in C(\Omega)$ 次调和、$C \in \mathbb{R}$ 为常数，则 $v + C$ 仍次调和。
   *验证*：任取 $\overline{B} \subset \Omega$ 与 $B$ 内调和函数 $w \in C^2(B)\cap C(\overline{B})$。若 $v + C \le w$ 于 $\partial B$，则 $w - C$ 在 $B$ 内仍调和且 $v \le w - C$ 于 $\partial B$；由 $v$ 次调和得 $v \le w - C$ 于 $B$，即 $v + C \le w$ 于 $B$。
2. **佩龙解有限良定义（上下界控制）**：记 $m := \min_{\partial\Omega}\varphi$、$M := \max_{\partial\Omega}\varphi$（因 $\Omega$ 有界故 $\partial\Omega$ 紧致，$m, M$ 有限）。常函数 $v \equiv m$ 显然次调和且满足 $m \le \varphi$，故 $S_\varphi \ne \varnothing$ 且 $u_\varphi \ge m$。另一方面，对任意 $v \in S_\varphi$，必有 $\max_{\overline{\Omega}} v \le \max_{\partial\Omega} v \le M$，故 $m \le u_\varphi(x) \le M$ 处处有限。
   *简明自证（次调和函数的弱最大值原理）*：不妨设 $\Omega$ 连通（否则逐连通分支论证，每个分支的边界仍含于 $\partial\Omega$）。令 $K := \max_{\overline{\Omega}} v$，考察最大值点集 $D := \{x \in \Omega : v(x) = K\}$。由 $v$ 连续，$D$ 在 $\Omega$ 中相对闭；下证 $D$ 为开集。任取 $x_0 \in D$ 及充分小闭球 $\overline{B_r(x_0)} \subset \Omega$，取在 $B_r(x_0)$ 内调和、在球面 $\partial B_r(x_0)$ 上等于 $v$ 的函数 $w$（由球泊松公式存在）。于是 $v \le w \le K$ 于 $\overline{B_r(x_0)}$，在球心处有 $K = v(x_0) \le w(x_0)$，故 $w(x_0) = K$。由调和函数的球面平均值性质，
   $$K = w(x_0) = \frac{1}{|\partial B_r(x_0)|}\int_{\partial B_r(x_0)} v(y)\,dS(y).$$
   因球面上连续函数 $v \le K$，平均值等于 $K$ 迫使 $v \equiv K$ 于整个球面 $\partial B_r(x_0)$。这对一切充分小的 $r > 0$ 成立，故 $x_0$ 的一个小邻域整个落入 $D$，$D$ 是开集。由 $\Omega$ 连通，要么 $D = \varnothing$（最大值只在 $\partial\Omega$ 取到），要么 $D = \Omega$（由连续性 $v \equiv K$ 于 $\overline{\Omega}$，在 $\partial\Omega$ 上同样取到 $K$）。无论哪种情形均有 $K = \max_{\partial\Omega} v \le M$。$\square$
3. **单调性与加常数平移不变性**：若 $\varphi \le \psi$ 于 $\partial\Omega$，则 $S_\varphi \subset S_\psi$，从而 $u_\varphi \le u_\psi$；对任意常数 $C \in \mathbb{R}$，$v \in S_{\varphi + C} \iff v - C \in S_\varphi$，从而 $u_{\varphi + C}(x) = u_\varphi(x) + C$。

---

### 工具 2：变分法基本框架、Sobolev 空间记号与基本引理（对应讲义 §4.8）

许多椭圆型 PDE 与几何极值问题都可以写成在容许函数集上**极小化积分泛函**
$$F[u] = \int_\Omega L\bigl(x, u(x), \nabla u(x)\bigr)\,dx.$$

#### （一）函数空间记号（第 2 题前置）

设 $\Omega \subset \mathbb{R}^d$ 是任意区域（未必有界，也未必有光滑边界）：
- $C_c^\infty(\Omega)$：在 $\Omega$ 内无穷次可微、且支集 $\operatorname{supp} v := \overline{\{x \in \Omega : v(x) \ne 0\}}$ 是 $\Omega$ 的**紧子集**的函数全体（即在靠近 $\partial\Omega$ 和无穷远处恒为零）。
- $C_0^2(\Omega)$：在 $\Omega$ 内二阶连续可微且满足零边界条件 $u|_{\partial\Omega} = 0$ 的函数（在讲义 §4.8 中指 $u \in C^2(\Omega)$ 且趋近 $\partial\Omega$ 时 $u(x) \to 0$；有界域上即 $C^2(\Omega)\cap C(\overline{\Omega})$ 且 $u|_{\partial\Omega} = 0$）。
- **Sobolev 空间 $H^1(\Omega)$ 与 $H_0^1(\Omega)$**：若 $u \in L^2(\Omega)$ 存在弱梯度 $\nabla u = (\partial_{x_1} u, \dots, \partial_{x_d} u) \in L^2(\Omega; \mathbb{R}^d)$——即对一切测试函数 $\varphi \in C_c^\infty(\Omega)$ 满足分部积分关系 $\int_\Omega (\partial_{x_j} u)\varphi\,dx = -\int_\Omega u\,\partial_{x_j}\varphi\,dx$——则称 $u \in H^1(\Omega)$，其范数定义为
  $$\|u\|_{H^1(\Omega)} := \left(\|u\|_{L^2(\Omega)}^2 + \|\nabla u\|_{L^2(\Omega)}^2\right)^{1/2}.$$
  用紧支光滑函数在 $H^1$ 范数下取闭包定义**零边值 Sobolev 空间**：
  $$H_0^1(\Omega) := \overline{C_c^\infty(\Omega)}^{\|\cdot\|_{H^1(\Omega)}}.$$
  直观上，$H_0^1(\Omega)$ 把“边界为零”推广到了无须逐点有边界值的 $H^1$ 函数；具体使用时，它最核心的接口就是**稠密性**：对任意 $w \in H_0^1(\Omega)$，存在序列 $\varphi_n \in C_c^\infty(\Omega)$ 使得 $\|\varphi_n - w\|_{L^2(\Omega)} \to 0$ 且 $\|\nabla\varphi_n - \nabla w\|_{L^2(\Omega)} \to 0$。

#### （二）一阶变分、任意区域上的紧支分部积分与变分法基本引理

如何把有限维微积分的“极小值点处梯度为零”搬到无穷维泛函 $F[u]$？

1. **一阶变分（方向导数）**：设 $u_*$ 在容许集 $X$ 中极小化 $F$。任取保持边界条件不变的容许扰动方向 $v$（例如在零边值问题中取 $v \in C_c^\infty(\Omega)$，在一维固定端点问题中取 $v \in C^1[0, 1]$ 且 $v(0) = v(1) = 0$），则对一切 $\varepsilon \in \mathbb{R}$ 有 $u_* + \varepsilon v \in X$。一元函数 $i(\varepsilon) := F[u_* + \varepsilon v]$ 在 $\varepsilon = 0$ 取极小值，故必有
   $$i'(0) = \left.\frac{d}{d\varepsilon}\right|_{\varepsilon=0} F[u_* + \varepsilon v] = 0.$$
2. **任意区域上紧支测试函数的分部积分（无需 $\Omega$ 有界或边界光滑）**：设 $u \in C^2(\Omega)$，$v \in C_c^\infty(\Omega)$。由乘积法则 $\operatorname{div}(v\nabla u) = \nabla v\cdot\nabla u + v\Delta u$，因为 $v$ 的支集 $K \Subset \Omega$ 是紧集，向量场 $v\nabla u$ 在 $K$ 外恒为零；将其零延拓到整个 $\mathbb{R}^d$ 后，取包含 $K$ 的大长方体 $[-R, R]^d$，对每个坐标方向 $\partial_{x_j}(v\partial_{x_j} u)$ 用微积分基本定理与 Fubini 定理积分即得 $\int_{\mathbb{R}^d} \operatorname{div}(v\nabla u)\,dx = 0$，从而
   $$\int_\Omega \nabla u \cdot \nabla v\,dx = -\int_\Omega (\Delta u) v\,dx.$$
   这一推导完全不依赖 $\Omega$ 有界或 $\partial\Omega$ 的正则性。
3. **变分法基本引理（从积分恒为零还原出逐点方程）**：设 $\varphi \in C(\Omega)$ 满足 $\int_\Omega \varphi(x)v(x)\,dx = 0$ 对一切 $v \in C_c^\infty(\Omega)$ 成立，则 $\varphi \equiv 0$ 于 $\Omega$。
   *证明*：反设某点 $x_0 \in \Omega$ 处 $\varphi(x_0) > 0$（若 $< 0$ 则改看 $-\varphi$）。由连续性存在 $\delta > 0$ 与 $\eta_0 > 0$，使闭球 $\overline{B_\delta(x_0)} \subset \Omega$ 且在 $B_\delta(x_0)$ 上恒有 $\varphi(x) \ge \eta_0$。构造非负光滑隆起函数 $v \in C_c^\infty(B_\delta(x_0))$（例如取 $|y| < 1$ 时 $\eta(y) = e^{-1/(1 - |y|^2)}$，$|y| \ge 1$ 时为 $0$，令 $v(x) := \eta\bigl((x - x_0)/\delta\bigr)$），则 $v \ge 0$ 且 $\int_{B_\delta(x_0)} v > 0$，从而
   $$\int_\Omega \varphi(x)v(x)\,dx = \int_{B_\delta(x_0)} \varphi(x)v(x)\,dx \ge \eta_0\int_{B_\delta(x_0)} v(x)\,dx > 0,$$
   与假设矛盾。$\square$

#### （三）带参数 Cauchy–Young 不等式（第 2 题 (c) 核心技巧）

对任意实数 $a, b$ 与正参数 $\delta > 0$，由完全平方 $(\sqrt{\delta}|a| - \frac{1}{2\sqrt{\delta}}|b|)^2 \ge 0$ 展开立得
$$|ab| \le \delta a^2 + \frac{1}{4\delta} b^2.$$
在估计能量下界时，先确定主能量项里**准备拿多少系数去吸收交叉项**（定下 $\delta$），再自动读出另一项的系数 $\frac{1}{4\delta}$。

---

### 工具 3：高频振荡与 $L^2$ 弱收敛的直观机制（对应讲义 §4.8.2，第 4 题）

在无穷维 Hilbert 空间 $L^2(0, 1)$ 中，范数有界的序列未必有范数收敛（强收敛）子列。典型原因就是**高频振荡**：函数列 $(u_n)$ 振幅保持不变（从而 $\|u_n - u_m\|_{L^2}$ 不趋于 $0$），但随着 $n \to \infty$，它在越来越短的尺度上来回摆动，把任何局部窗口内的取值都“平均化”了。

称 $(u_n) \subset L^2(0, 1)$ **弱收敛**到 $u \in L^2(0, 1)$（记作 $u_n \rightharpoonup u$），若对每个固定测试函数 $f \in L^2(0, 1)$ 均有
$$\lim_{n\to\infty}\int_0^1 f(x)u_n(x)\,dx = \int_0^1 f(x)u(x)\,dx.$$
当 $(u_n)$ 在 $L^2(0, 1)$ 中一致有界（$\sup_n \|u_n\|_{L^2} \le M < \infty$）时，证明弱收敛有一个标准的**稠密逼近（$\varepsilon/2$）模板**：只需先对稠密子空间（如 $C^1[0, 1]$ 或 $C[0, 1]$）里的光滑/连续函数证明极限成立，再对一般 $f$ 用逼近函数 $g$ 拆成误差项 $(f - g)$ 与光滑项 $g$——误差项由一致有界性 $\sup_n \|u_n\|$ 均匀控住，光滑项由 $n \to \infty$ 消去。

---

## 第 1 题

**原题**：

1. Let $\Omega$ be a bounded domain and $\varphi \in \mathcal{C}(\partial\Omega)$. Let $u_\varphi$ denote the Perron solution associated with $\varphi$, that is,
   $$u_\varphi(x) = \sup\{v(x) : v \in \mathcal{C}(\overline{\Omega}),\ v \text{ subharmonic},\ v \le \varphi \text{ on } \partial\Omega\}.$$
   **(a)** [5 points] Use the definition to show that if $\varphi \le \psi$ on $\partial\Omega$, then $u_\varphi \le u_\psi$ in $\Omega$.

   **(b)** [5 points] Show that
   $$|u_\varphi(x) - u_\psi(x)| \le \sup_{\partial\Omega}|\varphi - \psi|, \qquad \forall x \in \Omega.$$

**[Total for Question 1: 10 points]**

**解答**：

**核心思路**：直接围绕佩龙族 $S_\varphi$ 与上包络 $u_\varphi(x) = \sup_{v \in S_\varphi} v(x)$ 的定义展开（工具 1）。（a）比较两个佩龙族的包含关系：$S_\varphi \subset S_\psi$ 立刻推出上确界不等式。（b）的关键一步是先验证佩龙算子具有**加常数平移不变性** $u_{\psi + C} = u_\psi + C$，然后把边界点态不等式 $\varphi \le \psi + M$（其中 $M := \sup_{\partial\Omega}|\varphi - \psi|$）代进（a），即可把边界的 $L^\infty$ 距离无损传递到区域内部（无需任何边界正则性假设）。

对任意 $\eta \in C(\partial\Omega)$，记佩龙族为
$$S_\eta := \{v \in C(\overline{\Omega}) : v \text{ 在 }\Omega\text{ 内次调和，且 } v \le \eta \text{ 于 }\partial\Omega\}, \qquad u_\eta(x) = \sup_{v \in S_\eta} v(x).$$
常函数 $\min_{\partial\Omega}\eta \in S_\eta$，且由次调和函数的弱最大值原理，对一切 $v \in S_\eta$ 均有 $v \le \max_{\partial\Omega} v \le \max_{\partial\Omega}\eta$（工具 1），因此 $\min_{\partial\Omega}\eta \le u_\eta(x) \le \max_{\partial\Omega}\eta$，故 $u_\varphi(x)$ 与 $u_\psi(x)$ 均为有限实数，下文的差值运算完全良定义。

**(a)** 假设 $\varphi(y) \le \psi(y)$ 对一切 $y \in \partial\Omega$ 成立。任取 $v \in S_\varphi$，则 $v \in C(\overline{\Omega})$、$v$ 在 $\Omega$ 内次调和，且在 $\partial\Omega$ 上满足
$$v \le \varphi \le \psi.$$
因此 $v \in S_\psi$，即集合包含关系 $S_\varphi \subset S_\psi$ 成立。对任意 $x \in \Omega$，在更大的集合上取上确界不会变小，立得
$$\boxed{u_\varphi(x) = \sup_{v \in S_\varphi} v(x) \le \sup_{v \in S_\psi} v(x) = u_\psi(x), \qquad \forall x \in \Omega.}$$

**(b)** 记 $M := \sup_{\partial\Omega}|\varphi - \psi|$（因 $\Omega$ 有界故 $\partial\Omega$ 紧致，且 $\varphi - \psi \in C(\partial\Omega)$，故 $M \in [0, \infty)$ 有限）。

**第一步：证明佩龙解的加常数平移不变性**——对任意 $\eta \in C(\partial\Omega)$ 与任意常数 $C \in \mathbb{R}$，有
$$u_{\eta + C}(x) = u_\eta(x) + C, \qquad \forall x \in \Omega.$$
事实上，加减常数 $C$ 保持函数在 $\overline{\Omega}$ 上的连续性以及在 $\Omega$ 内的次调和性（若调和函数 $w \ge v - C$ 于 $\partial B$，则调和函数 $w + C \ge v$ 于 $\partial B \implies w + C \ge v$ 于 $B$；工具 1），因此对任意函数 $v$ 有等价关系：
$$v \in S_{\eta + C} \iff v \in C(\overline{\Omega})\text{ 次调和且 } v \le \eta + C \text{ 于 }\partial\Omega \iff v - C \in S_\eta.$$
令 $w := v - C$，当 $v$ 遍历 $S_{\eta + C}$ 时，$w$ 恰好遍历 $S_\eta$，因此对一切 $x \in \Omega$ 有
$$u_{\eta + C}(x) = \sup_{v \in S_{\eta + C}} v(x) = \sup_{w \in S_\eta}\bigl(w(x) + C\bigr) = \left(\sup_{w \in S_\eta} w(x)\right) + C = u_\eta(x) + C.$$

**第二步：由单调性与平移不变性夹逼出 $L^\infty$ 稳定性**。由 $M = \sup_{\partial\Omega}|\varphi - \psi|$ 的定义，在 $\partial\Omega$ 上有
$$\varphi \le \psi + M \qquad \text{且} \qquad \psi \le \varphi + M.$$
对第一个不等式依次套用第（a）问的单调性与第一步的平移不变性，得对任意 $x \in \Omega$：
$$u_\varphi(x) \le u_{\psi + M}(x) = u_\psi(x) + M \implies u_\varphi(x) - u_\psi(x) \le M.$$
对称地，对第二个不等式套用同一论证（交换 $\varphi$ 与 $\psi$ 的角色），得
$$u_\psi(x) \le u_{\varphi + M}(x) = u_\varphi(x) + M \implies u_\psi(x) - u_\varphi(x) \le M.$$
合并两式，即证
$$\boxed{|u_\varphi(x) - u_\psi(x)| \le M = \sup_{\partial\Omega}|\varphi - \psi|, \qquad \forall x \in \Omega.}$$

*结构性注记*：这一论证完全只用到了算子 $\varphi \mapsto u_\varphi$ 的两条抽象性质——保序性（$\varphi \le \psi \implies u_\varphi \le u_\psi$）与加常数可交换性（$u_{\varphi + C} = u_\varphi + C$）。在 HW9 第 3 题中，Hopf–Lax 公式的下包络也具备完全相同的两条结构性质，因此以完全相同的三行证明给出 $L^\infty$ 压缩性。

---

## 第 2 题

**原题**：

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

**解答**：

**核心思路**：本题是讲义 §4.8 狄利克雷原理向带正零阶项的屏蔽泊松方程 $-\Delta u + cu = f$（$c > 0$）以及**任意（可无界）区域 $\Omega$** 的推广。

- （a）对二次泛函作精确展开 $J[u_* + \varepsilon v]$，令一阶变分为零，再利用 $v \in C_c^\infty(\Omega)$ 的紧支性做分部积分把梯度移到 $u_*$ 上，最后用变分法基本引理导出点态 PDE（工具 2）；
- （b）把任意竞争者写成 $v = u_* + w$（$w \in H_0^1(\Omega)$），作同一二次展开；**需要注意** $\Omega$ 未必有界也未必光滑，不能直接对一般 $w \in H_0^1(\Omega)$ 写边界分部积分，而是利用 $H_0^1(\Omega) = \overline{C_c^\infty(\Omega)}^{\|\cdot\|_{H^1}}$ 的稠密性，先对逼近列 $\varphi_n \in C_c^\infty(\Omega)$ 做紧支分部积分消去一次项，再过 $H^1$ 极限；
- （c）因为 $\Omega$ 可以无界，Poincaré 不等式失效，但正的零阶项 $\frac{c}{2}\|v\|_{L^2}^2$ 自身就提供了 $L^2$ 强制性——用带参数 Cauchy–Young 不等式把交叉项 $\int fv$ 的一半 $v^2$ 系数精确设为 $\frac{c}{4}$ 吸收即可。

*(记号说明：题中 $J$ 作用在 $H_0^1(\Omega)$ 上，因此（a）与（b）中的经典解/极小化子 $u_*$ 均位于 $C_0^2(\Omega) \cap H_0^1(\Omega)$ 中，确保 $J[u_*]$ 有限良定义。)*

**(a)** 设 $u_* \in C_0^2(\Omega) \cap H_0^1(\Omega)$ 是 $J$ 在 $H_0^1(\Omega)$ 中的极小化子。特别地，$u_* \in C_0^2(\Omega)$ 已直接保证了零边界条件 $u_*|_{\partial\Omega} = 0$。

任取测试函数 $v \in C_c^\infty(\Omega) \subset H_0^1(\Omega)$。对任意 $\varepsilon \in \mathbb{R}$，均有 $u_* + \varepsilon v \in H_0^1(\Omega)$，直接展开二次泛函 $i(\varepsilon) := J[u_* + \varepsilon v]$（因 $u_*, v \in H^1(\Omega)$ 且 $f \in L^2(\Omega)$，各项积分由 Cauchy–Schwarz 不等式均有限）：
$$\begin{aligned}
J[u_* + \varepsilon v]
&= \int_\Omega \left[\frac{1}{2}|\nabla u_* + \varepsilon\nabla v|^2 + \frac{c}{2}(u_* + \varepsilon v)^2 - f(u_* + \varepsilon v)\right] dx \\
&= J[u_*] + \varepsilon\int_\Omega \bigl(\nabla u_*\cdot\nabla v + c u_* v - f v\bigr)\,dx + \frac{\varepsilon^2}{2}\int_\Omega \bigl(|\nabla v|^2 + c v^2\bigr)\,dx.
\end{aligned}$$
因为 $u_*$ 是极小化子，二次多项式 $i(\varepsilon)$ 在 $\varepsilon = 0$ 处取得最小值，故必有
$$0 = \left.\frac{d}{d\varepsilon}\right|_{\varepsilon=0} J[u_* + \varepsilon v] = \int_\Omega \bigl(\nabla u_*\cdot\nabla v + c u_* v - f v\bigr)\,dx.$$
由于 $u_* \in C^2(\Omega)$ 且 $v \in C_c^\infty(\Omega)$ 在 $\Omega$ 的某个紧子集外恒为零，将向量场 $v\nabla u_*$ 零延拓到 $\mathbb{R}^d$ 后在包含其支集的大长方体上对 $\operatorname{div}(v\nabla u_*) = \nabla v\cdot\nabla u_* + v\Delta u_*$ 逐坐标积分，边界项全部消失（无需 $\Omega$ 有界或边界光滑；工具 2），即得 $\int_\Omega \nabla u_*\cdot\nabla v\,dx = -\int_\Omega (\Delta u_*)v\,dx$，上式化为
$$\int_\Omega \bigl(-\Delta u_* + c u_* - f\bigr)v\,dx = 0, \qquad \forall v \in C_c^\infty(\Omega).$$
因为 $u_* \in C^2(\Omega)$ 且 $f \in C(\Omega)$，被积函数 $-\Delta u_* + c u_* - f$ 在 $\Omega$ 上连续。由变分法基本引理（工具 2），必有 $-\Delta u_* + c u_* - f \equiv 0$ 于 $\Omega$，即
$$-\Delta u_* + c u_* = f \quad (\text{于 }\Omega), \qquad u_*|_{\partial\Omega} = 0.$$
因此 $u_*$ 是该边值问题的经典解。$\square$

**(b)** 设 $u_* \in C_0^2(\Omega)\cap H_0^1(\Omega)$ 是上述边值问题的经典解。任取 $v \in H_0^1(\Omega)$，记差函数 $w := v - u_* \in H_0^1(\Omega)$，把 $v = u_* + w$ 代入与（a）完全相同的二次展开（取 $\varepsilon = 1$）：
$$J[v] - J[u_*] = \int_\Omega \bigl(\nabla u_*\cdot\nabla w + c u_* w - f w\bigr)\,dx + \frac{1}{2}\int_\Omega \bigl(|\nabla w|^2 + c|w|^2\bigr)\,dx.$$
下证右端第一个积分（一次项）恒为零。由 $H_0^1(\Omega) = \overline{C_c^\infty(\Omega)}^{\|\cdot\|_{H^1(\Omega)}}$ 的定义，存在序列 $\{\varphi_n\} \subset C_c^\infty(\Omega)$ 使得 $\varphi_n \to w$ 于 $H^1(\Omega)$，即 $\|\varphi_n - w\|_{L^2(\Omega)} \to 0$ 且 $\|\nabla\varphi_n - \nabla w\|_{L^2(\Omega)} \to 0$。对每个 $\varphi_n \in C_c^\infty(\Omega)$，由紧支分部积分以及 $u_*$ 满足经典方程 $-\Delta u_* + c u_* = f$，有
$$\int_\Omega \bigl(\nabla u_*\cdot\nabla\varphi_n + c u_*\varphi_n - f\varphi_n\bigr)\,dx = \int_\Omega \bigl(-\Delta u_* + c u_* - f\bigr)\varphi_n\,dx = 0.$$
另一方面，由 Cauchy–Schwarz 不等式，泛函 $\varphi \mapsto \int_\Omega (\nabla u_*\cdot\nabla\varphi + c u_*\varphi - f\varphi)\,dx$ 满足
$$\left|\int_\Omega \bigl(\nabla u_*\cdot\nabla(\varphi_n - w) + (c u_* - f)(\varphi_n - w)\bigr)\,dx\right| \le \|\nabla u_*\|_{L^2}\|\nabla(\varphi_n - w)\|_{L^2} + \|c u_* - f\|_{L^2}\|\varphi_n - w\|_{L^2} \to 0.$$
令 $n \to \infty$ 即得 $\int_\Omega (\nabla u_*\cdot\nabla w + c u_* w - f w)\,dx = 0$。代回二次展开式，立刻得到
$$\boxed{J[v] - J[u_*] = \frac{1}{2}\int_\Omega \bigl(|\nabla(v - u_*)|^2 + c|v - u_*|^2\bigr)\,dx \ge 0.}$$

*唯一极小化子结论*：上式首先表明对一切 $v \in H_0^1(\Omega)$ 均有 $J[v] \ge J[u_*]$，故 $u_*$ 是 $J$ 在 $H_0^1(\Omega)$ 中的极小化子。其次，若另一个 $v \in H_0^1(\Omega)$ 也满足 $J[v] = J[u_*]$，则
$$\frac{1}{2}\int_\Omega |\nabla(v - u_*)|^2\,dx + \frac{c}{2}\int_\Omega |v - u_*|^2\,dx = 0.$$
由于 $c > 0$ 且两项均非负，直接迫使 $\int_\Omega |v - u_*|^2\,dx = 0$，即 $v = u_*$ 几乎处处成立于 $\Omega$（作为 $H_0^1(\Omega)$ 中的元素完全相等；此处无需 Poincaré 不等式）。故 $u_*$ 是 $J$ 在 $H_0^1(\Omega)$ 中的唯一极小化子。$\square$

**(c)** 对任意 $v \in H^1(\Omega)$，写出
$$J[v] = \frac{1}{2}\|\nabla v\|_{L^2(\Omega)}^2 + \frac{c}{2}\|v\|_{L^2(\Omega)}^2 - \int_\Omega f(x)v(x)\,dx.$$
目标下界中 $\|v\|_{L^2(\Omega)}^2$ 的系数是 $\frac{c}{4}$，恰为现有系数 $\frac{c}{2}$ 的一半；因此我们从 $\frac{c}{2}\|v\|_{L^2}^2$ 中划出 $\delta = \frac{c}{4}$ 的份额来吸收交叉项 $\int_\Omega fv\,dx$。套用带参数 Cauchy–Young 不等式（工具 2）：对任意实数 $f(x), v(x)$，取 $\delta = \frac{c}{4} > 0$，有
$$f(x)v(x) \le |f(x)|\,|v(x)| \le \frac{c}{4}|v(x)|^2 + \frac{1}{4\cdot(c/4)}|f(x)|^2 = \frac{c}{4}|v(x)|^2 + \frac{1}{c}|f(x)|^2$$
（等价地，只需观察 $\left(\frac{\sqrt{c}}{2}|v| - \frac{1}{\sqrt{c}}|f|\right)^2 \ge 0$）。在 $\Omega$ 上积分得
$$\int_\Omega f(x)v(x)\,dx \le \frac{c}{4}\|v\|_{L^2(\Omega)}^2 + \frac{1}{c}\|f\|_{L^2(\Omega)}^2.$$
代回 $J[v]$ 的表达式即得
$$\begin{aligned}
J[v] &\ge \frac{1}{2}\|\nabla v\|_{L^2(\Omega)}^2 + \frac{c}{2}\|v\|_{L^2(\Omega)}^2 - \left(\frac{c}{4}\|v\|_{L^2(\Omega)}^2 + \frac{1}{c}\|f\|_{L^2(\Omega)}^2\right) \\
&= \frac{1}{2}\|\nabla v\|_{L^2(\Omega)}^2 + \frac{c}{4}\|v\|_{L^2(\Omega)}^2 - \frac{1}{c}\|f\|_{L^2(\Omega)}^2.
\end{aligned}$$
即证：
$$\boxed{J[v] \ge \frac{1}{2}\|\nabla v\|_{L^2(\Omega)}^2 + \frac{c}{4}\|v\|_{L^2(\Omega)}^2 - \frac{1}{c}\|f\|_{L^2(\Omega)}^2.}$$

*结构性注记*：在纯泊松方程（$c = 0$）中，泛函主部只有 $\frac{1}{2}\|\nabla v\|_{L^2}^2$，必须依赖有界区域上的 Poincaré 不等式才能用梯度控住 $\|v\|_{L^2}$；而在本题中，正的零阶项 $\frac{c}{2}\|v\|_{L^2}^2$ 直接提供了关于整个 $H^1(\Omega)$ 范数（$\|\nabla v\|_{L^2}^2 + \|v\|_{L^2}^2$）的强制性下界，使得变分直接法在任意无界区域 $\Omega$ 上照样畅通无阻。

---

## 第 3 题

**原题**：

3. Let $a, b \in \mathbb{R}$. Consider the variational problem $\inf I[u]$ where
   $$I[u] := \int_0^1 \sqrt{1 + |u'(x)|^2}\,dx, \qquad u \in \mathcal{C}^1[0, 1],\ u(0) = a,\ u(1) = b.$$
   **(a)** [5 points] Show that $I[\cdot]$ is convex, that is, $I[\lambda u + (1 - \lambda)v] \le \lambda I[u] + (1 - \lambda)I[v]$ for $\lambda \in (0, 1)$.

   **(b)** [5 points] Compute the first variation of $I$ and solve the Euler–Lagrange equation.
   *Hint:* the solution is a straight line!

**[Total for Question 3: 10 points]**

**解答**：

**核心思路**：几何上，$I[u]$ 正是平面曲线 $y = u(x)$（$x \in [0, 1]$）连接两点 $(0, a)$ 与 $(1, b)$ 的**弧长**，因此极小化子应当是连接两点的直线段。

- （a）泛函 $I[u] = \int_0^1 \Phi(u'(x))\,dx$ 是凸函数 $\Phi(p) := \sqrt{1 + p^2}$ 与线性算子 $u \mapsto u'$ 复合再积分的结果，因此只要验证标量函数 $\Phi$ 是凸的，逐点不等式积分后立得 $I$ 的凸性；
- （b）对保持两端点不变的容许扰动 $v$（满足 $v(0) = v(1) = 0$）求一阶变分 $\left.\frac{d}{d\varepsilon}\right|_{\varepsilon=0} I[u + \varepsilon v] = 0$，分部积分配变分法基本引理立得 Euler–Lagrange 方程 $\frac{d}{dx}\left(\frac{u'}{\sqrt{1 + (u')^2}}\right) = 0$（工具 2），直接解出唯一驻点与极小化子为连接两端点的直线（文末附注说明即便不假定 $u \in C^2$，仅在 $C^1[0, 1]$ 中也能直接推出同一结论）。

**(a)** 记标量函数 $\Phi(p) := \sqrt{1 + p^2}$（$p \in \mathbb{R}$）。计算其一、二阶导数：
$$\Phi'(p) = \frac{p}{\sqrt{1 + p^2}}, \qquad \Phi''(p) = \frac{\sqrt{1 + p^2} - p\cdot\frac{p}{\sqrt{1 + p^2}}}{1 + p^2} = \frac{1}{(1 + p^2)^{3/2}} > 0 \qquad (\forall p \in \mathbb{R}).$$
（也可从平面向量模长直接看出：$\Phi(p) = |(1, p)|_{\mathbb{R}^2}$，由三角不等式立有 $\Phi(\lambda p + (1-\lambda)q) = |\lambda(1, p) + (1-\lambda)(1, q)| \le \lambda|(1, p)| + (1-\lambda)|(1, q)| = \lambda\Phi(p) + (1-\lambda)\Phi(q)$。）

因此 $\Phi$ 在 $\mathbb{R}$ 上严格凸。对任意容许函数 $u, v \in C^1[0, 1]$ 与 $\lambda \in (0, 1)$，在每一点 $x \in [0, 1]$ 处应用 $\Phi$ 的凸性：
$$\sqrt{1 + \bigl|\lambda u'(x) + (1 - \lambda)v'(x)\bigr|^2} = \Phi\bigl(\lambda u'(x) + (1 - \lambda)v'(x)\bigr) \le \lambda\Phi(u'(x)) + (1 - \lambda)\Phi(v'(x)).$$
两边在 $[0, 1]$ 上关于 $x$ 积分，即得
$$\boxed{I[\lambda u + (1 - \lambda)v] \le \lambda I[u] + (1 - \lambda)I[v], \qquad \forall \lambda \in (0, 1).}$$

**(b)** 任取保持两端点不变的容许扰动 $v \in C^1[0, 1]$ 且满足 $v(0) = v(1) = 0$（特别包含一切 $v \in C_c^\infty(0, 1)$），则对一切 $\varepsilon \in \mathbb{R}$，$u + \varepsilon v$ 仍属于容许集。记被积函数 $F(\varepsilon, x) := \sqrt{1 + (u'(x) + \varepsilon v'(x))^2}$，其关于 $\varepsilon$ 的偏导数
$$\frac{\partial F}{\partial\varepsilon}(\varepsilon, x) = \frac{\bigl(u'(x) + \varepsilon v'(x)\bigr)v'(x)}{\sqrt{1 + \bigl(u'(x) + \varepsilon v'(x)\bigr)^2}}$$
在 $[-1, 1] \times [0, 1]$ 上连续，故可将求导移入积分号内，得到一阶变分：
$$\boxed{\left.\frac{d}{d\varepsilon}\right|_{\varepsilon=0} I[u + \varepsilon v] = \int_0^1 \frac{u'(x)}{\sqrt{1 + |u'(x)|^2}}\,v'(x)\,dx.}$$

由驻点条件 $\int_0^1 \frac{u'(x)}{\sqrt{1 + |u'(x)|^2}}\,v'(x)\,dx = 0$，对一切 $v \in C_c^\infty(0, 1)$ 分部积分（边界项因 $v(0) = v(1) = 0$ 消失），得
$$-\int_0^1 \frac{d}{dx}\!\left(\frac{u'(x)}{\sqrt{1 + |u'(x)|^2}}\right)v(x)\,dx = 0, \qquad \forall v \in C_c^\infty(0, 1).$$
由变分法基本引理（工具 2），得到 **Euler–Lagrange 方程**：
$$\frac{d}{dx}\!\left(\frac{u'(x)}{\sqrt{1 + |u'(x)|^2}}\right) = 0 \qquad \left(\text{展开即 } \frac{u''(x)}{\bigl(1 + |u'(x)|^2\bigr)^{3/2}} = 0 \iff u''(x) = 0\right).$$

因此存在常数 $C \in (-1, 1)$ 使得
$$\frac{u'(x)}{\sqrt{1 + |u'(x)|^2}} \equiv C \qquad (\forall x \in [0, 1]).$$
因为 $\Phi'(p) = \frac{p}{\sqrt{1 + p^2}}$ 的导数 $\Phi''(p) = (1 + p^2)^{-3/2} > 0$ 严格为正，它在 $\mathbb{R}$ 上严格单调递增且值域为 $(-1, 1)$，故必有唯一常数解
$$u'(x) \equiv \frac{C}{\sqrt{1 - C^2}} =: k.$$
积分并代入边界条件 $u(0) = a,\ u(1) = b$，得 $k = b - a$，即唯一驻点为连接 $(0, a)$ 与 $(1, b)$ 的直线：
$$\boxed{u(x) = a + (b - a)x, \qquad x \in [0, 1].}$$

*注（无需先假定 $u \in C^2[0, 1]$ 的补充验证与全局极小性）*：若仅知 $u \in C^1[0, 1]$，记 $\psi(x) := \frac{u'(x)}{\sqrt{1 + |u'(x)|^2}} \in C[0, 1]$、$\overline{\psi} := \int_0^1 \psi(x)\,dx$，取容许测试函数 $v(x) := \int_0^x (\psi(s) - \overline{\psi})\,ds$（满足 $v \in C^1[0, 1]$ 且 $v(0) = v(1) = 0$），代入驻点条件立得 $\int_0^1 (\psi - \overline{\psi})^2\,dx = \int_0^1 \psi v'\,dx - \overline{\psi}\int_0^1 v'\,dx = 0$，故 $\psi \equiv \overline{\psi}$ 为常数，同样无需 $C^2$ 即可直接推出 $u'$ 为常数。最后，由（a）中 $\Phi$ 的严格凸性，对任意其他容许函数 $w \in C^1[0, 1]$ 有 $\Phi(w') \ge \Phi(u') + \Phi'(u')(w' - u')$，积分后因 $\Phi'(u') \equiv C$ 且 $\int_0^1 (w' - u')\,dx = 0$ 即得 $I[w] \ge I[u]$，故该直线确为唯一全局极小化子。$\square$

---

## 第 4 题

**原题**：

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

**解答**：

**核心思路**：本题通过两个典型例子展示高频振荡在积分平均下收敛（$L^2$ 弱收敛；工具 3）的两种标准证明技术：

- （a）是经典 **Riemann–Lebesgue 引理**的实数区间版本：当 $g \in C^1[0, 1]$ 时，对 $\sin(nx) = \frac{d}{dx}\bigl(-\frac{\cos(nx)}{n}\bigr)$ 分部积分一次，直接提出衰减因子 $\frac{1}{n}$；对一般的 $f \in C[0, 1]$，套用“稠密光滑逼近 + $\varepsilon/2$ 拆项”模板（Weierstrass 多项式逼近定理保证了 $C^1[0, 1]$ 在 $C[0, 1]$ 的一致范数下稠密）；
- （b）中 $u_n$ 在每个长度为 $\frac{1}{n}$ 的小区间 $[k/n, (k+1)/n]$ 的左半段取 $1$、右半段取 $0$，因此 $u_n(x) - \frac{1}{2}$ 在左右半段恰好取相反数 $+\frac{1}{2}$ 与 $-\frac{1}{2}$。把右半段平移 $-\frac{1}{2n}$ 与左半段配对相减，差值直接化为 $f(x) - f(x + \frac{1}{2n})$，由紧区间上连续函数的**一致连续性**一步控住。

**(a)** 分两步完成。

**第一步：先对光滑函数 $g \in C^1[0, 1]$ 证明。** 对任意正整数 $n \ge 1$，将 $\sin(nx) = \frac{d}{dx}\left(-\frac{\cos(nx)}{n}\right)$ 代入并分部积分：
$$\int_0^1 g(x)\sin(nx)\,dx = \left[-g(x)\frac{\cos(nx)}{n}\right]_0^1 + \frac{1}{n}\int_0^1 g'(x)\cos(nx)\,dx.$$
利用 $|\cos(nx)| \le 1$ 取绝对值放缩，得
$$\left|\int_0^1 g(x)\sin(nx)\,dx\right| \le \frac{|g(1)| + |g(0)| + \int_0^1 |g'(x)|\,dx}{n} \longrightarrow 0 \qquad (n \to \infty).$$

**第二步：用一致逼近推广到任意 $f \in C[0, 1]$。** 任取 $\varepsilon > 0$。由 Weierstrass 多项式逼近定理，存在多项式 $g$（特别地 $g \in C^1[0, 1]$）使得
$$\sup_{x \in [0, 1]} |f(x) - g(x)| < \frac{\varepsilon}{2}.$$
将原积分拆为逼近误差项与光滑项，并利用 $|\sin(nx)| \le 1$：
$$\begin{aligned}
\left|\int_0^1 f(x)\sin(nx)\,dx\right|
&\le \int_0^1 |f(x) - g(x)|\,|\sin(nx)|\,dx + \left|\int_0^1 g(x)\sin(nx)\,dx\right| \\
&< \frac{\varepsilon}{2} + \left|\int_0^1 g(x)\sin(nx)\,dx\right|.
\end{aligned}$$
由第一步，存在正整数 $N$，使得对一切 $n \ge N$ 均有 $\left|\int_0^1 g(x)\sin(nx)\,dx\right| < \frac{\varepsilon}{2}$，从而
$$\left|\int_0^1 f(x)\sin(nx)\,dx\right| < \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon \qquad (\forall n \ge N).$$
由 $\varepsilon > 0$ 任意，即证
$$\boxed{\lim_{n\to\infty}\int_0^1 f(x)\sin(nx)\,dx = 0.}$$

**(b)** 将区间 $[0, 1]$ 拆为 $n$ 个等长子区间 $I_k := \left[\frac{k}{n}, \frac{k + 1}{n}\right]$（$k = 0, 1, \dots, n - 1$），并把每个 $I_k$ 进一步平分为左半段 $I_k^- := \left[\frac{k}{n}, \frac{k + 1/2}{n}\right]$ 与右半段 $I_k^+ := \left[\frac{k + 1/2}{n}, \frac{k + 1}{n}\right]$。

按 $u_n$ 的定义，$u_n$ 在 $I_k^-$ 内部取 $1$、在 $I_k^+$ 内部取 $0$（有限个端点的取值不影响积分），因此
$$\int_0^1 f(x)u_n(x)\,dx - \frac{1}{2}\int_0^1 f(x)\,dx = \sum_{k=0}^{n-1}\left(\int_{I_k^-} f(x)\,dx - \frac{1}{2}\int_{I_k^-} f(x)\,dx - \frac{1}{2}\int_{I_k^+} f(x)\,dx\right) = \frac{1}{2}\sum_{k=0}^{n-1}\left(\int_{I_k^-} f(x)\,dx - \int_{I_k^+} f(x)\,dx\right).$$
在每一项右半段积分 $\int_{I_k^+} f(y)\,dy$ 中作平移换元 $y = x + \frac{1}{2n}$，积分区间恰好回到左半段 $I_k^-$：
$$\int_{I_k^-} f(x)\,dx - \int_{I_k^+} f(y)\,dy = \int_{k/n}^{(k + 1/2)/n} \left(f(x) - f\!\left(x + \frac{1}{2n}\right)\right) dx.$$

任取 $\varepsilon > 0$。因为 $f \in C[0, 1]$ 在紧区间 $[0, 1]$ 上**一致连续**，存在 $\delta > 0$，使得对一切满足 $|x - y| < \delta$ 的 $x, y \in [0, 1]$ 均有 $|f(x) - f(y)| < 4\varepsilon$。取正整数 $N > \frac{1}{2\delta}$，则对一切 $n \ge N$ 均有 $\frac{1}{2n} < \delta$，从而
$$\begin{aligned}
\left|\int_0^1 f(x)u_n(x)\,dx - \frac{1}{2}\int_0^1 f(x)\,dx\right|
&\le \frac{1}{2}\sum_{k=0}^{n-1}\int_{k/n}^{(k + 1/2)/n} \left|f(x) - f\!\left(x + \frac{1}{2n}\right)\right| dx \\
&< \frac{1}{2}\sum_{k=0}^{n-1} \frac{1}{2n}\cdot 4\varepsilon = \varepsilon.
\end{aligned}$$
由 $\varepsilon > 0$ 任意，即证
$$\boxed{\lim_{n\to\infty}\int_0^1 f(x)u_n(x)\,dx = \frac{1}{2}\int_0^1 f(x)\,dx.}$$

*附注（为何能推出 $u_n \rightharpoonup \frac{1}{2}$ 于 $L^2(0, 1)$，以及它与弱下半连续性的联系）*：直接计算得 $\|u_n\|_{L^2(0, 1)}^2 = \int_0^1 u_n(x)^2\,dx = \frac{1}{2}$ 一致有界。对任意 $h \in L^2(0, 1)$ 与 $\varepsilon > 0$，利用 $C[0, 1]$ 在 $L^2(0, 1)$ 中稠密取 $f \in C[0, 1]$ 使 $\|h - f\|_{L^2} < \varepsilon$，由 Cauchy–Schwarz 不等式有
$$\left|\int_0^1 (h - f)\!\left(u_n - \frac{1}{2}\right)dx\right| \le \|h - f\|_{L^2}\left\|u_n - \frac{1}{2}\right\|_{L^2} \le \frac{\varepsilon}{2},$$
结合（b）对 $f$ 的结论即得 $\int_0^1 h u_n\,dx \to \frac{1}{2}\int_0^1 h\,dx$，即 $u_n \rightharpoonup \frac{1}{2}$ 于 $L^2(0, 1)$。同时注意 $\|u_n\|_{L^2}^2 = \frac{1}{2} > \frac{1}{4} = \left\|\frac{1}{2}\right\|_{L^2}^2$——高频振荡在弱极限中被平均抹平，导致范数平方严格下降，这正是 §4.8 变分直接法中“范数关于弱收敛下半连续而不连续”的典型写照。
