---
title: PDE HW5 解答
date: 2026-11-03
tags:
category: mathematics/analysis-topology/pde-note
order: 24
---

# HW5 解答

题目见 [HW5](</D:/Vibe Coding/Book/pde/hw5 (1).pdf>)。“讲义”指 [PDE-note.pdf](</D:/Vibe Coding/Book/pde/PDE-note.pdf>)。$n$ 为外单位法向量，$\partial_nu=\nabla u\cdot n$；$|B_r|$、$|\partial B_r|$ 分别表示球的体积和球面的面积。各题沿用题设的解与边界正则性。

## 共用的公式与推导

**散度定理与 Green 第一公式**（讲义第 1.1.1 节定理 1.1、第 1.1.4 节引理 1.3）：在有界 $C^1$ 域上，$$\int_\Omega\Delta u\,dx=\int_{\partial\Omega}\partial_nu\,dS，\qquad\int_\Omega v(-\Delta u)\,dx=\int_\Omega\nabla v\cdot\nabla u\,dx-\int_{\partial\Omega}v\,\partial_nu\,dS。$$第二式由对向量场 $v\nabla u$ 使用散度定理得到，因为 $\nabla\cdot(v\nabla u)=\nabla v\cdot\nabla u+v\Delta u$。第 2 题取 $v=1$，第 7 题取 $v=u$。

**球面平均的求导**（讲义第 4.3.1 节定理 4.6 的证明）：设 $v\in C^2(\Omega)$，球心 $x$ 固定。先把球面缩放到单位球面，使求导时积分区域固定：$$m(s):=\frac1{|\partial B_s|}\int_{\partial B_s(x)}v(z)\,dS(z)=\frac1{|\partial B_1|}\int_{\partial B_1}v(x+s\omega)\,dS(\omega)。$$链式法则及散度定理给出$$
\begin{aligned}
m'(s)
&=\frac1{|\partial B_1|}\int_{\partial B_1}\nabla v(x+s\omega)\cdot\omega\,dS(\omega)\\
&=\frac1{|\partial B_s|}\int_{\partial B_s(x)}\partial_nv\,dS
=\frac1{|\partial B_s|}\int_{B_s(x)}\Delta v\,dz。
\end{aligned}
$$

由连续性，$m(s)\to v(x)$。因此 $\Delta v=0$ 时球面平均恒等于中心值；$\Delta v\geq0$ 时球面平均随半径增大而不减。

## 第 1 题

**原题**：

[10 points] Let $\Omega=\{(x_1,x_2):x_1,x_2>0\}$ be the first quadrant. Use reflection symmetry to construct a Green’s function in $\Omega$, i.e., for each $y\in\Omega$, solve$$
\begin{cases}
-\Delta G(x)=\delta(x-y),&x\in\Omega,\\
G(x)=0,&x\in\partial\Omega.
\end{cases}
$$

**[Total for Question 1: 10 points]**

**解答**：

**所用知识**：讲义第 4.1.2 节的二维基本解 $\Phi(z)=-(2\pi)^{-1}\ln|z|$，满足 $-\Delta\Phi=\delta_0$；第 4.2 节的反射法。反射点放在区域外，不改变区域内的点源；相反的符号用来抵消边界值。

固定 $y=(y_1,y_2)\in\Omega$。先关于 $x_1=0$ 反射，记 $y^{(1)}=(-y_1,y_2)$，取$$G_1(x)=\Phi(x-y)-\Phi(x-y^{(1)})。$$在 $x_1=0$ 上，$x$ 到这两个点的距离相等，所以 $G_1=0$。

还须让 $x_2=0$ 上的值为零，因此把整个 $G_1$ 再关于 $x_2=0$ 反射后相减：$$G(x;y)=G_1(x_1,x_2)-G_1(x_1,-x_2)。$$在 $x_2=0$ 上两项相同，故相减为零；在 $x_1=0$ 上两项原本都为零，所以第一个边界条件也保留。

记 $y^{(2)}=(y_1,-y_2)$、$y^{(12)}=(-y_1,-y_2)$，展开得到$$\boxed{G(x;y)=\Phi(x-y)-\Phi(x-y^{(1)})-\Phi(x-y^{(2)})+\Phi(x-y^{(12)})。}$$三个反射点都在第一象限外，后三项在 $\Omega$ 内调和，只有第一项产生点源。因此 $-\Delta_xG=\delta(x-y)$，且 $G=0$ 于 $\partial\Omega$，满足要求。

## 第 2 题

**原题**：

[10 points] Let $\Omega$ be a bounded domain with $\mathcal C^1$-boundary. Show that if there exists a solution $u\in\mathcal C^2(\Omega)\cap\mathcal C^1(\overline\Omega)$ to the Neumann problem$$
\begin{cases}
-\Delta u=f,&x\in\Omega,\\
\displaystyle\frac{\partial u}{\partial n}=g,&x\in\partial\Omega,
\end{cases}
$$

where $f,g$ are bounded, then$$\int_\Omega f\,dx=-\int_{\partial\Omega}g\,dS.$$

*Hint:* use integration by parts on $\int_\Omega(\Delta u)v\,dx$ with $v\equiv1$.

**[Total for Question 2: 10 points]**

**解答**：

**出处**：讲义第 1.1.4 节引理 1.3；第 4.8.4 节命题 4.32 是齐次 Neumann 条件下的相容条件。

将方程在整个区域上积分，再将 Laplacian 化为边界法向导数，便能同时用到方程和 Neumann 条件：$$\boxed{\int_\Omega f\,dx=-\int_\Omega\Delta u\,dx=-\int_{\partial\Omega}\partial_nu\,dS=-\int_{\partial\Omega}g\,dS。}$$因此这是有解的必要条件。

## 第 3 题

**原题**：

[20 points] For $\Omega=B_r(0)\subset\mathbb R^2$, let $u\in\mathcal C^2(\Omega)\cap\mathcal C(\overline\Omega)$ solve$$
\begin{cases}
-\Delta u=f,&x\in\Omega,\\
u=g,&x\in\partial\Omega.
\end{cases}
$$

where $f,g$ are bounded and continuous. Show that $u$ satisfies$$u(0)=\frac1{2\pi r}\int_{\partial\Omega}g(x)\,dS(x)+\frac1{2\pi}\int_\Omega(\ln r-\ln|x|)f(x)\,dx.$$

*Hint:* consider$$\varphi(t)=\frac1{2\pi t}\int_{\partial B_t(0)}u(x)\,dS(x)+\frac1{2\pi}\int_{B_t(0)}(\ln t-\ln|x|)f(x)\,dx,$$and show that $\varphi'(t)=0$, $\lim_{t\to0^+}\varphi(t)=u(0)$.

**[Total for Question 3: 20 points]**

**解答**：

**出处**：讲义第 4.3.1 节球面平均的求导计算。先求球面平均随半径的变化，再从半径 $0$ 积分回来。

对 $0<t<r$，记 $m(t)=(2\pi t)^{-1}\int_{\partial B_t(0)}u\,dS$。由 $-\Delta u=f$，$$m'(t)=\frac1{2\pi t}\int_{B_t(0)}\Delta u\,dx=-\frac1{2\pi t}\int_{B_t(0)}f\,dx。$$因 $f$ 有界，$|m'(t)|\leq t\|f\|_\infty/2$，所以这个导数在 $0$ 附近可积。又 $m(t)\to u(0)$，积分后得到$$u(0)=m(t)+\frac1{2\pi}\int_0^t\frac1s\left(\int_{B_s(0)}f(x)\,dx\right)ds。$$

现在固定积分点 $x$：它属于 $B_s(0)$ 恰在 $|x|<s$ 时。因此交换积分次序后，$s$ 从 $|x|$ 积分到 $t$，正好得到对数：$$
\begin{aligned}
\int_0^t\frac1s\int_{B_s(0)}f(x)\,dx\,ds
&=\int_{B_t(0)}f(x)\left(\int_{|x|}^t\frac{ds}{s}\right)dx\\
&=\int_{B_t(0)}(\ln t-\ln|x|)f(x)\,dx。
\end{aligned}
$$

交换积分合法，因为将 $f$ 换成 $|f|$ 后，原积分不超过 $\|f\|_\infty\int_0^t\pi s\,ds=\pi t^2\|f\|_\infty/2$。这也说明对数在原点的奇性可积。

令 $t\uparrow r$，球面平均由 $u$ 的边界连续性取极限；体积分由可积函数 $\|f\|_\infty\ln(r/|x|)$ 控制，可用控制收敛定理取极限。再代入 $u=g$，得到$$\boxed{u(0)=\frac1{2\pi r}\int_{\partial\Omega}g(x)\,dS(x)+\frac1{2\pi}\int_\Omega(\ln r-\ln|x|)f(x)\,dx。}$$上述等式也说明题目提示中的 $\phi(t)$ 恒等于 $u(0)$。

## 第 4 题

**原题**：

Let $v\in\mathcal C^2(\Omega)$. We say that $v$ is subharmonic in $\Omega$ if $-\Delta v\leq0$ in $\Omega$.

**(a)** [10 points] Show that if $v$ is subharmonic, then for any $\overline{B_r(x)}\subset\Omega$,$$v(x)\leq\frac1{|B_r(x)|}\int_{B_r(x)}v(y)\,dy.$$

*Hint:* let $\varphi(r)=\frac1{|B_r(x)|}\int_{B_r(x)}v(y)\,dy$ and consider $\varphi'(r)$.

**(b)** [5 points] Let $\Omega$ be a bounded domain. Show that if $v\in\mathcal C^2(\Omega)\cap\mathcal C(\overline\Omega)$ and $v$ is subharmonic, then$$\max_{\overline\Omega}v(x)=\max_{\partial\Omega}v(x).$$

**(c)** [5 points] Let $\phi:\mathbb R\to\mathbb R$ be a smooth convex function. Show that if $u$ is harmonic, then $v=\phi(u)$ is subharmonic.

**[Total for Question 4: 20 points]**

**解答**：

**出处**：讲义第 4.3.1、4.3.2 节及第 4.6 节定义 4.1。题设的次调和条件是 $\Delta v\geq0$。

**(a)** 先控制球面平均，再对半径积分得到球平均。固定球心 $x$，记 $m(s)$ 为 $v$ 在 $\partial B_s(x)$ 上的平均值。由前面的求导公式，$$m'(s)=\frac1{|\partial B_s|}\int_{B_s(x)}\Delta v\,dy\geq0。$$又 $m(s)\to v(x)$，所以 $m(s)\geq v(x)$。将同心球面按半径积分，得到$$
\begin{aligned}
\frac1{|B_r|}\int_{B_r(x)}v(y)\,dy
&=\frac1{|B_r|}\int_0^r|\partial B_s|m(s)\,ds\\
&\geq\frac{v(x)}{|B_r|}\int_0^r|\partial B_s|\,ds=v(x)。
\end{aligned}
$$


**(b)** 内部最大值点满足 $\Delta v\leq0$，与 $\Delta v\geq0$ 之间可能只有等号。取 $v_\varepsilon=v+\varepsilon|x|^2$，使 $\Delta v_\varepsilon=\Delta v+2d\varepsilon>0$，便排除了内部最大值。所以$$\max_{\overline\Omega}v_\varepsilon=\max_{\partial\Omega}v_\varepsilon。$$因 $\Omega$ 有界，$v_\varepsilon\to v$ 一致收敛，取极限得$$\boxed{\max_{\overline\Omega}v=\max_{\partial\Omega}v。}$$

**(c)** 链式法则给出$$\Delta(\varphi(u))=\varphi''(u)|\nabla u|^2+\varphi'(u)\Delta u=\varphi''(u)|\nabla u|^2\geq0。$$最后用了 $u$ 调和、$\varphi$ 凸。因此 $\varphi(u)$ 是次调和函数。

## 第 5 题

**原题**：

[20 points] Let $\Omega\subset\mathbb R^d$ be a bounded domain. Let $u(x)\in\mathcal C^2(\Omega)\cap\mathcal C(\overline\Omega)$ solve$$
\begin{cases}
-\Delta u=1,&\Omega,\\
u=0,&\partial\Omega.
\end{cases}
$$

Show that for any $x_0\in\Omega$,$$\frac1{2d}\min_{x\in\partial\Omega}|x-x_0|^2\leq u(x_0)\leq\frac1{2d}\max_{x\in\partial\Omega}|x-x_0|^2.$$

*Hint:* apply weak maximum principle to $v(x)=u(x)+\frac1{2d}|x-x_0|^2$.

**[Total for Question 5: 20 points]**

**解答**：

**所用知识**：讲义第 4.3.2 节定理 4.8：有界域上的调和函数，其最大值和最小值都在边界取得。加上合适的二次函数，就能把本题化成调和函数的估计。

固定 $x_0\in\Omega$，取 $v(x)=u(x)+|x-x_0|^2/(2d)$。因为 $\Delta u=-1$、$\Delta|x-x_0|^2=2d$，有 $\Delta v=0$。边界上 $v(x)=|x-x_0|^2/(2d)$，而 $v(x_0)=u(x_0)$，由最大、最小值原理直接得到$$\boxed{\frac1{2d}\min_{x\in\partial\Omega}|x-x_0|^2\leq u(x_0)\leq\frac1{2d}\max_{x\in\partial\Omega}|x-x_0|^2。}$$也可对 $v$ 和 $-v$ 分别使用第 4 题 (b)。

## 第 6 题

**原题**：

[10 points] Let $u$ be harmonic in $\mathbb R^d$, $d\geq2$. Suppose there exists a constant $C>0$ such that$$|u(x)|\leq C(1+|x|),\qquad x\in\mathbb R^d.$$Show that $\partial_{ij}u\equiv0$ and hence $u(x)=a\cdot x+b$ for some $a\in\mathbb R^d$, $b\in\mathbb R$.

**[Total for Question 6: 10 points]**

**解答**：

**所用知识**：讲义第 4.3.4 节定理 4.12：若 $u$ 在 $B_R(x_0)$ 中调和，则$$|\partial_{ij}u(x_0)|\leq\frac{C_d}{R^{d+2}}\int_{B_R(x_0)}|u|\,dx\leq\frac{C_d}{R^2}\sup_{B_R(x_0)}|u|，$$其中常数只依赖维数。这一内部导数估计直接引用。

二阶导数估计带有 $R^{-2}$，而题设只允许 $u$ 线性增长，因此取大球可让右端趋于零。具体地，固定任意 $x_0$，在 $B_R(x_0)$ 上 $|u|\leq C(1+|x_0|+R)$，所以$$|\partial_{ij}u(x_0)|\leq C_dC\frac{1+|x_0|+R}{R^2}\longrightarrow0，\qquad R\to\infty。$$故 $D^2u\equiv0$，每个一阶偏导都是常数。记 $\nabla u=a$，沿从 $0$ 到 $x$ 的线段积分，得$$\boxed{u(x)=a\cdot x+b，\qquad a=\nabla u(0)，\quad b=u(0)。}$$

## 第 7 题

**原题**：

[10 points] Let $\Omega$ be a bounded domain with $\mathcal C^1$-boundary. Let $u\in\mathcal C^2(\Omega)\cap\mathcal C^1(\overline\Omega)$ solve$$
\begin{cases}
-\Delta u+c(x)u=f(x),&\Omega,\\
\displaystyle\frac{\partial u}{\partial n}+\alpha(x)u=0,&\partial\Omega,
\end{cases}
$$

where $\alpha(x)\geq0$ and $c(x)\geq c_0>0$. Assume that $f\in L^2(\Omega)$. Show that there exists a constant $M=M(c_0)$,$$\int_\Omega|\nabla u(x)|^2\,dx+\frac{c_0}{2}\int_\Omega|u(x)|^2\,dx+\int_{\partial\Omega}\alpha(x)u^2(x)\,dS(x)\leq M\int_\Omega|f(x)|^2\,dx.$$

**[Total for Question 7: 10 points]**

**解答**：

**出处**：讲义第 1.1.4 节引理 1.3、第 4.4 节命题 4.16。乘以 $u$ 可产生题目左端的梯度平方与 $u^2$；Robin 条件将边界项变成所需的 $\alpha u^2$。

乘方程以 $u$ 并积分，用 Green 第一公式及 $\partial_nu=-\alpha u$，得到$$\int_\Omega|\nabla u|^2\,dx+\int_\Omega cu^2\,dx+\int_{\partial\Omega}\alpha u^2\,dS=\int_\Omega fu\,dx。$$左端 $cu^2\geq c_0u^2$。由于 $c_0$ 可能很小，直接用 $fu\leq(f^2+u^2)/2$ 不能保证吸收后仍有正的 $u^2$ 项。应先将可用于吸收的系数定为 $c_0/2$，保留另一半，再相应选择 Young 不等式的参数：$$fu\leq\frac{c_0}{2}u^2+\frac1{2c_0}f^2。$$积分后移项，得到$$\boxed{\int_\Omega|\nabla u|^2\,dx+\frac{c_0}{2}\int_\Omega|u|^2\,dx+\int_{\partial\Omega}\alpha u^2\,dS\leq\frac1{2c_0}\int_\Omega|f|^2\,dx。}$$因此可取 $M(c_0)=1/(2c_0)$。
