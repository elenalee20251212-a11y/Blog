---
title: Honor PDE 课程讲义 - 4.6 佩龙方法
date: 2026-09-14
tags:
category: mathematics/analysis-topology/pde-note
order: 11
---

# 4.6 佩龙方法

本节的目标是求解拉普拉斯方程$$\Delta u(x)=0\quad\text{于 }\Omega，\qquad u(x)=\varphi(x)\quad\text{于 }\partial\Omega。$$我们遵循 [3，第 6 章]。

首先给出次调和函数的两个定义。

**定义 4.1**：若 $v\in C^2$ 且 $-\Delta v\leq0$，则称 $v$ 为次调和函数。

**定义 4.2**：若连续函数 $v$ 满足：对每个球 $B$，以及每个 $w\in C^2(B)\cap C(\overline B)$，只要 $w$ 在 $B$ 中调和且 $w\geq v$ 于 $\partial B$，就有 $v\leq w$ 于 $B$，则称 $v$ 为次调和函数。

在 $d=1$ 时，调和函数是直线，而次调和函数是凸函数。第二个定义的优点是只要求较低的正则性。

**命题 4.20（调和提升）**：设 $u\in C(\overline\Omega)$ 是次调和函数，且 $B$ 是满足 $\overline B\subset\Omega$ 的球。令 $w$ 满足$$\Delta w(x)=0\quad\text{于 }B，\qquad w(x)=u(x)\quad\text{于 }\Omega\setminus B。$$则 $w$ 是次调和函数。

函数 $w$ 称为 $u$ 在 $B$ 中的调和提升。由于总可以在球中求解 Laplace 方程，所以这样的提升存在。

**证明**：设 $v$ 是调和函数，$B_1\subset\Omega$，并且 $v|_{\partial B_1}\geq w|_{\partial B_1}$。我们要证明$$v\geq w\quad\text{于 }B_1。$$由于 $v|_{\partial B_1}\geq w|_{\partial B_1}\geq u|_{\partial B_1}$，且 $u$ 是次调和函数，所以 $v\geq u$ 于 $B_1$。由于 $u=w$ 于 $B_1\setminus B$，有 $v\geq w$ 于 $B_1\setminus B$。

在 $B_1\cap B$ 中，由于 $v\geq w$ 于 $\partial(B_1\cap B)=(\partial B_1\cap\overline B)\cup(\partial B\cap B_1)$，且 $v,w$ 都是调和函数，由比较原理可得 $v\geq w$ 于 $B_1\cap B$。

证明至此完成。$\square$

类似地，可以定义超调和函数。我们有如下比较原理。

**引理 4.21**：设 $\Omega$ 是有界、连通的域，$u,v\in C(\overline\Omega)$。如果 $u$ 是次调和的，$v$ 是超调和的，并且 $u\leq v$ 于 $\partial\Omega$，则 $u\leq v$ 于 $\Omega$。

**证明**：令 $M=\max_{\overline\Omega}u-v$，以及$$D=\{x\in\Omega:u(x)-v(x)=M\}\subset\Omega。$$（原文在 $\max_{\overline\Omega}u-v$ 中未加括号；按下文应理解为对 $u-v$ 取最大值。）

集合 $D$ 是连续函数的单点原像，因而是闭集。我们将证明 $D$ 在 $\Omega$ 中也是开集，于是 $D=\varnothing$ 或 $D=\Omega$；两种情形都能推出结论。

取 $x_0\in D$。对满足 $B=B_r(x_0)\subset\Omega$ 的 $r>0$，考虑 $u$ 和 $v$ 在球 $B$ 中的调和提升，分别记为 $\overline u$ 和 $\overline v$。一方面，由调和提升的性质，$$\overline u(x_0)-\overline v(x_0) \geq u(x_0)-v(x_0)=M。$$另一方面，对 $x\in\partial B$，有$$\overline u(x)-\overline v(x)=u(x)-v(x)\leq M。$$因此$$(\overline u-\overline v)(x_0) \geq\max_{\partial B}(\overline u-\overline v)。$$由于 $\overline u-\overline v$ 在 $B$ 中调和，由强最大值原理，它在 $B$ 中恒等于 $M$，从而 $u-v=M$ 于 $\partial B$。这对所有满足 $B_r(x_0)\subset\Omega$ 的 $r>0$ 都成立，因此 $x_0$ 是 $\Omega$ 的内点。这就证明了所需的开性。（原文写作“$x_0$ 是 $\Omega$ 的内点”；结合上下文似应为“$x_0$ 是 $D$ 的内点”，照录。）$\square$

令 $\varphi\in C(\partial\Omega)$，定义$$S_\varphi =\{v\in C(\overline\Omega):v\text{ 次调和，且 }v\leq\varphi\text{ 于 }\partial\Omega\}。$$注意，如果 $u_1,u_2\in S_\varphi$，则 $\max(u_1,u_2)\in S_\varphi$。我们将证明$$\sup_{u\in S_\varphi}u$$是具有边界条件 $\varphi$ 的调和函数。更准确地，定义$$u_\varphi(x)=\sup\{v(x):v\in S_\varphi\}，\qquad x\in\Omega。$$

**定理 4.22**：$u_\varphi(x)<\infty$，且 $u_\varphi$ 在 $\Omega$ 中调和。

**证明**：令 $M=\max\varphi$，则常函数 $w\equiv M$ 是（超）调和的，并且对所有 $v\in S_\varphi$，$$w(x)\geq v(x)，\qquad x\in\partial\Omega。$$由引理 4.21，$w\geq v$ 于 $\Omega$。因此对所有 $x\in\Omega$ 都有 $u_\varphi(x)\leq M$，特别地，$u_\varphi$ 是良定义的。

对每个 $x_0\in\Omega$，取 $B_{2r}(x_0)\subset\Omega$，我们证明 $u_\varphi$ 在 $B=B_r(x_0)$ 中调和。

首先，由 $u_\varphi$ 的定义，存在 $v_n\in S$，使得 $v_n(x_0)\uparrow u_\varphi(x_0)$。（原文此处写作 $v_n\in S$，而未写 $S_\varphi$，照录。）

不妨设 $v_n\geq m=\min\varphi$；否则可以将 $v_n$ 替换为 $\max(v_n,m)\in S_\varphi$。令 $\widetilde v_n$ 是 $v_n$ 在 $B$ 中的调和提升，则$$v_n(x_0)\leq\widetilde v_n(x_0)\leq u_\varphi(x_0)。$$由于 $\widetilde v_n$ 有界且调和，由定理 4.12，$\nabla\widetilde v_n$ 在 $\overline B$ 上一致有界。因此 $\widetilde v_n$ 一致有界且等度连续。由原文所称的 Azela–Ascoli 定理（通常作 Arzelà–Ascoli 定理），存在子列 $\widetilde v_{n_k}$，使得其在 $\overline B$ 上一致收敛到 $v_*$。平均值性质在一致收敛下保持，因此原文所记的 $v$ 也具有平均值性质，从而 $v_*$ 在 $B$ 中调和。（原文此处将 $v_*$ 误写为 $v$。）此外，$v_*(x_0)=u_\varphi(x_0)$。

接下来证明 $v_*=u_\varphi$ 于 $B$。取 $\overline x\in B$，存在 $w_n\in S_\varphi$，使得 $w_n(\overline x)\uparrow u_\varphi(\overline x)$。不妨设 $w_n\geq\widetilde v_n$ 于 $B$；否则可以把 $w_n$ 替换为 $\max(w_n,\widetilde v_n)$。令 $\widetilde w_n$ 是 $w_n$ 在 $B$ 中的调和提升。再次取子列 $\{n_k'\}\subset\{n_k\}$，使得 $\widetilde w_{n_k'}\to w_*$ 在 $\overline B$ 上一致收敛，其中 $w_*$ 是调和函数。于是 $w_*(\overline x)=u_\varphi(\overline x)$。

对任意 $x\in B$，$$w_*(x) =\lim_{k\to\infty}w_{n_k'}(x) \geq\liminf_{k\to\infty}\widetilde v_{n_k'}(x) =v_*(x)。$$（原文此处写作 $w_{n_k'}$，但前文所取的一致收敛子列是 $\widetilde w_{n_k'}$；疑漏波浪号，照录。）

另一方面，$w_*(x_0)\leq u_\varphi(x_0)=v_*(x_0)$。所以 $w_*(x_0)=v_*(x_0)$。因此，调和函数 $v_*-w_*$ 在 $x_0\in B$ 处取得其在 $\overline B$ 上的最大值。由强最大值原理，$v_*-w_*=0$ 于 $B$。于是 $w_*(\overline x)=v_*(\overline x)=u_\varphi(\overline x)$。

由于 $\overline x$ 任意，$v_*=u_\varphi$ 于 $B$，证明完成。$\square$

下面的结果给出 $u_\varphi$ 在边界附近的行为。

**定理 4.23**：设 $x_0\in\partial\Omega$。假设存在次调和函数 $w_{x_0}$，使得$$w_{x_0}(x_0)=0，\qquad w_{x_0}(x)<0，\quad\forall x\in\partial\Omega\setminus\{x_0\}。 \tag{4.17}$$则$$\lim_{\Omega\ni y\to x_0}u_\varphi(y)=\varphi(x_0)。$$

**证明**：对每个 $\varepsilon>0$，存在 $\delta>0$，使得$$|\varphi(x)-\varphi(x_0)|\leq\delta， \qquad\forall |x-x_0|\leq\varepsilon,\ x\in\partial\Omega。$$（原文此处按上述次序使用 $\varepsilon,\delta$，与通常的连续性量词次序相反，照录。）

由于$$\min_{x\in\partial\Omega\setminus B_\delta(x_0)}|w(x)|>0，$$存在 $K>0$，使得$$\frac K2|w(x)|\geq M:=\max|\varphi|， \qquad x\in\partial\Omega\setminus B_\delta(x_0)。$$（原文以下以 $w$ 表示 $w_{x_0}$，照录。）令 $v(x)=\varphi(x_0)-\varepsilon+Kw(x)$。则 $v$ 是次调和函数，并且$$v(x)\leq\varphi(x_0)-\varepsilon\leq\varphi(x)， \qquad x\in\partial\Omega\cap B_\delta(x_0)，$$以及$$v(x)\leq\varphi(x_0)-\varepsilon-2M\leq\varphi(x)， \qquad\forall x\in\partial\Omega\setminus B_\delta(x_0)。$$所以 $v\in S_\varphi$，由定义$$\varphi(x_0)-\varepsilon+Kw(x)\leq u_\varphi(x)， \qquad x\in\Omega。$$类似地，$\widetilde v(x)=\varphi(x_0)+\varepsilon-Kw(x)$ 是超调和函数，且 $\widetilde v\geq\varphi$ 于 $\partial\Omega$。由引理 4.21，$\widetilde v\geq u_\varphi$ 于 $\Omega$。因此$$|\varphi(x_0)-u_\varphi(x)| \leq\varepsilon-Kw(x)，\qquad\forall x。$$令 $x\to x_0$，得到$$\limsup_{x\to x_0}|\varphi(x_0)-u_\varphi(x)|\leq\varepsilon。$$由于 $\varepsilon>0$ 任意，左端为 $0$，证明完成。$\square$

满足条件（4.17）的一种充分条件是外部球条件（exterior ball condition）；具有 $C^2$ 边界的域满足该条件。综合以上结果，得到：

**定理 4.24**：设 $\Omega$ 是具有 $C^2$ 边界的有界域。对任意 $\varphi\in C(\overline\Omega)$，存在函数 $u\in C^\infty(\Omega)\cap C(\overline\Omega)$，满足$$-\Delta u=0\quad\text{于 }\Omega，\qquad u=\varphi\quad\text{于 }\partial\Omega。$$
