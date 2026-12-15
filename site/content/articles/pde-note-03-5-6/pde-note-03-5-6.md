---
title: Honor PDE 课程讲义 - 3.5-3.6 能量估计与反向热方程
date: 2026-09-14
tags:
category: mathematics/analysis-topology/pde-note
order: 8
---

# 3.5 能量估计

**定理 3.25**：设 $u\in C^{1,2}(\overline{\Omega_T})$ 满足$$\partial_tu=\Delta u+f，\qquad u|_{t=0}=\varphi，\qquad u|_{\partial\Omega}=0。$$则存在只依赖于 $T$ 的常数 $C=C(T)$，使得$$\sup_{0\leq t\leq T}\|u(t,\cdot)\|_{L^2(\Omega)}^2 +2\int_0^T\|\nabla u(t,\cdot)\|_{L^2(\Omega)}^2\,dt \leq C\left( \|\varphi\|_{L^2(\Omega)}^2 +\int_0^T\|f(t,\cdot)\|_{L^2(\Omega)}^2\,dt \right)。$$这个结果说明，解映射 $(\varphi,f)\mapsto u$ 在 $L^2$-范数下是连续的。

我们需要下面的格朗沃尔不等式。

**引理 3.26（格朗沃尔不等式）**：设 $G,F$ 满足$$G'(t)\leq G(t)+F(t)，\qquad F\geq0。$$则$$G(t)\leq e^t\left[\int_0^t e^{-s}F(s)\,ds+G(0)\right]。$$

**证明**：将方程乘以 $u$ 并在 $\Omega$ 上积分，得到$$\int_\Omega u\partial_tu-u\Delta u=\int_\Omega uf。\tag{3.25}$$利用分部积分，并注意到 $u|_{\partial\Omega}=0$，左端为$$\frac12\frac d{dt}\int_\Omega u^2(t,x)\,dx+\int_\Omega|\nabla u|^2(t,x)\,dx，$$其中由于 $u$ 连续可微至边界，可以交换求导与积分。右端由下式控制：$$\frac12\int_\Omega u^2(t,x)\,dx+\frac12\int_\Omega f^2(t,x)\,dx。$$于是$$\frac d{dt}\int_\Omega u^2(t,x)\,dx+2\int_\Omega|\nabla u|^2(t,x)\,dx\leq\int_\Omega u^2(t,x)\,dx+\int_\Omega f^2(t,x)\,dx。$$应用引理 3.26，取$$G(t)=\int_\Omega u^2(t,x)\,dx=\|u(t,\cdot)\|_{L^2(\Omega)}^2，\qquad F(t)=\int_\Omega f^2(t,x)\,dx=\|f(t,\cdot)\|_{L^2(\Omega)}^2，$$得到$$\sup_{0\leq t\leq T}G(t)\leq e^T\left(G(0)+\int_0^T F(t)\,dt\right)=e^T\left(\|\varphi\|_{L^2(\Omega)}^2+\int_0^T\|f(t,\cdot)\|_{L^2(\Omega)}^2\,dt\right)。$$于是$$
\begin{aligned}
2\int_0^T\|\nabla u(t,\cdot)\|_{L^2}^2\,dt
&\leq\int_0^T\bigl(G(t)+F(t)\bigr)\,dt\\
&\leq T\sup_{0\leq t\leq T}G(t)+\int_0^T F(t)\,dt\\
&\leq(Te^T+1)\left(\|\varphi\|_{L^2(\Omega)}^2+\int_0^T\|f(t,\cdot)\|_{L^2(\Omega)}^2\,dt\right)。
\end{aligned}
$$

证毕。 $\square$

# 3.6 反向热方程

可能出现这样的情形：偏微分方程的解是唯一的，但相对于数据并不稳定。反向热方程就是一个例子。

**命题 3.27**：设 $u_i\in C^2(\overline{\Omega_T})$（$i=1,2$）满足$$\partial_tu_i=\Delta u\quad\text{于 }\Omega_T，\qquad u_i|_{\partial\Omega}=g。$$（原文此处右端写作 $\Delta u$，未带下标 $i$，照录。）

假设 $u_1(T,\cdot)=u_2(T,\cdot)$，则 $u_1\equiv u_2$ 于 $\overline{\Omega_T}$。

这里稳定性不可能成立。令 $\varphi$ 满足$$-\Delta\varphi=\lambda\varphi，\qquad \varphi|_{\partial U}=0。$$（原文此处边界记号写作 $\partial U$，照录。）

则 $u_\lambda(t,x)=e^{(T-t)\lambda}\varphi(x)$ 满足$$\partial_tu_\lambda=\Delta u_\lambda，\qquad u_\lambda(T,\cdot)=\varphi(x)，$$并且$$\|u_\lambda(0,\cdot)\|_{L^2}=e^{T\lambda}\|\varphi\|_{L^2}。$$但对这个特征值问题，存在特征对 $(\lambda,\varphi)$，其中 $\lambda$ 可以任意大，因此无论以何种意义，都不可能用数据 $\varphi$ 控制解。从物理角度看，这可以解释为热力学系统的不可逆性。

**证明**：令 $w=u_1-u_2$，并令 $e(t)=\|w(t,\cdot)\|_{L^2(\Omega)}^2$。有$$\dot e(t)=-2\int_\Omega|\nabla w|^2(t,x)\,dx =2\int_\Omega w\Delta w，$$以及$$
\begin{aligned}
\ddot e(t)
&=-4\int_\Omega\nabla w\cdot\nabla w_t\\
&=4\int_\Omega(\Delta w)w_t
-4\int_{\partial\Omega}\frac{\partial w}{\partial n}w_t\\
&=4\int_\Omega|\Delta w|^2。
\end{aligned}
$$

（原文在这组等式中未写出后几项积分的积分测度，照录。）

因此由柯西–施瓦茨不等式，$$|\dot e(t)|^2 =4\left(\int_\Omega w\Delta w\,dx\right)^2 \leq4\int_\Omega w^2\,dx\int_\Omega|\Delta w|^2\,dx =e(t)\ddot e(t)。$$我们断言：如果非负 $C^2$-函数 $f$ 满足$$|f'(t)|^2\leq f(t)f''(t)，\qquad0\leq t\leq T，$$且 $f(T)=0$，那么对 $t\in[0,T]$ 有 $f(t)\equiv0$。事实上，如果 $f(t)\not\equiv0$，则存在区间 $[a,b]$，使得 $f(t)>0$（$t\in[a,b)$）且 $f(b)=0$。令 $g(t)=\log e(t)$，则$$g''(t)=\frac{f''(t)f(t)-[f'(t)]^2}{g(t)}\geq0，\qquad t\in(a,b)，$$（原文此处先令 $g(t)=\log e(t)$，随后公式中仍以 $f$ 表示分子中的函数，并以 $g(t)$ 作分母；这与 $g''$ 的表达式不一致，均照录。）

所以 $g(t)$ 在 $(a,b)$ 上是凸函数。另一方面，$$\lim_{t\to b-}g(t)=-\infty。$$这对有限值凸函数是不可能的，因为有限值凸函数始终位于一条直线之上，因此不能在有限时间趋于 $-\infty$。这就产生了矛盾。 $\square$
