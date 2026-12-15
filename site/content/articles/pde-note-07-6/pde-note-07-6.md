---
title: Honor PDE 课程讲义 - 7.6 黏性解*
date: 2026-09-14
tags:
category: mathematics/analysis-topology/pde-note
order: 19
---

# 7.6 黏性解*

对 $\varepsilon>0$，令 $u^\varepsilon$ 满足$$u_t^\varepsilon+H(\nabla u^\varepsilon,x) =\varepsilon\Delta u^\varepsilon+F(t,x)，\qquad u^\varepsilon(0,x)=g(x)，$$其中 $F$ 是连续函数。这是一个非线性抛物型方程，但使用一般理论（例如前一节介绍的理论），可以证明存在解 $u^\varepsilon\in C^\infty((0,\infty)\times\mathbb{R}^d)$。

我们希望把 $\varepsilon\downarrow0$ 时 $u^\varepsilon$ 的极限定义为解。总体而言，$u^\varepsilon\to u$ 在紧集上一致收敛，但 $u_x^\varepsilon$ 和 $u_t^\varepsilon$ 不受控制。因此，相应的守恒律方程（7.12）将出现跳跃。

下面给出消失黏性极限 $u=\lim_{\varepsilon\downarrow0}u^\varepsilon$ 的直接刻画。

令 $v\in C^\infty([0,\infty)\times\mathbb{R}^d)$，并假设 $u-v$ 在 $(t_0,x_0)$ 处取得严格局部最大值。首先断言：当 $\varepsilon$ 足够小时，$u^\varepsilon-v$ 在 $(t_\varepsilon,x_\varepsilon)$ 处取得局部最大值，且 $(t_\varepsilon,x_\varepsilon)\to(t_0,x_0)$。

事实上，对足够小的 $r$，$$(u-v)(t_0,x_0)> \max_{\partial B_r(t_0,x_0)}(u-v)(t,x)，$$由一致收敛可得$$(u^\varepsilon-v)(t_0,x_0)> \max_{\partial B_r(t_0,x_0)}(u^\varepsilon-v)(t,x)。$$因此，$u^\varepsilon-v$ 在 $\overline{B_r(t_0,x_0)}$ 上的最大值不在 $\partial B_r(t_0,x_0)$ 上。令 $(t_\varepsilon,x_\varepsilon)$ 为 $\overline{B_r(t_0,x_0)}$ 中的最大值点，则该点满足上述断言。

由于 $(t_\varepsilon,x_\varepsilon)$ 是 $u^\varepsilon-v$ 的局部最大值点，在该点有$$\partial_tu^\varepsilon=\partial_tv，\qquad -\Delta u^\varepsilon\geq-\Delta v，\qquad \nabla u^\varepsilon=\nabla v。$$因此$$v_t(t_\varepsilon,x_\varepsilon) +H(\nabla v(t_\varepsilon,x_\varepsilon),x_\varepsilon) \leq\varepsilon\Delta v(t_\varepsilon,x_\varepsilon) +F(t_\varepsilon,x_\varepsilon)。$$由于 $v$ 光滑且 $(t_\varepsilon,x_\varepsilon)\to(t_0,x_0)$，得到$$v_t(t_0,x_0)+H(\nabla v(t_0,x_0),x_0) \leq F(t_0,x_0)。$$还可以把“严格局部最大值”替换为“局部最大值”：如果 $u-v$ 在 $(t_0,x_0)$ 处取得局部最大值，那么令$$\widetilde v=v+\delta\left(|x-x_0|^2+|t-t_0|^2\right)，\qquad \delta>0，$$则 $u-\widetilde v$ 在 $(t_0,x_0)$ 处取得严格局部最大值。

总而言之，假设 $u^\varepsilon\to u$ 在紧集上一致收敛，则$$
\begin{aligned}
&v\in C^\infty，\quad
u-v\text{ 在 }(t_0,x_0)\text{ 处取得局部最大值}\\
&\Longrightarrow\quad
v_t+H(\nabla v,x)\leq F(t,x)
\quad\text{于 }(t_0,x_0)\text{ 成立}。
\end{aligned}
\tag{7.15}
$$

类似地，$$
\begin{aligned}
&v\in C^\infty，\quad
u-v\text{ 在 }(t_0,x_0)\text{ 处取得局部最小值}\\
&\Longrightarrow\quad
v_t+H(\nabla v,x)\geq F(t,x)
\quad\text{于 }(t_0,x_0)\text{ 成立}。
\end{aligned}
\tag{7.16}
$$

**定义 7.1**：定义在 $[0,\infty)\times\mathbb{R}^d$ 上的有界且一致连续函数 $u$ 称为方程$$u_t+H(\nabla u,x)=F(t,x) \tag{7.17}$$的黏性解（viscosity solution），如果（7.15）和（7.16）成立。

**定理 7.13**：如果 $u$ 是黏性解，且在 $(t_0,x_0)$ 处可微，则（7.17）在该点成立。

下面引用一个不加证明的结果。

**引理 7.14**：如果 $u$ 在 $(t_0,x_0)$ 处可微，则存在 $v\in C^1$，使得$$(u-v)(t_0,x_0)=0，\qquad u-v\text{ 在 }(t_0,x_0)\text{ 处取得严格局部最大值}。$$

**证明**：令 $v$ 由引理 7.14 给出，并令$$v^\varepsilon=\eta^\varepsilon*v，$$其中 $\eta^\varepsilon$ 是某个 $C_c^\infty$ 磨光核。于是 $v^\varepsilon\in C^\infty$，并且在 $(t_0,x_0)$ 附近一致地有$$v^\varepsilon\to v，\qquad \nabla v^\varepsilon\to\nabla v，\qquad v_t^\varepsilon\to v_t。$$此外，存在 $(t_\varepsilon,x_\varepsilon)$，使得 $u-v^\varepsilon$ 在该点取得局部最大值，并且 $(t_\varepsilon,x_\varepsilon)\to(t_0,x_0)$。

由黏性解的定义，$$v_t^\varepsilon(t_\varepsilon,x_\varepsilon) +H(\nabla v(t_\varepsilon,x_\varepsilon),x_\varepsilon) \leq F(t_\varepsilon,x_\varepsilon)。$$（原文此式在 $H$ 中写作 $\nabla v$，未加 $\varepsilon$ 上标；与前文光滑逼近的记号不一致，此处保留原式。）

令 $\varepsilon\to0^+$，得到$$v_t(t_0,x_0)+H(\nabla v(t_0,x_0),x_0) \leq F(t_0,x_0)。$$由于 $u-v$ 在 $(t_0,x_0)$ 处可微并取得局部最大值，$$u_t(t_0,x_0)=v_t(t_0,x_0)，\qquad \nabla u(t_0,x_0)=\nabla v(t_0,x_0)。$$因此$$u_t(t_0,x_0)+H(\nabla u(t_0,x_0),x_0) \leq F(t_0,x_0)。$$不等式的另一方向可以类似地得到。因此，$u$ 在 $(t_0,x_0)$ 处满足（7.17）。$\square$

**命题 7.15**：变分公式（7.10）确实给出（7.17）的一个黏性解。

**证明**：由引理 7.8，如果 $u-v$ 在 $(t_0,x_0)$ 处取得局部最大值，则$$
\begin{aligned}
v(t_0,x_0)+u(t_0-h,x)-v(t_0-h,x)
&\leq u(t_0,x_0)\\
&=\inf_y\left\{
u(t_0-h,y)+A_{y,x_0}^{t_0-h,t_0}\right\}\\
&\leq u(t_0-h,x)+A_{x,x_0}^{t_0-h,t_0}。
\end{aligned}
$$

所以当 $x$ 接近 $x_0$ 时，$$v(t_0,x_0)-v(t_0-h,x) \leq A_{x,x_0}^{t_0-h,t_0} \leq hL\left(\frac{x_0-x}{h}\right) +hF(t_0,x_0)+o(h)。$$（原文此处为 $L((x_0-x)/h)$，下一行却取 $x=x_0+qh$ 并写成 $L(q)$，符号不一致，照录。）

令 $x=x_0+qh$，则$$v_t(t_0,x_0)+q\cdot\nabla v(t_0,x_0)-L(q) \leq F(t_0,x_0)，\qquad\forall q。$$因此$$v_t(t_0,x_0)+H(\nabla v(t_0,x_0)) \leq F(t_0,x_0)。$$（原文此处的 $H$ 未写空间变量 $x_0$，照录。）

如果 $u-v$ 在 $(t_0,x_0)$ 处取得局部最小值，则$$u(t_0,x_0)-v(t_0,x_0) \leq u(t_0-h,x)-v(t_0-h,x)，\qquad\forall x。$$假设引理 7.8 中的下确界可以取得，则对每个 $h>0$，存在 $q=q_h$，使得$$u(t_0,x_0) =u(t_0-h,x_0-qh) +A_{x_0-qh,x_0}^{t_0-h,t_0}。$$于是$$A_{x_0-qh,x_0}^{t_0-h,t_0} \leq v(t_0,x_0)-v(t_0-h,x-qh)。$$（原文此处写作 $x-qh$，上一式则写作 $x_0-qh$，此处保留原式。）

左端为$$hL(q)+hF(t_0,x_0)+o(h)，$$而由可微性，右端为$$v_t(t_0,x_0)\cdot h+v_x(t_0,x_0)\cdot qh+o(h)。$$因此$$F(t_0,x_0) \leq v_t(t_0,x_0)+v_x(t_0,x_0)\cdot q_h -L(q_h)+o_h(1) \leq v_t(t_0,x_0)+H(\nabla v(t_0,x_0))+o_h(1)。$$（原文此处的 $H$ 同样未写空间变量，照录。）

令 $h\downarrow0$，得到所需不等式。$\square$

最后得到解的唯一性。

**定理 7.16**：假设 $H(p,x)$ 满足$$|H(p,x)-H(q,x)|\leq K|p-q|，\qquad |H(p,x)-H(p,y)|\leq K|x-y|(1+|p|)，$$其中 $K>0$。则（7.17）至多有一个黏性解。

**证明**：设 $u,\widetilde u$ 是两个黏性解。如果 $\widetilde u\neq u$，令$$\sigma:=\sup(u-\widetilde u)>0。$$对足够小的 $\varepsilon,\lambda>0$，引入$$\Phi(t,s,x,y) =u(t,x)-u(s,y)-\lambda(t+s) -\frac1{\varepsilon^2} \left(|x-y|^2+|t-s|^2\right) -\varepsilon\left(|x|^2+|y|^2\right)。 \tag{7.18}$$（原文（7.18）的第二项写作 $u(s,y)$，没有波浪号，尽管后文继续使用 $\widetilde u$；此处保留原式。）

对所有 $\varepsilon,\lambda\in(0,1)$，$\Phi$ 都取得最大值；令 $(t_0,s_0,x_0,y_0)$ 为最大值点。

先对 $t_0,s_0,x_0,y_0$ 作估计。首先，由（7.18）中的第四项，$$|x_0-y_0|，\qquad|t_0-s_0|\leq O(\varepsilon)。 \tag{7.19}$$其次，（7.19）蕴含$$\varepsilon\left(|x|^2+|y|^2\right)=O(1) \Longrightarrow \varepsilon\left(|x|+|y|\right)=O(\varepsilon^{1/2})。$$（原文这一步使用 $x,y$，未加下标 $0$，此处照录。）

由于 $\Phi(t_0,s_0,x_0,y_0)\geq\Phi(t_0,t_0,x_0,x_0)$，有$$
\begin{aligned}
\frac1{\varepsilon^2}
\left(|x_0-y_0|^2+|t_0-s_0|^2\right)
&\leq\widetilde u(t_0,x_0)-\widetilde u(s_0,y_0)
+\lambda(t_0-s_0)\\
&\quad+\varepsilon(x_0+y_0)\cdot(x_0-y_0)。
\end{aligned}
$$

由（7.19），右端在 $\varepsilon\downarrow0$ 时趋于 $0$，所以可以将（7.19）改进为$$|x_0-y_0|，\qquad|t_0-s_0|\leq o(\varepsilon)。$$第三，存在 $\mu>0$，使得当 $\varepsilon,\lambda$ 足够小时，$$t_0,s_0\geq\mu。$$事实上，当 $\varepsilon,\lambda$ 足够小时，可以有$$\Phi(t_0,s_0,x_0,y_0) \geq\sup_{[0,T]\times\mathbb{R}^n} \Phi(t,t,x,x) \geq\frac\sigma2>0，$$（原文此处写作 $\mathbb R^n$，本节其余地方使用 $\mathbb R^d$，此处照录。）

而$$\limsup_{\mu\to0^+} \sup_{t,s\leq\mu}\Phi(t,s,x,y)=0，$$这是因为 $u(0,x)=\widetilde u(0,\widetilde x)$，且 $u,\widetilde u$ 一致连续。

现在证明唯一性。由于 $(t,x)\mapsto\Phi(t,s_0,x,y_0)$ 在 $(t_0,x_0)$ 处取得最大值，函数 $u-v$ 也在 $(t_0,x_0)$ 处取得最大值，其中$$
\begin{aligned}
v(t,x)
&:=\widetilde u(s_0,y_0)+\lambda(t+s_0)\\
&\quad+\frac1{\varepsilon^2}
\left(|x-y_0|^2+|t-s_0|^2\right)
+\varepsilon\left(|x|^2+|y|^2\right)。
\end{aligned}
$$

（原文定义 $v$ 时，最后一项仍使用 $y$，未写作 $y_0$，此处保留原式。）

由于 $v\in C^\infty$ 且 $u$ 是黏性解，$$v_t(t_0,x_0)+H(\nabla v(t_0,x_0),x_0) \leq F(t_0,x_0)，$$即$$\lambda+\frac{2(t_0-s_0)}{\varepsilon^2} +H\left( \frac{2(x_0-y_0)}{\varepsilon^2}-2\varepsilon x_0,\ x_0\right) \leq F(t_0,x_0)。$$（原文此处写作 $-2\varepsilon x_0$，与上方 $v$ 的定义直接求导所得符号不一致，照录。）

类似地，$$-\lambda+\frac{2(t_0-s_0)}{\varepsilon^2} +H\left( \frac{2(x_0-y_0)}{\varepsilon^2}-2\varepsilon y_0,\ y_0\right) \geq F(s_0,y_0)。$$作差并使用 $H$ 的条件，得到$$
\begin{aligned}
2\lambda
&\leq F(t_0,x_0)-F(s_0,y_0)\\
&\quad+H\left(
\frac{2(x_0-y_0)}{\varepsilon^2}-2\varepsilon y_0,\ y_0\right)\\
&\quad-H\left(
\frac{2(x_0-y_0)}{\varepsilon^2}-2\varepsilon x_0,\ x_0\right)\\
&\leq F(t_0,x_0)-F(s_0,y_0)\\
&\quad+C|x_0-y_0|\left(
\frac2{\varepsilon^2}|x_0-y_0|
+2\varepsilon(|x_0|+|y_0|)\right)\\
&\quad+2C\varepsilon(|x_0|+|y_0|)。
\end{aligned}
$$

令 $\varepsilon\downarrow0$，得到 $\lambda\leq0$，矛盾。$\square$
